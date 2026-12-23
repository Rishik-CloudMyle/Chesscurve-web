"use client";

import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { useLeadModal } from "../LeadModalProvider";
import { formBridge } from "@/lib/formBridge";
import { useRouter } from "next/navigation";
import { showOnSite } from "@/lib/cheeku/siteNav";
import { useCheeku, type CheekuMessage, type CheekuStatus } from "@/lib/cheeku/useCheeku";
import { LANGUAGES } from "@/lib/cheeku/language";
import { flagSrc } from "@/lib/countries";
import SoftOrb from "./SoftOrb";

/* Cheeku, laid out like the ElevenLabs conversational-AI widget
   (github.com/elevenlabs/packages · convai-widget-core, MIT):

   LAUNCHER   the floating Cheeku robot in the bottom-right corner (client
              request, in place of ElevenLabs' text pill). During a call it
              becomes ElevenLabs' call bar (status · mute · end), so the call
              carries on while the visitor looks at the page.
   PANEL      opens from the robot.
     start    language menu at the top, the big orb in the middle with a white
              phone button (start a voice call), a short description, and
              "Or send a message…" at the bottom (typing starts a text chat).
     talking  the orb shrinks into the header next to a status pill
              (Connecting / Listening / Speaking / Thinking… / Chatting), with
              a voice⇄text switch and an expand button; the conversation fills
              the panel — Cheeku on the left in grey bubbles with a small orb,
              the visitor on the right in black bubbles, three bouncing dots
              while Cheeku thinks; the composer holds mute · call · send.
     ending   "End this call?" confirmation, then "You ended the conversation".

   Cheeku's own skills are unchanged: it answers by voice or text, opens and
   highlights parts of the site (the panel folds back into the call bar so the
   page is visible), walks through several questions in turn, and passes
   enquiries to the team. The message list carries data-lenis-prevent so it
   scrolls on its own instead of the page. */

function Icon({ d, className = "size-5", fill = false }: { d: string; className?: string; fill?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill={fill ? "currentColor" : "none"}
      stroke={fill ? "none" : "currentColor"}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      <path d={d} />
    </svg>
  );
}

const PHONE =
  "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z";
const PHONE_OFF =
  "M10.68 13.31a16 16 0 0 0 3.41 2.6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7 2 2 0 0 1 1.72 2v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.42 19.42 0 0 1-3.33-2.67m-2.67-3.34a19.79 19.79 0 0 1-3.07-8.63A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91M23 1 1 23";
const SEND = "M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z";
const MIC = "M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3zM19 10v2a7 7 0 0 1-14 0v-2M12 19v3";
const MIC_OFF =
  "M2 2l20 20M9 9v3a3 3 0 0 0 5.12 2.12M15 9.34V5a3 3 0 0 0-5.94-.6M17 16.95A7 7 0 0 1 5 12v-2m14 0v2a7 7 0 0 1-.11 1.23M12 19v3";
const CHAT = "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z";
const KEYBOARD = "M4 6h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2zM6 10h.01M10 10h.01M14 10h.01M18 10h.01M8 14h8";
const SOUNDWAVE = "M2 10v3M6 6v11M10 3v18M14 8v7M18 5v13M22 10v3";
const MAXIMIZE = "M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7";
const MINIMIZE = "M4 14h6v6M20 10h-6V4M14 10l7-7M3 21l7-7";
const COLLAPSE = "M6 9l6 6 6-6";
const CHECK = "M20 6 9 17l-5-5";
const STOP = "M7 7h10v10H7z";
const GLOBE =
  "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z";

/** ElevenLabs' status pill wording, mapped onto Cheeku's states. */
function statusLabel(status: CheekuStatus, inCall: boolean, paused: boolean): string {
  if (status === "connecting" || status === "idle") return "Connecting";
  if (!inCall) return "Chatting with Cheeku";
  if (status === "speaking") return "Talk to interrupt";
  if (status === "thinking" || status === "transcribing") return "Thinking...";
  if (paused) return "Mic is off";
  return "Listening";
}

const TERMS_KEY = "cc-cheeku-terms";
const GREETING = "Hi! I'm Cheeku 👋 How can I help you with ChessCurve today?";
/** notes that close a conversation — the rating follows them */
const ENDED = ["You ended the conversation", "The agent ended the conversation"];

