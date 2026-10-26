"use client";

import type { CheekuMessage, CheekuStatus } from "@/lib/cheeku/useCheeku";

/* Cheeku's voice mode — the "call" screen that covers the chat card, in the
   spirit of ChatGPT's mobile voice mode: a large animated orb, one line of
   status, a live caption, and two round controls (mic on/off, end).

   The orb is pure CSS: a slowly turning conic gradient in ChessCurve's orange,
   peach and purple, blurred and masked to a circle, with a glossy highlight.
   It grows with the visitor's voice while listening and pulses with Cheeku's
   voice while speaking; it breathes while thinking and greys out when the mic
   is off. Tapping it interrupts Cheeku / sends now / resumes listening. */

const STATUS: Record<CheekuStatus, string> = {
  idle: "Connecting…",
  connecting: "Connecting…",
  ready: "Your turn",
  listening: "Listening…",
  transcribing: "Got it…",
  thinking: "Thinking…",
  speaking: "Speaking…",
};

const HINT: Partial<Record<CheekuStatus, string>> = {
  listening: "Speak naturally — I'll answer when you pause. Tap the orb to send now.",
  speaking: "Tap the orb to interrupt",
};

function Icon({ d, className = "size-6" }: { d: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}>
      <path d={d} />
    </svg>
  );
}

const MIC = "M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3zM19 10v2a7 7 0 0 1-14 0v-2M12 19v3";
const MIC_OFF =
  "M2 2l20 20M9 9v3a3 3 0 0 0 5.12 2.12M15 9.34V5a3 3 0 0 0-5.94-.6M17 16.95A7 7 0 0 1 5 12v-2m14 0v2a7 7 0 0 1-.11 1.23M12 19v3";
const CLOSE = "M18 6 6 18M6 6l12 12";
const CHEVRON_DOWN = "M6 9l6 6 6-6";

