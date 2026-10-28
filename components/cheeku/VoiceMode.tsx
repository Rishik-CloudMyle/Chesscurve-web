"use client";

import { useState } from "react";
import type { CheekuMessage, CheekuStatus } from "@/lib/cheeku/useCheeku";
import SoftOrb from "./SoftOrb";

/* Cheeku's voice mode — the "call" screen that covers the chat card, laid out
   like the ElevenLabs website widget: a plain white panel with a collapse
   button in the corner, a soft matte orb in the middle with one small grey
   status line under it, and at the bottom an "Or send a message…" field next
   to a round black button that ends the call.

   The orb drifts faster and swells a little with Cheeku's voice while it
   speaks, and with the visitor's while listening; it greys out when the mic is
   off. Tapping it interrupts Cheeku / sends now / resumes. A typed message
   during the call is answered out loud, like a spoken one. */

const STATUS: Record<CheekuStatus, string> = {
  idle: "Connecting…",
  connecting: "Connecting…",
  ready: "Your turn — just start talking",
  listening: "Listening…",
  transcribing: "Got it…",
  thinking: "Thinking…",
  speaking: "Speaking…",
};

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
const COLLAPSE = "M4 14h6v6M20 10h-6V4M14 10l7-7M3 21l7-7";
const SEND = "M5 12h14M13 6l6 6-6 6";
// phone handset turned down — "hang up"
const HANG_UP =
  "M10.68 13.31a16 16 0 0 0 3.41 2.6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7 2 2 0 0 1 1.72 2v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.42 19.42 0 0 1-3.33-2.67m-2.67-3.34a19.79 19.79 0 0 1-3.07-8.63A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91M23 1 1 23";

export default function VoiceMode({
  status,
  paused,
  micLevel,
  outLevel,
  messages,
  error,
  onTapOrb,
  onToggleMic,
  onSendText,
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
  onSendText: (text: string) => void;
  onEnd: () => void;
}) {
  const [draft, setDraft] = useState("");
  const shown: CheekuStatus = paused && status !== "speaking" && status !== "thinking" ? "ready" : status;
  const micOff = paused && shown === "ready";
  const level = shown === "speaking" ? outLevel : shown === "listening" ? micLevel : 0;
  const speed = micOff ? 0.4 : shown === "speaking" ? 2 : shown === "thinking" || shown === "transcribing" ? 2.4 : 1;

  // caption: what Cheeku is saying while it speaks; otherwise the visitor's last words
  const last = [...messages].reverse().find((m) => m.role !== "note");
  const caption =
    shown === "speaking" || shown === "thinking"
      ? [...messages].reverse().find((m) => m.role === "assistant")?.text
      : last?.role === "user" && !last.pending
        ? last.text
        : undefined;

  const submit = () => {
    const t = draft.trim();
    if (!t) return;
    onSendText(t);
    setDraft("");
  };

  return (
    <div
      role="region"
      aria-label="Voice conversation with Cheeku"
      className="anim-cheeku-in absolute inset-0 z-20 flex flex-col bg-white"
    >
      {/* corner controls: mic on/off · collapse back to the chat */}
      <div className="flex items-center justify-between px-3 pt-3">
        <button
          type="button"
          onClick={onToggleMic}
          aria-label={paused ? "Turn the mic on" : "Turn the mic off"}
          aria-pressed={!paused}
          className={`flex size-9 items-center justify-center rounded-full transition-colors ${
            paused ? "bg-[#0b0b0b]/[0.07] text-[#0b0b0b]" : "text-[#737373] hover:bg-black/5 hover:text-[#0b0b0b]"
          }`}
        >
          <Icon d={paused ? MIC_OFF : MIC} className="size-[18px]" />
        </button>
        <button
          type="button"
          onClick={onEnd}
          aria-label="Back to chat"
          className="flex size-9 items-center justify-center rounded-full text-[#737373] transition-colors hover:bg-black/5 hover:text-[#0b0b0b]"
        >
          <Icon d={COLLAPSE} className="size-[18px]" />
        </button>
      </div>

      {/* orb + status */}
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
          className="relative size-[168px] rounded-full outline-none focus-visible:ring-4 focus-visible:ring-[#ff6800]/30 sm:size-[184px]"
        >
          <SoftOrb speed={speed} level={level} dimmed={micOff} className="size-full" />
          {micOff && (
            <span aria-hidden className="absolute inset-0 flex items-center justify-center text-[#525252]">
              <Icon d={MIC_OFF} className="size-8" />
            </span>
          )}
        </button>

        <div className="flex min-h-[64px] w-full max-w-[290px] flex-col items-center gap-1.5 text-center" aria-live="polite">
          <p className="text-[13px] text-[#8a8a8a]">{micOff ? "Mic is off — tap the orb to talk" : STATUS[shown]}</p>
          {error ? (
            <p className="rounded-[10px] bg-[#fff8ec] px-3 py-1.5 text-[12px] leading-[17px] text-[#7c3a00]">{error}</p>
          ) : caption ? (
            <p className="line-clamp-2 text-[12.5px] leading-[18px] text-[#525252]">{caption}</p>
          ) : null}
        </div>
      </div>

      {/* "Or send a message…" + hang up */}
      <form
        className="flex items-center gap-2 px-3 pb-3"
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
      >
        <div className="flex h-12 min-w-0 flex-1 items-center rounded-full border border-[#e5e5e5] bg-white pl-4 pr-1.5 shadow-[0_1px_2px_rgba(0,0,0,0.04)] focus-within:border-[#d4d4d4]">
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Or send a message…"
            aria-label="Type a message to Cheeku"
            className="min-w-0 flex-1 bg-transparent text-[14px] text-[#0b0b0b] outline-none placeholder:text-[#a3a3a3]"
          />
          <button
            type="submit"
            disabled={!draft.trim()}
            aria-label="Send message"
            className="flex size-9 shrink-0 items-center justify-center rounded-full text-[#0b0b0b] transition-colors hover:bg-black/5 disabled:text-[#c4c4c4] disabled:hover:bg-transparent"
          >
            <Icon d={SEND} className="size-[18px]" />
          </button>
        </div>
        <button
          type="button"
          onClick={onEnd}
          aria-label="End voice conversation"
          className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#0b0b0b] text-white shadow-[0_6px_16px_-6px_rgba(0,0,0,0.5)] transition-transform hover:scale-105 active:scale-95"
        >
          <Icon d={HANG_UP} className="size-5" />
        </button>
      </form>
    </div>
  );
}
