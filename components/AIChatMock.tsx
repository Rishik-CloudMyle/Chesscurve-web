"use client";

import { useEffect, useState } from "react";

const PROMPTS = [
  "How is my child progressing this week?",
  "Show me today's puzzle set",
  "What's next in the curriculum?",
];

const TYPE_MS = 45;
const DELETE_MS = 22;
const HOLD_MS = 1400;

/** ChessCurve "C" pawn mark. */
function ChessCurveMark({ size = 12, fill = "white" }: { size?: number; fill?: string }) {
  return (
    <svg width={(size * 11) / 12} height={size} viewBox="0 0 11 12" fill="none" aria-hidden>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M6.84051 6.425C5.58609 6.425 4.33167 6.425 3.07724 6.425C2.67884 6.42769 2.64116 6.46807 2.7919 6.84762C3.26837 8.0509 4.16208 8.72657 5.44611 8.84501C6.55248 8.9473 7.53771 8.65927 8.34797 7.85708C8.69523 7.51252 8.70331 7.52598 9.05863 7.85439C9.48575 8.2492 9.91735 8.63773 10.3534 9.01998C10.5311 9.17342 10.5499 9.2811 10.375 9.46684C9.3009 10.6109 7.96572 11.1358 6.42057 11.2785C3.94672 11.5019 1.70707 10.4225 0.678769 8.34432C-0.31454 6.33886 -0.231093 4.31724 1.01795 2.45176C2.28044 0.562051 4.14862 -0.188987 6.38289 0.0398241C8.74099 0.282095 10.5311 2.0749 10.8837 4.45184C10.9591 4.96868 11.0103 5.48552 11.0049 6.01314C10.9995 6.31194 10.908 6.41692 10.6011 6.41423C9.34666 6.40077 8.09224 6.40884 6.84051 6.40884C6.84051 6.41423 6.84051 6.41961 6.84051 6.425ZM5.55648 4.40608C5.55648 4.40428 5.55648 4.40338 5.55648 4.40338C6.33354 4.40518 7.1106 4.40518 7.88766 4.40338C8.36951 4.40069 8.39912 4.35493 8.20261 3.91346C7.74229 2.87439 6.70861 2.24987 5.5161 2.29025C4.36397 2.33063 3.20915 3.12742 2.84574 4.11804C2.76498 4.34147 2.82421 4.40877 3.05033 4.40877C3.88481 4.40518 4.7202 4.40428 5.55648 4.40608Z"
        fill={fill}
      />
    </svg>
  );
}

/**
 * Live re-creation of the AI classroom chat mockup — not a static export —
 * with the input bar auto-typing through a rotating set of example
 * questions, and the real bot-mascot illustration floating in the corner.
 */
export default function AIChatMock() {
  const [promptIndex, setPromptIndex] = useState(0);
  const [text, setText] = useState("");
  const [phase, setPhase] = useState<"typing" | "holding" | "deleting">("typing");

  useEffect(() => {
    const current = PROMPTS[promptIndex];

    if (phase === "typing") {
      if (text.length < current.length) {
        const id = setTimeout(() => setText(current.slice(0, text.length + 1)), TYPE_MS);
        return () => clearTimeout(id);
      }
      const id = setTimeout(() => setPhase("holding"), HOLD_MS);
      return () => clearTimeout(id);
    }

    if (phase === "holding") {
      const id = setTimeout(() => setPhase("deleting"), 200);
      return () => clearTimeout(id);
    }

    if (phase === "deleting") {
      if (text.length > 0) {
        const id = setTimeout(() => setText(text.slice(0, -1)), DELETE_MS);
        return () => clearTimeout(id);
      }
      setPromptIndex((i) => (i + 1) % PROMPTS.length);
      setPhase("typing");
    }
  }, [text, phase, promptIndex]);

  return (
    <div className="relative flex flex-col overflow-hidden rounded-2xl border border-line bg-white">
      <img
        src="/assets/ecosystem/cards/blobs/language-blob.svg"
        alt=""
        className="pointer-events-none absolute -left-10 -top-10 z-0 h-40 w-40 transition-transform duration-500 group-hover:scale-110"
      />
      <div className="relative flex flex-1 flex-col gap-4 px-6 pb-16 pt-10 sm:px-8 sm:pt-14">
        <div className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#a547ff] shadow-md">
          <ChessCurveMark size={20} />
        </div>
        <div className="relative z-10 inline-flex w-fit items-center gap-2 rounded-2xl bg-[#fbf7ff] px-5 py-3.5">
          <span className="text-base text-navy sm:text-lg">Hello! 👋 How can I help you today?</span>
        </div>
      </div>

      {/* Real Figma export of node 5070:6720 (image 2426, flipped/rotated/cropped in the
          source design) — downloaded and background-stripped rather than re-guessed, since
          the raw layer data is a rotated+flipped+zoomed crop that can't be replicated by eye.
          It stands on the white input box below the purple bar (not on the purple bar itself),
          with a cast shadow grounding its tilted pose against that surface. */}
      <img
        src="/assets/ecosystem/cards/mascots/ai-card-bot-v3.webp"
        alt=""
        className="pointer-events-none absolute right-[2%] top-[21%] z-20 w-[38%] object-contain drop-shadow-[0_14px_10px_rgba(0,0,0,0.28)]"
      />

      <div className="flex items-center gap-2 bg-gradient-to-r from-[#b56dff] to-[#a547ff] px-6 py-2.5 sm:px-8">
        <ChessCurveMark size={15} />
        <span className="text-sm font-medium text-white">Powered by ChessCurve AI</span>
      </div>

      <div className="flex flex-col gap-4 border-2 border-t-0 border-[#a547ff] px-6 py-5 sm:px-8">
        <p className="min-h-[24px] text-base text-ink">
          {text}
          <span className="ml-0.5 inline-block h-[1.1em] w-[2px] translate-y-[2px] animate-pulse bg-ink align-middle" />
        </p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-paper-muted">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path
                  d="M21.44 11.05l-9.19 9.19a5.5 5.5 0 01-7.78-7.78l9.19-9.19a3.67 3.67 0 015.19 5.19l-9.2 9.19a1.83 1.83 0 01-2.59-2.59l8.49-8.48"
                  stroke="#4b4f63"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className="flex h-9 items-center gap-1.5 rounded-lg bg-paper-muted px-3 text-sm font-semibold text-navy">
              <ChessCurveMark size={13} fill="#a547ff" />
              ChessCurve(1.1)
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-paper-muted">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 15a3 3 0 003-3V6a3 3 0 00-6 0v6a3 3 0 003 3zm5-3a5 5 0 01-10 0M12 19v3"
                  stroke="#4b4f63"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#a547ff]">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                <path d="M3 11l18-8-8 18-2-8-8-2z" fill="white" />
              </svg>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