export default function VoiceMode({
  status,
  paused,
  micLevel,
  outLevel,
  messages,
  error,
  onTapOrb,
  onToggleMic,
  onEnd,
}: {
  status: CheekuStatus;
  paused: boolean;
  micLevel: number;
  outLevel: number;
  messages: CheekuMessage[];
  error: string | null;
  onTapOrb: () => void;
  onToggleMic: () => void;
  onEnd: () => void;
}) {
  const shown: CheekuStatus = paused && status !== "speaking" && status !== "thinking" ? "ready" : status;
  const level = shown === "speaking" ? outLevel : shown === "listening" ? micLevel : 0;
  // gentle: a soft swell with Cheeku's voice, a little livelier with the visitor's
  const scale = 1 + level * (shown === "speaking" ? 0.08 : 0.14);
  const spin = shown === "speaking" ? "7s" : shown === "thinking" || shown === "transcribing" ? "3s" : "10s";

  // caption: what Cheeku is saying while it speaks; otherwise the visitor's last words
  const last = [...messages].reverse().find((m) => m.role !== "note");
  const caption =
    shown === "speaking" || shown === "thinking"
      ? [...messages].reverse().find((m) => m.role === "assistant")?.text
      : last?.role === "user" && !last.pending
        ? last.text
        : undefined;

  return (
    <div
      role="region"
      aria-label="Voice conversation with Cheeku"
      className="anim-cheeku-in absolute inset-0 z-20 flex flex-col bg-[radial-gradient(120%_80%_at_50%_0%,#fff3eb_0%,#ffffff_55%)]"
    >
      {/* top bar */}
      <div className="flex items-center justify-between px-4 pt-3">
        <div className="flex items-center gap-2">
          <img src="/assets/bot/cheeku-avatar.webp" alt="" className="size-7 rounded-full bg-[#fff3eb] object-cover" />
          <span className="text-[14px] font-semibold text-[#0b0b0b]">Talking to Cheeku</span>
        </div>
        <button
          type="button"
          onClick={onEnd}
          aria-label="Back to chat"
          className="flex size-9 items-center justify-center rounded-full text-[#404040] transition-colors hover:bg-black/5"
        >
          <Icon d={CHEVRON_DOWN} className="size-5" />
        </button>
      </div>

      {/* orb */}
      <div className="flex flex-1 flex-col items-center justify-center gap-6 px-6">
        <button
          type="button"
          onClick={onTapOrb}
          aria-label={
            shown === "speaking"
              ? "Interrupt Cheeku"
              : shown === "listening"
                ? "Send what I said"
                : paused
                  ? "Turn the mic on and talk"
                  : "Cheeku"
          }
          className="relative size-[176px] rounded-full outline-none focus-visible:ring-4 focus-visible:ring-[#ff6800]/40 sm:size-[196px]"
        >
          {/* soft glow behind the orb */}
          <span
            aria-hidden
            className={`absolute -inset-6 rounded-full bg-[radial-gradient(circle,#ff8633_0%,rgba(255,134,51,0)_68%)] transition-opacity duration-500 ${
              paused ? "opacity-20" : "opacity-55"
            } ${shown === "thinking" || shown === "transcribing" ? "anim-cheeku-orb-breathe" : ""}`}
          />
          <span
            aria-hidden
            className={`absolute inset-0 overflow-hidden rounded-full shadow-[0_24px_60px_-18px_rgba(255,104,0,0.55)] transition-[transform,filter] duration-300 ease-out ${
              paused ? "grayscale-[0.85]" : ""
            }`}
            style={{ transform: `scale(${scale})` }}
          >
            <span
              className="anim-cheeku-orb-spin absolute -inset-[30%] blur-[18px]"
              style={{
                animationDuration: spin,
                background:
                  "conic-gradient(from 0deg, #ff6800, #ffb27a, #b976ff, #ffd9bf, #ff8633, #ffc16d, #ff6800)",
              }}
            />
            {/* glossy highlight + depth */}
            <span className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_32%_26%,rgba(255,255,255,0.9)_0%,rgba(255,255,255,0)_42%)]" />
            <span className="absolute inset-0 rounded-full shadow-[inset_0_-18px_40px_rgba(156,51,255,0.25),inset_0_10px_30px_rgba(255,255,255,0.35)]" />
          </span>
          {/* listening ring */}
          {shown === "listening" && (
            <span aria-hidden className="anim-cheeku-ring pointer-events-none absolute inset-0 rounded-full" />
          )}
          {paused && shown === "ready" && (
            <span aria-hidden className="absolute inset-0 flex items-center justify-center text-white/90">
              <Icon d={MIC_OFF} className="size-9" />
            </span>
          )}
        </button>

        <div className="flex min-h-[92px] w-full max-w-[300px] flex-col items-center gap-2 text-center" aria-live="polite">
          <p className="text-[17px] font-semibold text-[#0b0b0b]">{paused && shown === "ready" ? "Mic is off" : STATUS[shown]}</p>
          {error ? (
            <p className="rounded-[12px] bg-[#fff8ec] px-3 py-1.5 text-[12.5px] leading-[18px] text-[#7c3a00]">{error}</p>
          ) : caption ? (
            <p className="line-clamp-3 text-[13.5px] leading-5 text-[#535353]">{caption}</p>
          ) : (
            <p className="text-[12.5px] leading-[18px] text-[#a3a3a3]">
              {paused && shown === "ready" ? "Tap the orb or the mic to talk" : (HINT[shown] ?? "English, हिंदी, తెలుగు and more")}
            </p>
          )}
        </div>
      </div>

      {/* controls */}
      <div className="flex items-center justify-center gap-6 pb-6 pt-2">
        <button
          type="button"
          onClick={onToggleMic}
          aria-label={paused ? "Turn the mic on" : "Turn the mic off"}
          aria-pressed={!paused}
          className={`flex size-14 items-center justify-center rounded-full border transition-colors ${
            paused
              ? "border-[#0b0b0b] bg-[#0b0b0b] text-white"
              : "border-[#e6e6e6] bg-white text-[#0b0b0b] shadow-[0_6px_18px_-8px_rgba(0,0,0,0.25)] hover:bg-[#fafafa]"
          }`}
        >
          <Icon d={paused ? MIC_OFF : MIC} />
        </button>
        <button
          type="button"
          onClick={onEnd}
          aria-label="End voice conversation"
          className="flex size-14 items-center justify-center rounded-full bg-[#ef4444] text-white shadow-[0_8px_22px_-8px_rgba(239,68,68,0.7)] transition-transform hover:scale-105 active:scale-95"
        >
          <Icon d={CLOSE} />
        </button>
      </div>
    </div>
  );
}
