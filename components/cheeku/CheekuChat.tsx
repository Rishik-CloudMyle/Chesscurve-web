"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useLeadModal } from "../LeadModalProvider";
import { SIGN_IN_URL } from "@/lib/cheeku/config";
import { showOnSite } from "@/lib/cheeku/siteNav";
import { useCheeku, type CheekuStatus } from "@/lib/cheeku/useCheeku";
import VoiceMode from "./VoiceMode";

/* Cheeku's chat window — opened from the floating mascot.

   Top: Sign up (the site's registration pop-up) and Sign in. Then the
   conversation, then the composer, laid out like ChatGPT's:
     [Cheeku button] [message box] [mic] [send]
   - Cheeku button → voice mode: a hands-free call screen with an animated orb
     (VoiceMode) — Cheeku listens, answers out loud, and listens again.
   - mic → dictation: what the visitor says is typed into the message box,
     to edit and send; Cheeku then answers in text.
   Typing, dictation and voice mode share one conversation.

   Desktop/tablet: a 380px card above the mascot's corner. Phone: a bottom
   sheet the full width of the screen. The message list carries
   data-lenis-prevent so it scrolls on its own instead of the page. */

const ORANGE =
  "linear-gradient(180deg,rgba(255,255,255,0.2) 0%,rgba(255,255,255,0) 100%),linear-gradient(90deg,#ff6800,#ff6800)";

const SUGGESTIONS = [
  "What programs do you offer?",
  "How does a semester work?",
  "What age can my child start?",
  "Book a free demo",
];

const STATUS_TEXT: Record<CheekuStatus, string> = {
  idle: "Ask me anything about ChessCurve",
  connecting: "Connecting…",
  ready: "Online — type, or talk to me by voice",
  listening: "Listening…",
  transcribing: "Got it — understanding…",
  thinking: "Thinking…",
  speaking: "Speaking…",
};

function StatusDot({ status }: { status: CheekuStatus }) {
  if (status === "speaking") {
    return (
      <span aria-hidden className="flex h-3 items-end gap-[2px]">
        {[0, 1, 2].map((i) => (
          <span key={i} className="anim-cheeku-bar w-[3px] rounded-full bg-[#ff6800]" style={{ animationDelay: `${i * 0.15}s` }} />
        ))}
      </span>
    );
  }
  const color =
    status === "listening"
      ? "bg-[#ec1380]"
      : status === "thinking" || status === "connecting" || status === "transcribing"
        ? "bg-[#fb9d05]"
        : "bg-[#1eab71]";
  return (
    <span aria-hidden className="relative flex size-2">
      {(status === "listening" || status === "thinking" || status === "connecting" || status === "transcribing") && (
        <span className={`absolute inset-0 animate-ping rounded-full opacity-60 ${color}`} />
      )}
      <span className={`relative size-2 rounded-full ${color}`} />
    </span>
  );
}

function Icon({ d, className = "size-5" }: { d: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}>
      <path d={d} />
    </svg>
  );
}

const MIC = "M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3zM19 10v2a7 7 0 0 1-14 0v-2M12 19v3";
const MIC_OFF =
  "M2 2l20 20M9 9v3a3 3 0 0 0 5.12 2.12M15 9.34V5a3 3 0 0 0-5.94-.6M17 16.95A7 7 0 0 1 5 12v-2m14 0v2a7 7 0 0 1-.11 1.23M12 19v3";
const STOP = "M7 7h10v10H7z";
const SPINNER = "M21 12a9 9 0 1 1-6.22-8.56";
const SEND = "M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z";
const CLOSE = "M18 6 6 18M6 6l12 12";
const SPEAKER = "M11 5 6 9H2v6h4l5 4V5zM15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14";
const SPEAKER_OFF = "M11 5 6 9H2v6h4l5 4V5zM23 9l-6 6M17 9l6 6";

