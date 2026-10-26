"use client";

import { useEffect, useRef, useState } from "react";
import { useLeadModal } from "../LeadModalProvider";
import { SIGN_IN_URL } from "@/lib/cheeku/config";
import { useCheeku, type CheekuStatus } from "@/lib/cheeku/useCheeku";

/* Cheeku's chat window — opened from the floating mascot.

   Top: Sign up (the site's registration pop-up) and Sign in. Then the
   conversation, then the composer: mic (voice) + text box (typing). Voice and
   typing share one live session; replies are spoken and transcribed.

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
  ready: "Online — type, or tap the mic to ask by voice",
  listening: "Listening… tap the mic when you're done",
  transcribing: "Got it — understanding…",
  thinking: "Thinking…",
  speaking: "Speaking… tap the mic to stop and ask",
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
const STOP = "M7 7h10v10H7z";
const SEND = "M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z";
const CLOSE = "M18 6 6 18M6 6l12 12";
const SPEAKER = "M11 5 6 9H2v6h4l5 4V5zM15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14";
const SPEAKER_OFF = "M11 5 6 9H2v6h4l5 4V5zM23 9l-6 6M17 9l6 6";

export default function CheekuChat({ open, onClose }: { open: boolean; onClose: () => void }) {
  const c = useCheeku();
  const { open: openSignUp } = useLeadModal();
  const [draft, setDraft] = useState("");
  const [signInNote, setSignInNote] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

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

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      // the Sign up pop-up (aria-modal) sits on top: Escape belongs to it, not the chat
      if (document.querySelector('[role="dialog"][aria-modal="true"]')) return;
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
            <StatusDot status={c.status} />
            {STATUS_TEXT[c.status]}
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
          getting started. Type to chat, or tap the mic to ask by voice. I can chat in English, हिंदी,
          తెలుగు and more!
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
        <button
          type="button"
          // Tap, speak, and the question is sent by itself after a short pause —
          // or tap again to send straight away. Tapping while Cheeku is speaking
          // stops Cheeku and starts listening. Works while still connecting:
          // recording starts instantly and never waits for the session.
          onClick={() => (c.micOn ? c.stopMic() : void c.startMic())}
          aria-label={
            c.status === "speaking"
              ? "Stop Cheeku and ask something"
              : c.micOn
                ? "Send my question"
                : "Ask Cheeku by voice"
          }
          aria-pressed={c.micOn}
          disabled={c.status === "transcribing"}
          className={`relative flex size-11 shrink-0 items-center justify-center rounded-full text-white transition-transform active:scale-95 disabled:opacity-60 ${
            c.micOn ? "bg-[#ec1380]" : ""
          }`}
          style={c.micOn ? undefined : { backgroundImage: ORANGE }}
        >
          {/* live level ring: grows with the visitor's voice, so they can see they're heard */}
          {c.micOn && (
            <span
              aria-hidden
              className="absolute inset-0 rounded-full bg-[#ec1380]/30 transition-transform duration-75"
              style={{ transform: `scale(${1 + c.level * 0.6})` }}
            />
          )}
          <Icon d={c.micOn ? SEND : MIC} className="relative size-5" />
        </button>
        <input
          ref={inputRef}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Type your question…"
          aria-label="Type your question"
          maxLength={500}
          className="h-11 min-w-0 flex-1 rounded-full border border-[#e6e6e6] bg-[#fafafa] px-4 text-[14px] text-[#0b0b0b] outline-none placeholder:text-[#a3a3a3] focus:border-[#ff6800]"
        />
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