const orbSpeed = (s: CheekuStatus) => (s === "speaking" ? 2 : s === "thinking" || s === "transcribing" ? 2.4 : 1);

export default function CheekuChat({ entrance = false }: { entrance?: boolean }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  // the robot flies in once, on its first appearance — not every time the panel closes
  const [flyIn, setFlyIn] = useState(entrance);
  const [expanded, setExpanded] = useState(false);
  const [draft, setDraft] = useState("");
  const [langOpen, setLangOpen] = useState(false);
  const [confirmEnd, setConfirmEnd] = useState(false);
  // during a call the panel stays on the orb (ElevenLabs is voice-first); the
  // message icon in the top-left corner switches to the written conversation
  const [showMessages, setShowMessages] = useState(false);
  // ElevenLabs' terms card: shown once, before the first call or message
  const [termsFor, setTermsFor] = useState<null | (() => void)>(null);
  // post-conversation ratings, by the id of the "ended" note they follow
  const [ratings, setRatings] = useState<Record<string, number>>({});
  // what Cheeku is showing on the page while the panel is folded into the call bar
  const [showing, setShowing] = useState<string | null>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const inCallRef = useRef(false);

  const lead = useLeadModal();
  // while the registration form is open, Cheeku sits above it (z-index)
  const formOpen = useSyncExternalStore(formBridge.subscribe, formBridge.isOpen, () => false);
  const c = useCheeku({
    // open_booking_form: the form opens and Cheeku stays on top to fill it in
    // (on phones the panel folds into its pill / call bar so the form shows)
    onOpenForm: () => {
      if (window.innerWidth < 1024 && !inCallRef.current) setOpen(false);
      lead.open("cheeku-assistant");
    },
    // show_on_site: open the page and point at the section. During a call, and
    // on phones / tablets (where the panel covers the page), the panel folds
    // into the call bar / pill so the section is actually visible.
    onShow: async (target, faqQuestion) => {
      const fold = inCallRef.current || window.innerWidth < 1024;
      if (fold) {
        setOpen(false);
        setShowing("Opening…");
      }
      const result = await showOnSite(target, faqQuestion, (path) => router.push(path));
      if (fold) setShowing(result.ok ? (result.showing ?? null) : null);
      return result;
    },
  });
  inCallRef.current = c.voiceMode;

  const inCall = c.voiceMode;
  const hasTranscript = c.messages.length > 0;
  // messages fill the panel for a typed chat or a finished call; during a call
  // only when the visitor asks for them
  const messagesView = hasTranscript && (!inCall || showMessages);

  // each new call opens on the orb
  useEffect(() => {
    if (inCall) setShowMessages(false);
  }, [inCall]);
  const live = c.live || c.status === "connecting";

  // keep the newest message in view
  useLayoutEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [c.messages, c.status, c.error, open]);

  // connect as the panel opens, so the first answer (or call) starts at once;
  // an open session with no speech costs nothing and closes itself when idle
  useEffect(() => {
    if (open) {
      c.warmUp();
      setShowing(null);
      setFlyIn(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once per open
  }, [open]);

  // Escape: close a menu / confirmation first, then fold the panel away
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (document.querySelector('[role="dialog"][aria-modal="true"]')) return; // sign-up form on top
      if (langOpen) return setLangOpen(false);
      if (confirmEnd) return setConfirmEnd(false);
      setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, langOpen, confirmEnd]);

  /** run `action` once the visitor has accepted the terms (asked only once) */
  const withTerms = (action: () => void) => {
    let accepted = false;
    try {
      accepted = localStorage.getItem(TERMS_KEY) === "1";
    } catch {
      /* storage blocked — ask every time */
    }
    if (accepted) action();
    else setTermsFor(() => action);
  };
  const acceptTerms = () => {
    try {
      localStorage.setItem(TERMS_KEY, "1");
    } catch {}
    const run = termsFor;
    setTermsFor(null);
    run?.();
  };
  const startCall = () => withTerms(c.enterVoiceMode);

  const submit = () => {
    const t = draft.trim();
    if (!t) return;
    withTerms(() => void c.sendText(t));
    setDraft("");
  };

  const rate = (noteId: string, stars: number) => {
    setRatings((r) => ({ ...r, [noteId]: stars }));
    void fetch("/api/cheeku/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ rating: stars, page: window.location.pathname }),
    }).catch(() => {});
  };

  const endNow = () => {
    setConfirmEnd(false);
    c.endConversation();
  };

  const lang = LANGUAGES.find((l) => l.code === c.language) ?? LANGUAGES[0];
  const label = statusLabel(c.status, inCall, c.voicePaused);
  const level = c.status === "speaking" ? c.outLevel : c.micLevel;

  /* ---------------- launcher / call bar ---------------- */
  if (!open) {
    return (
      <div className={`fixed bottom-3 right-3 sm:bottom-4 sm:right-4 ${formOpen ? "z-[116]" : "z-[90]"}`}>
        {inCall ? (
          // during a call: ElevenLabs' compact call bar
          <div
            role="region"
            aria-label="Call with Cheeku"
            className="flex items-center gap-1.5 rounded-full border border-[#e5e7eb] bg-white p-1.5 pr-2 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.3)]"
          >
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open the conversation"
              className="flex min-w-0 items-center gap-2 rounded-full pr-1 text-left"
            >
              <SoftOrb small speed={orbSpeed(c.status)} level={level} dimmed={c.voicePaused} className="size-9 shrink-0" />
              <span className="flex min-w-0 max-w-[190px] flex-col" aria-live="polite">
                <span className="truncate text-[13px] font-medium leading-4 text-[#000]">{label}</span>
                {showing && <span className="truncate text-[11.5px] leading-4 text-[#6b7280]">Showing: {showing}</span>}
              </span>
            </button>
            <button
              type="button"
              onClick={c.toggleVoiceMic}
              aria-label={c.voicePaused ? "Unmute microphone" : "Mute microphone"}
              aria-pressed={c.voicePaused}
              className={`flex size-9 items-center justify-center rounded-full transition-colors ${
                c.voicePaused ? "bg-[#f3f4f6]" : "hover:bg-[#f9fafb]"
              }`}
            >
              <Icon d={c.voicePaused ? MIC_OFF : MIC} className="size-[18px]" />
            </button>
            <button
              type="button"
              onClick={() => {
                setOpen(true);
                setConfirmEnd(true);
              }}
              aria-label="End call"
              className="flex size-9 items-center justify-center rounded-full bg-[#000] text-white transition-colors hover:bg-[#1f2937]"
            >
              <Icon d={PHONE_OFF} className="size-[17px]" />
            </button>
          </div>
        ) : (
          // the Cheeku robot itself is the launcher (client request)
          <button
            type="button"
            onClick={() => setOpen(true)}
            // start connecting while the pointer is on its way to the click
            onPointerEnter={() => c.warmUp()}
            onFocus={() => c.warmUp()}
            aria-label="Open Cheeku assistant"
            aria-haspopup="dialog"
            className={`block transition-transform hover:scale-105 active:scale-95 ${flyIn ? "anim-mascot-fly-in" : ""}`}
          >
            {/* float on the wrapper, drop-shadow on the image: with both on one
               element the filter re-rasterised every frame */}
            <span className="anim-mascot-float block">
              <img
                decoding="async"
                src="/assets/bot/bot-mascot.webp"
                alt=""
                className="h-[92px] w-auto drop-shadow-[0_18px_22px_rgba(0,0,0,0.25)] sm:h-[124px] md:h-[150px]"
              />
            </span>
          </button>
        )}
      </div>
    );
  }

  /* ---------------- panel ---------------- */
  return (
    <div
      role="dialog"
      aria-label="Chat with Cheeku"
      className={`anim-cheeku-in fixed inset-x-2 bottom-2 ${formOpen ? "z-[116]" : "z-[95]"} flex flex-col overflow-hidden rounded-[24px] border border-[#e5e7eb] bg-white text-[#000] shadow-[0_24px_60px_-16px_rgba(0,0,0,0.35)] transition-[width,height] duration-200 sm:inset-x-auto sm:bottom-4 sm:right-4 ${
        expanded
          ? "h-[min(820px,calc(100dvh-16px))] sm:h-[min(820px,calc(100dvh-32px))] sm:w-[min(600px,calc(100vw-32px))]"
          : "h-[min(600px,calc(100dvh-16px))] sm:h-[min(600px,calc(100dvh-32px))] sm:w-[400px]"
      }`}
    >
      {/* header */}
      {/* z-20: the language list opens over the orb below */}
      <div className="relative z-20 flex h-16 shrink-0 items-center justify-between px-3">
        <div className="flex min-w-0 items-center gap-2">
          {inCall && !messagesView ? (
            // on the orb during a call: the message icon opens the conversation
            <button
              type="button"
              onClick={() => setShowMessages(true)}
              aria-label="Show messages"
              title="Show messages"
              className="relative flex size-8 shrink-0 items-center justify-center rounded-full text-[#000] transition-colors hover:bg-[#f3f4f6]"
            >
              <Icon d={CHAT} className="size-[18px]" />
              {hasTranscript && (
                <span aria-hidden className="absolute right-1 top-1 size-2 rounded-full bg-[#ff6800] ring-2 ring-white" />
              )}
            </button>
          ) : messagesView ? (
            <>
              <button
                type="button"
                onClick={inCall ? () => setShowMessages(false) : c.tapOrb}
                aria-label={inCall ? "Back to the call" : c.status === "speaking" ? "Interrupt Cheeku" : "Cheeku"}
                title={inCall ? "Back to the call" : undefined}
                className="shrink-0 rounded-full"
              >
                <SoftOrb small speed={orbSpeed(c.status)} level={level} dimmed={inCall && c.voicePaused} className="size-8" />
              </button>
              {live && (
                <span aria-live="polite" className="truncate rounded-[15px] bg-[#f3f4f6] px-3 py-1.5 text-[13px] leading-4">
                  {label}
                </span>
              )}
            </>
          ) : (
            <span className="size-8" />
          )}
        </div>

        {/* language menu — before the conversation (or once it has ended) */}
        {(!hasTranscript || !live) && (
          <div className={`${hasTranscript ? "" : "absolute left-1/2 -translate-x-1/2"}`}>
            <button
              type="button"
              onClick={() => setLangOpen((v) => !v)}
              aria-label="Change language"
              aria-expanded={langOpen}
              className="flex h-9 items-center gap-2 rounded-full border border-[#e5e7eb] bg-white px-3 text-[14px] transition-colors hover:bg-[#f9fafb]"
            >
              {lang.flag ? (
                <img src={flagSrc(lang.flag)} alt="" className="h-[14px] w-5 rounded-[2px] object-cover" />
              ) : (
                <Icon d={GLOBE} className="size-4 text-[#6b7280]" />
              )}
              {lang.code === "auto" ? "Auto-detect" : lang.name}
              <Icon d={COLLAPSE} className="size-3.5 text-[#6b7280]" />
            </button>
            {langOpen && (
              <ul
                role="listbox"
                aria-label="Language"
                data-lenis-prevent
                className="absolute left-1/2 top-11 z-30 max-h-[260px] w-[230px] -translate-x-1/2 overflow-y-auto rounded-[16px] border border-[#e5e7eb] bg-white p-1 shadow-[0_12px_32px_-8px_rgba(0,0,0,0.25)]"
              >
                {LANGUAGES.map((l) => (
                  <li key={l.code}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={l.code === c.language}
                      onClick={() => {
                        c.setLanguage(l.code);
                        setLangOpen(false);
                      }}
                      className="flex w-full items-center gap-2.5 rounded-[10px] px-2.5 py-2 text-left text-[14px] hover:bg-[#f3f4f6]"
                    >
                      {l.flag ? (
                        <img src={flagSrc(l.flag)} alt="" className="h-[14px] w-5 rounded-[2px] object-cover" />
                      ) : (
                        <Icon d={GLOBE} className="size-4 text-[#6b7280]" />
                      )}
                      <span className="flex-1">
                        {l.name}
                        {l.native !== l.name && <span className="ml-1.5 text-[#6b7280]">{l.native}</span>}
                      </span>
                      {l.code === c.language && <Icon d={CHECK} className="size-4" />}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        <div className="flex items-center gap-1">
          {hasTranscript && live && (
            <button
              type="button"
              onClick={inCall ? c.exitVoiceMode : startCall}
              aria-label={inCall ? "Switch to text mode" : "Switch to voice mode"}
              title={inCall ? "Switch to text mode" : "Switch to voice mode"}
              className="flex size-8 items-center justify-center rounded-full text-[#000] transition-colors hover:bg-[#f3f4f6]"
            >
              <Icon d={inCall ? KEYBOARD : SOUNDWAVE} className="size-[17px]" />
            </button>
          )}
          {hasTranscript && (
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              aria-label={expanded ? "Collapse widget" : "Expand widget"}
              className="hidden size-8 items-center justify-center rounded-full text-[#000] transition-colors hover:bg-[#f3f4f6] sm:flex"
            >
              <Icon d={expanded ? MINIMIZE : MAXIMIZE} className="size-[16px]" />
            </button>
          )}
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Collapse"
            className="flex size-8 items-center justify-center rounded-full bg-[#f3f4f6] text-[#000] transition-colors hover:bg-[#e5e7eb]"
          >
            <Icon d={MINIMIZE} className="size-[16px]" />
          </button>
        </div>
        {/* soft fade under the header */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-full z-10 h-4 bg-gradient-to-b from-white to-transparent" />
      </div>

      {/* body */}
      {messagesView ? (
        <div ref={listRef} data-lenis-prevent className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto overscroll-contain px-4 pb-4 pt-3">
          {/* a typed chat opens with Cheeku's first message, as ElevenLabs shows the agent's */}
          {c.messages[0]?.role === "user" && <Message m={{ id: "greeting", role: "assistant", text: GREETING }} />}
          {c.messages.map((m) => (
            <div key={m.id} className="contents">
              <Message m={m} />
              {m.role === "note" && ENDED.includes(m.text) && (
                <Rating value={ratings[m.id]} onRate={(n) => rate(m.id, n)} />
              )}
            </div>
          ))}
          {(c.status === "thinking" || c.status === "transcribing") && c.messages.at(-1)?.role !== "assistant" && (
            <div className="flex gap-2.5 pr-16">
              <SoftOrb small className="mt-0.5 size-5 shrink-0" />
              <div role="status" className="inline-flex h-10 items-center gap-1 rounded-[15px] bg-[#f3f4f6] px-3">
                <span className="sr-only">Thinking...</span>
                {[0, 160, 320].map((d) => (
                  <span key={d} aria-hidden className="anim-cheeku-typing size-[7px] rounded-full bg-[#000]" style={{ animationDelay: `${d}ms` }} />
                ))}
              </div>
            </div>
          )}
          {c.error && <ErrorLine text={c.error} onDismiss={c.dismissError} />}
        </div>
      ) : (
        <div className="relative flex min-h-0 flex-1 flex-col items-center justify-center gap-5 px-6 pb-6">
          <div className="relative">
            <button
              type="button"
              onClick={inCall ? c.tapOrb : startCall}
              aria-label={inCall ? (c.status === "speaking" ? "Interrupt Cheeku" : "Cheeku") : "Start a call"}
              className="block rounded-full"
            >
              <SoftOrb speed={orbSpeed(c.status)} level={level} dimmed={inCall && c.voicePaused} className="size-[160px]" />
            </button>
            {!inCall && (
              // ElevenLabs' start-call button: a white disc with a phone, on the orb
              <button
                type="button"
                onClick={startCall}
                aria-label="Start a call"
                className="absolute left-1/2 top-1/2 flex size-[52px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#000] shadow-[0_4px_14px_rgba(0,0,0,0.18)] transition-transform hover:scale-105 active:scale-95"
              >
                <Icon d={PHONE} className="size-[20px]" fill />
              </button>
            )}
          </div>
          {inCall ? (
            <span aria-live="polite" className="rounded-[15px] bg-[#f3f4f6] px-3 py-1.5 text-[14px]">
              {label}
            </span>
          ) : (
            <p className="max-w-[280px] text-center text-[13px] leading-[18px] text-[#6b7280]">
              Ask Cheeku about ChessCurve — programs, ages, classes and the demo. Tap the phone to talk, or send a
              message.
            </p>
          )}
          {c.error && <ErrorLine text={c.error} onDismiss={c.dismissError} />}
        </div>
      )}

      {/* composer: message box with mute · call · send inside */}
      <form
        className="shrink-0 px-3 pb-3"
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
      >
        <div className="flex items-end gap-1 rounded-[18px] border border-[#e5e7eb] bg-white py-1.5 pl-4 pr-1.5 transition-shadow focus-within:ring-2 focus-within:ring-[#000]">
          <textarea
            ref={inputRef}
            rows={1}
            value={draft}
            onChange={(e) => {
              setDraft(e.target.value);
              const t = e.target;
              t.style.height = "auto";
              t.style.height = `${Math.min(t.scrollHeight, 96)}px`;
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                submit();
              }
            }}
            placeholder={!hasTranscript ? "Or send a message..." : live ? "Send a message..." : "Start a new conversation"}
            aria-label="Text message input"
            maxLength={500}
            className="max-h-24 min-h-9 min-w-0 flex-1 resize-none bg-transparent py-2 text-[14px] leading-5 outline-none placeholder:text-[#9ca3af]"
          />
          {inCall && (
            <button
              type="button"
              onClick={c.toggleVoiceMic}
              aria-label={c.voicePaused ? "Unmute microphone" : "Mute microphone"}
              aria-pressed={c.voicePaused}
              className={`flex size-9 shrink-0 items-center justify-center rounded-full transition-colors ${
                c.voicePaused ? "bg-[#f3f4f6]" : "hover:bg-[#f9fafb]"
              }`}
            >
              <Icon d={c.voicePaused ? MIC_OFF : MIC} className="size-[18px]" />
            </button>
          )}
          {inCall ? (
            <button
              type="button"
              onClick={() => setConfirmEnd(true)}
              aria-label="End call"
              className="flex size-9 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-[#f9fafb]"
            >
              <Icon d={PHONE_OFF} className="size-[17px]" />
            </button>
          ) : hasTranscript && live ? (
            <button
              type="button"
              onClick={() => setConfirmEnd(true)}
              aria-label="End chat"
              title="End chat"
              className="flex size-9 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-[#f9fafb]"
            >
              <Icon d={STOP} className="size-[15px]" />
            </button>
          ) : hasTranscript ? (
            <button
              type="button"
              onClick={startCall}
              aria-label="Start a call"
              className="flex size-9 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-[#f9fafb]"
            >
              <Icon d={PHONE} className="size-[17px]" />
            </button>
          ) : null}
          <button
            type="submit"
            disabled={!draft.trim()}
            aria-label="Send"
            className={`flex size-9 shrink-0 items-center justify-center rounded-full transition-colors ${
              draft.trim() ? "bg-[#000] text-white hover:bg-[#1f2937]" : "text-[#9ca3af]"
            }`}
          >
            <Icon d={SEND} className="size-[16px]" />
          </button>
        </div>
      </form>

      {/* ElevenLabs' terms card, adapted to ChessCurve */}
      {termsFor && (
        <div className="absolute inset-0 z-40 flex items-end justify-center bg-[#000]/30 p-3 sm:items-center">
          <div
            role="alertdialog"
            aria-labelledby="cheeku-terms-title"
            className="flex w-full max-w-[380px] flex-col gap-2 rounded-[24px] bg-white p-3 text-[14px] shadow-[0_12px_32px_-8px_rgba(0,0,0,0.3)]"
          >
            <div className="flex flex-col gap-2 p-2 pt-1">
              <p id="cheeku-terms-title" className="text-[15px] font-medium leading-[22px]">
                By clicking &lsquo;I agree&rsquo; and using this service, you are confirming:
              </p>
              <ul className="flex list-disc flex-col gap-1.5 pl-5 text-[13px] leading-[19px] text-[#6b7280]">
                <li>You are over the age of 18, or using it with a parent or guardian</li>
                <li>You acknowledge you are talking to Cheeku, an AI assistant</li>
                <li>
                  You consent to your voice and messages being processed by our AI provider (OpenAI) to answer you
                </li>
                <li>
                  You acknowledge our Privacy Policy, available at{" "}
                  <a href="/privacy" className="text-[#000] underline underline-offset-2">
                    chesscurve.com/privacy
                  </a>
                </li>
              </ul>
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setTermsFor(null)}
                className="h-10 flex-1 rounded-[18px] border border-[#e5e7eb] px-4 font-medium hover:bg-[#f9fafb]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={acceptTerms}
                className="h-10 flex-1 rounded-[18px] bg-[#000] px-4 font-medium text-white hover:bg-[#1f2937]"
              >
                I agree
              </button>
            </div>
          </div>
        </div>
      )}

      {/* "End this call?" */}
      {confirmEnd && (
        <div
          className="absolute inset-0 z-40 flex items-center justify-center bg-[#000]/30 p-4"
          onClick={() => setConfirmEnd(false)}
        >
          <div
            role="alertdialog"
            aria-labelledby="cheeku-end-title"
            onClick={(e) => e.stopPropagation()}
            className="flex w-full max-w-[340px] flex-col gap-2 rounded-[24px] bg-white p-3 text-[14px] shadow-[0_12px_32px_-8px_rgba(0,0,0,0.3)]"
          >
            <div className="p-2 pt-1">
              <h2 id="cheeku-end-title" className="pb-1 text-[15px] font-medium">
                {inCall ? "End this call?" : "End this chat?"}
              </h2>
              <p className="text-[#6b7280]">
                {inCall
                  ? "Cheeku will stop listening. You can start a new call at any time."
                  : "You won't be able to send more messages in this conversation. You can start a new one at any time."}
              </p>
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmEnd(false)}
                className="h-9 rounded-[18px] border border-[#e5e7eb] px-4 font-medium hover:bg-[#f9fafb]"
              >
                Cancel
              </button>
              <button type="button" onClick={endNow} className="h-9 rounded-[18px] bg-[#000] px-4 font-medium text-white hover:bg-[#1f2937]">
                {inCall ? "End call" : "End chat"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Message({ m }: { m: CheekuMessage }) {
  if (m.role === "note") {
    return <p className="px-8 text-center text-[12px] leading-4 text-[#6b7280]">{m.text}</p>;
  }
  const mine = m.role === "user";
  return (
    <div className={`anim-cheeku-msg flex gap-2.5 ${mine ? "justify-end pl-16" : "pr-16"}`}>
      {!mine && <SoftOrb small className="mt-0.5 size-5 shrink-0" />}
      <div
        dir="auto"
        className={`min-w-0 whitespace-pre-wrap break-words rounded-[15px] px-3 py-2.5 text-[14px] leading-5 ${
          mine ? "bg-[#000] text-white" : "bg-[#f3f4f6] text-[#000]"
        } ${m.pending ? "opacity-60" : ""}`}
      >
        {m.text}
      </div>
    </div>
  );
}

/** ElevenLabs' end-of-conversation feedback: five stars, then a thank-you */
function Rating({ value, onRate }: { value?: number; onRate: (n: number) => void }) {
  const [hover, setHover] = useState(0);
  const shown = value ?? hover;
  return (
    <div className="flex flex-col items-center px-8">
      <p className="text-[14px] font-medium">{value ? "Thank you for your feedback!" : "How was this conversation?"}</p>
      <div
        role="radiogroup"
        aria-label="How was this conversation?"
        className="flex gap-1 py-3"
        onMouseLeave={() => setHover(0)}
      >
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            role="radio"
            aria-checked={value === n}
            aria-label={`${n} star${n > 1 ? "s" : ""}`}
            disabled={!!value}
            onClick={() => onRate(n)}
            onMouseEnter={() => !value && setHover(n)}
            className="p-0.5 disabled:cursor-default"
          >
            <svg viewBox="0 0 24 24" aria-hidden className="size-6">
              <path
                d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z"
                fill={n <= shown ? "#000" : "none"}
                stroke={n <= shown ? "#000" : "#d1d5db"}
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        ))}
      </div>
    </div>
  );
}

function ErrorLine({ text, onDismiss }: { text: string; onDismiss: () => void }) {
  return (
    <p role="alert" className="px-8 text-center text-[12px] leading-4 text-[#ef4444]">
      {text}{" "}
      <button type="button" onClick={onDismiss} className="underline underline-offset-2">
        Dismiss
      </button>
    </p>
  );
}