export default function CheekuChat({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [draft, setDraft] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  // phones: while Cheeku shows part of the site, the chat shrinks to a slim bar
  // so the page is visible; holds what's being shown (null = full chat)
  const [peek, setPeek] = useState<string | null>(null);
  const c = useCheeku({
    // dictation lands in the message box (appended), ready to edit and send
    onDictation: (text) => {
      setDraft((d) => (d.trim() ? `${d.trim()} ${text}` : text));
      inputRef.current?.focus();
    },
    // Cheeku's show_on_site: open the page, scroll to the section, highlight it
    // While Cheeku shows something, the chat shrinks to a slim bar so the page
    // is actually visible: always during a voice call (the full card hid the
    // section on laptops), and for typed chat on phones and tablets, where the
    // card covers most of the screen.
    onShow: async (target, faqQuestion) => {
      const compact = voiceModeRef.current || window.innerWidth < 1024;
      if (compact) setPeek("Opening…");
      const result = await showOnSite(target, faqQuestion, (path) => router.push(path));
      if (compact) setPeek(result.ok ? (result.showing ?? "") : null);
      return result;
    },
  });
  const { open: openSignUp } = useLeadModal();
  const [signInNote, setSignInNote] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);

  // keep the newest line in view
  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [c.messages, c.error, c.status]);

  // closing the window ends the live session (no idle audio, no cost)
  const close = () => {
    c.end();
    onClose();
  };

  // Connect as the chat opens: tapping the mic is then instant, and a parent who
  // starts talking right away isn't cut off while the session is set up. An open
  // session with no speech costs nothing and closes itself after the idle timeout.
  useEffect(() => {
    if (open) c.warmUp();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once per open
  }, [open]);

  // Escape leaves voice mode first, then closes the chat (read via ref: the
  // listener below is bound once per open)
  const voiceModeRef = useRef(false);
  voiceModeRef.current = c.voiceMode;
  const exitVoiceRef = useRef(c.exitVoiceMode);
  exitVoiceRef.current = c.exitVoiceMode;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      // the Sign up pop-up (aria-modal) sits on top: Escape belongs to it, not the chat
      if (document.querySelector('[role="dialog"][aria-modal="true"]')) return;
      if (voiceModeRef.current) return exitVoiceRef.current();
      close();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- close is stable enough per open
  }, [open]);

  if (!open) return null;

  const submit = (text: string) => {
    if (!text.trim()) return;
    void c.sendText(text);
    setDraft("");
  };

  const hasChat = c.messages.some((m) => m.role === "user");

  // "Peek" bar: the page Cheeku opened stays visible; the conversation (voice
  // included) carries on here, and one tap brings the full chat back.
  if (peek !== null) {
    const speakingNow = c.voiceMode && c.status === "speaking";
    const saying = speakingNow ? [...c.messages].reverse().find((m) => m.role === "assistant")?.text : undefined;
    return (
      <div
        role="dialog"
        aria-label="Chat with Cheeku"
        className="anim-cheeku-in fixed inset-x-2 bottom-2 z-[95] flex items-center gap-2.5 rounded-[22px] border border-[#e6e6e6] bg-white/95 p-2 shadow-[0_18px_50px_-14px_rgba(0,0,0,0.35)] backdrop-blur sm:inset-x-auto sm:bottom-4 sm:right-4 sm:w-[440px]"
      >
        {c.voiceMode ? (
          <button
            type="button"
            onClick={c.tapOrb}
            aria-label={speakingNow ? "Interrupt Cheeku" : "Cheeku"}
            className="size-12 shrink-0 rounded-full"
          >
            {/* the voice screen's orb in miniature (same swirl) */}
            <span
              className={`relative block size-12 overflow-hidden rounded-full transition-transform duration-300 ${c.voicePaused ? "grayscale-[0.85]" : ""}`}
              style={{ transform: `scale(${1 + (c.status === "speaking" ? c.outLevel : c.micLevel) * 0.1})` }}
            >
              <span
                className="anim-cheeku-orb-spin absolute -inset-[30%] blur-[6px]"
                style={{ background: "conic-gradient(from 0deg, #ff6800, #ffb27a, #b976ff, #ffd9bf, #ff8633, #ff6800)" }}
              />
              <span className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_32%_26%,rgba(255,255,255,0.85)_0%,rgba(255,255,255,0)_45%)]" />
            </span>
          </button>
        ) : (
          <img src="/assets/bot/cheeku-avatar.webp" alt="" className="size-12 shrink-0 rounded-full bg-[#fff3eb] object-cover" />
        )}
        <div className="min-w-0 flex-1" aria-live="polite">
          <p className="truncate text-[13px] font-semibold leading-4 text-[#0b0b0b]">
            Cheeku · {c.voiceMode && c.voicePaused ? "Mic is off" : STATUS_TEXT[c.status]}
          </p>
          <p className="mt-0.5 line-clamp-2 text-[12px] leading-4 text-[#535353]">
            {saying || (peek ? `Showing: ${peek}` : "Opening…")}
          </p>
        </div>
        {c.voiceMode && (
          <button
            type="button"
            onClick={c.toggleVoiceMic}
            aria-label={c.voicePaused ? "Turn the mic on" : "Turn the mic off"}
            aria-pressed={!c.voicePaused}
            className={`flex size-10 shrink-0 items-center justify-center rounded-full transition-colors ${
              c.voicePaused ? "bg-[#0b0b0b]/[0.07] text-[#0b0b0b]" : "text-[#0b0b0b] hover:bg-[#f5f5f5]"
            }`}
          >
            <Icon d={c.voicePaused ? MIC_OFF : MIC} className="size-5" />
          </button>
        )}
        <button
          type="button"
          onClick={() => setPeek(null)}
          aria-label="Open the chat"
          className="flex h-10 shrink-0 items-center gap-1 rounded-full bg-[#0b0b0b] px-3.5 text-[13px] font-semibold text-white"
        >
          Chat
          <Icon d="M18 15l-6-6-6 6" className="size-4" />
        </button>
        <button
          type="button"
          onClick={c.voiceMode ? c.exitVoiceMode : close}
          aria-label={c.voiceMode ? "End voice conversation" : "Close chat"}
          className={`flex size-10 shrink-0 items-center justify-center rounded-full ${
            c.voiceMode ? "text-[#dc2626] hover:bg-[#dc2626]/[0.08]" : "text-[#404040] hover:bg-[#f5f5f5]"
          }`}
        >
          <Icon d={CLOSE} className="size-5" />
        </button>
      </div>
    );
  }

  return (
    <div
      role="dialog"
      aria-label="Chat with Cheeku"
      className="anim-cheeku-in fixed inset-x-2 bottom-2 z-[95] flex max-h-[min(640px,calc(100dvh-16px))] flex-col overflow-hidden rounded-[24px] border border-[#e6e6e6] bg-white shadow-[0_32px_80px_-20px_rgba(0,0,0,0.35)] sm:inset-x-auto sm:bottom-4 sm:right-4 sm:w-[380px]"
    >
      {/* header */}
      <div className="flex items-center gap-3 border-b border-[#f0f0f0] px-4 py-3">
        <img src="/assets/bot/cheeku-avatar.webp" alt="" className="size-10 shrink-0 rounded-full bg-[#fff3eb] object-cover" />
        <div className="min-w-0 flex-1">
          <p className="text-[16px] font-semibold leading-5 text-[#0b0b0b]">Cheeku</p>
          <p className="flex items-center gap-1.5 truncate text-[12px] leading-4 text-[#535353]" aria-live="polite">
            <StatusDot status={c.dictation === "recording" ? "listening" : c.dictation === "transcribing" ? "transcribing" : c.status} />
            {c.dictation === "recording"
              ? "Listening… tap the mic when you're done"
              : c.dictation === "transcribing"
                ? "Typing what you said…"
                : STATUS_TEXT[c.status]}
          </p>
        </div>
        <button
          type="button"
          onClick={c.toggleMute}
          aria-label={c.muted ? "Unmute Cheeku" : "Mute Cheeku"}
          aria-pressed={c.muted}
          className="flex size-9 items-center justify-center rounded-[10px] text-[#404040] transition-colors hover:bg-[#f5f5f5]"
        >
          <Icon d={c.muted ? SPEAKER_OFF : SPEAKER} />
        </button>
        <button
          type="button"
          onClick={close}
          aria-label="Close chat"
          className="flex size-9 items-center justify-center rounded-[10px] text-[#404040] transition-colors hover:bg-[#f5f5f5]"
        >
          <Icon d={CLOSE} />
        </button>
      </div>

      {/* sign up / sign in */}
      <div className="flex flex-col gap-1.5 border-b border-[#f0f0f0] bg-[#fffaf6] px-4 py-2.5">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => openSignUp("cheeku-signup")}
            className="flex-1 rounded-[10px] border border-white/[0.12] px-3 py-2 text-[14px] font-semibold text-white shadow-[0px_1px_2px_rgba(14,18,27,0.24),0px_0px_0px_1px_#f97316] transition-transform hover:scale-[1.02] active:scale-[0.98]"
            style={{ backgroundImage: ORANGE }}
          >
            Sign up
          </button>
          {SIGN_IN_URL ? (
            <a
              href={SIGN_IN_URL}
              className="flex flex-1 items-center justify-center rounded-[10px] border border-[#e6e6e6] bg-white px-3 py-2 text-[14px] font-semibold text-[#0b0b0b] transition-colors hover:bg-[#fafafa]"
            >
              Sign in
            </a>
          ) : (
            <button
              type="button"
              onClick={() => setSignInNote((v) => !v)}
              className="flex-1 rounded-[10px] border border-[#e6e6e6] bg-white px-3 py-2 text-[14px] font-semibold text-[#0b0b0b] transition-colors hover:bg-[#fafafa]"
            >
              Sign in
            </button>
          )}
        </div>
        {signInNote && !SIGN_IN_URL && (
          <p className="text-[12px] leading-4 text-[#535353]">
            Student &amp; parent sign-in opens with our launch. New here? Tap Sign up to reserve your place.
          </p>
        )}
      </div>

      {/* conversation */}
      <div ref={listRef} data-lenis-prevent className="flex min-h-[220px] flex-1 flex-col gap-3 overflow-y-auto overscroll-contain bg-[#fcfcfc] px-4 py-4">
        <Bubble role="assistant">
          Hi! I&rsquo;m Cheeku 👋 Ask me anything about ChessCurve — programs, classes, demos or
          getting started. Type your question, or tap my face below to talk to me by voice. I
          can chat in English, हिंदी, తెలుగు and more!
        </Bubble>

        {!hasChat && (
          <div className="flex flex-wrap gap-2">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => submit(s)}
                className="rounded-full border border-[#ffd9bf] bg-white px-3 py-1.5 text-[13px] text-[#c2410c] transition-colors hover:bg-[#fff3eb]"
              >
                {s}
              </button>
            ))}
          </div>
        )}

        {c.messages.map((m) =>
          m.role === "note" ? (
            <p key={m.id} className="self-center rounded-full bg-[#f5f5f5] px-3 py-1 text-center text-[12px] text-[#535353]">
              {m.text}
            </p>
          ) : (
            <Bubble key={m.id} role={m.role} pending={m.pending}>
              {m.text}
            </Bubble>
          ),
        )}

        {c.status === "thinking" && c.messages.at(-1)?.role !== "assistant" && (
          <Bubble role="assistant" pending>
            <span className="inline-flex gap-1">
              {[0, 1, 2].map((i) => (
                <span key={i} className="size-1.5 animate-bounce rounded-full bg-[#a3a3a3]" style={{ animationDelay: `${i * 0.12}s` }} />
              ))}
            </span>
          </Bubble>
        )}

        {c.error && (
          <div role="alert" className="flex items-start gap-2 rounded-[12px] border border-[#fde3c4] bg-[#fff8ec] px-3 py-2 text-[13px] leading-5 text-[#7c3a00]">
            <span className="flex-1">{c.error}</span>
            <button type="button" onClick={c.dismissError} aria-label="Dismiss" className="shrink-0 text-[#b45309]">
              <Icon d={CLOSE} className="size-4" />
            </button>
          </div>
        )}
      </div>

      {/* composer */}
      <form
        className="flex items-center gap-2 border-t border-[#f0f0f0] px-3 pb-3 pt-3"
        onSubmit={(e) => {
          e.preventDefault();
          submit(draft);
          inputRef.current?.focus();
        }}
      >
        {/* Cheeku → voice mode (the orb call screen) */}
        <button
          type="button"
          onClick={c.enterVoiceMode}
          aria-label="Talk to Cheeku by voice"
          title="Talk to Cheeku"
          className="relative flex size-11 shrink-0 items-center justify-center rounded-full p-[2px] transition-transform hover:scale-105 active:scale-95"
          style={{ backgroundImage: "conic-gradient(from 180deg, #ff6800, #ffb27a, #b976ff, #ff8633, #ff6800)" }}
        >
          <img src="/assets/bot/cheeku-avatar.webp" alt="" className="size-full rounded-full bg-white object-cover" />
          {/* little sound-wave badge: "this one talks" */}
          <span aria-hidden className="absolute -bottom-0.5 -right-0.5 flex size-[18px] items-center justify-center rounded-full bg-[#ff6800] ring-2 ring-white">
            <span className="flex h-2 items-end gap-[1.5px]">
              <span className="h-1 w-[2px] rounded-full bg-white" />
              <span className="h-2 w-[2px] rounded-full bg-white" />
              <span className="h-1.5 w-[2px] rounded-full bg-white" />
            </span>
          </span>
        </button>
        <input
          ref={inputRef}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder={c.dictation === "recording" ? "Listening…" : "Type your question…"}
          aria-label="Type your question"
          maxLength={500}
          className="h-11 min-w-0 flex-1 rounded-full border border-[#e6e6e6] bg-[#fafafa] px-4 text-[14px] text-[#0b0b0b] outline-none placeholder:text-[#a3a3a3] focus:border-[#ff6800]"
        />
        {/* mic → dictation: speech typed into the box above, to edit and send */}
        <button
          type="button"
          onClick={c.toggleDictation}
          aria-label={c.dictation === "recording" ? "Stop and type what I said" : "Dictate your question"}
          aria-pressed={c.dictation === "recording"}
          disabled={c.dictation === "transcribing"}
          className={`relative flex size-11 shrink-0 items-center justify-center rounded-full transition-colors disabled:opacity-70 ${
            c.dictation === "recording"
              ? "bg-[#ec1380] text-white"
              : "border border-[#e6e6e6] bg-white text-[#404040] hover:bg-[#fafafa]"
          }`}
        >
          {/* live level ring while dictating, so the visitor can see they're heard */}
          {c.dictation === "recording" && (
            <span
              aria-hidden
              className="absolute inset-0 rounded-full bg-[#ec1380]/30 transition-transform duration-75"
              style={{ transform: `scale(${1 + c.micLevel * 0.6})` }}
            />
          )}
          <Icon
            d={c.dictation === "recording" ? STOP : c.dictation === "transcribing" ? SPINNER : MIC}
            className={`relative size-5 ${c.dictation === "transcribing" ? "animate-spin" : ""}`}
          />
        </button>
        <button
          type="submit"
          aria-label="Send"
          disabled={!draft.trim()}
          className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#0b0b0b] text-white transition-opacity disabled:opacity-30"
        >
          <Icon d={SEND} className="size-[18px]" />
        </button>
      </form>
      <div className="flex items-center justify-between px-4 pb-2.5 text-[11px] text-[#a3a3a3]">
        <span>Answers come from the ChessCurve website.</span>
        {c.live && (
          <button type="button" onClick={c.end} className="font-medium text-[#535353] underline underline-offset-2 hover:text-[#ff6800]">
            End chat
          </button>
        )}
      </div>

      {c.voiceMode && (
        <VoiceMode
          status={c.status}
          paused={c.voicePaused}
          micLevel={c.micLevel}
          outLevel={c.outLevel}
          messages={c.messages}
          error={c.error}
          onTapOrb={c.tapOrb}
          onToggleMic={c.toggleVoiceMic}
          onEnd={c.exitVoiceMode}
        />
      )}
    </div>
  );
}

function Bubble({ role, pending, children }: { role: "user" | "assistant"; pending?: boolean; children: React.ReactNode }) {
  const mine = role === "user";
  return (
    <div
      className={`max-w-[85%] whitespace-pre-wrap rounded-[18px] px-3.5 py-2.5 text-[14px] leading-5 ${
        mine
          ? "self-end rounded-br-[6px] bg-[#0b0b0b] text-white"
          : "self-start rounded-bl-[6px] border border-[#f0f0f0] bg-white text-[#0b0b0b]"
      } ${pending ? "opacity-60" : ""}`}
    >
      {children}
    </div>
  );
}
