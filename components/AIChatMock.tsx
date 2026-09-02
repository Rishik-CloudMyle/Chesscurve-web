/** Sparkles mark — Figma "AI-Powered Learning" chat mock uses `Icon / Sparkles`
 *  for the greeting badge and the "Powered by" bar (nodes 5317:5632 / 5317:5639). */
function Sparkles({ size = 16, fill = "white" }: { size?: number; fill?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 2.5l1.9 5.7a4 4 0 0 0 2.4 2.4l5.7 1.9-5.7 1.9a4 4 0 0 0-2.4 2.4L12 22.5l-1.9-5.7a4 4 0 0 0-2.4-2.4L2 12.5l5.7-1.9a4 4 0 0 0 2.4-2.4z"
        fill={fill}
      />
      <path d="M19 3l.7 2 2 .7-2 .7L19 8l-.7-1.9-2-.7 2-.7z" fill={fill} />
    </svg>
  );
}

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

const PURPLE_GRADIENT =
  "linear-gradient(180deg,rgba(255,255,255,0.2) 0%,rgba(255,255,255,0) 100%),linear-gradient(90deg,#9c33ff,#9c33ff)";

/**
 * Re-creation of the Figma "AI-Powered Learning" card mock (node 5317:5622):
 * a floating white greeting card, the bot mascot leaning in from the right,
 * and a separate purple "chat composer" pill resting near the bottom — all
 * over a purple starburst, with a white fade grounding the composer.
 */
export default function AIChatMock() {
  return (
    <div className="relative h-[314px] overflow-hidden bg-white">
      {/* purple starburst behind the top-left corner */}
      <img
        src="/assets/ecosystem/cards/blobs/language-blob.svg"
        alt=""
        className="pointer-events-none absolute -left-14 -top-16 z-0 h-44 w-44 transition-transform duration-500 group-hover:scale-110"
      />

      {/* floating greeting card */}
      <div className="absolute left-1/2 top-8 z-10 w-[86%] max-w-[392px] -translate-x-1/2 overflow-hidden rounded-2xl border border-[#e5e5e5] bg-white shadow-[0_12px_29px_rgba(0,0,0,0.1),0_47px_52px_rgba(0,0,0,0.09),0_107px_70px_rgba(0,0,0,0.05)]">
        <div className="flex flex-col gap-4 p-5">
          <span
            className="flex size-10 items-center justify-center rounded-[10px] border border-white/[0.12] shadow-[0_1px_2px_rgba(14,18,27,0.24),0_0_0_1px_#9c33ff]"
            style={{ backgroundImage: PURPLE_GRADIENT }}
          >
            <Sparkles size={20} />
          </span>
          <span className="w-fit rounded-[10px] bg-[#f4e9ff] px-3 py-2 text-[13px] leading-5 text-[#00063d]">
            Hello! 👋 How can I help you today?
          </span>
        </div>
      </div>

      {/* bot mascot leaning in from the right */}
      <img
        src="/assets/ecosystem/cards/mascots/ai-card-bot-v3.webp"
        alt=""
        className="pointer-events-none absolute right-[1%] top-[8%] z-20 w-[37%] max-w-[220px] object-contain drop-shadow-[0_14px_10px_rgba(0,0,0,0.22)] transition-transform duration-500 group-hover:-translate-y-1"
      />

      {/* white fade grounding the composer */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[100px] bg-gradient-to-b from-transparent to-white" />

      {/* purple chat composer pill */}
      <div
        className="absolute bottom-4 left-1/2 z-30 w-[88%] max-w-[440px] -translate-x-1/2 rounded-[14px] p-[3px] shadow-[0_12px_7px_rgba(0,0,0,0.03),0_5px_5px_rgba(0,0,0,0.04),0_1px_3px_rgba(0,0,0,0.05)]"
        style={{ backgroundColor: "#bf7aff" }}
      >
        <div className="flex items-center gap-1.5 px-2.5 py-1.5">
          <Sparkles size={12} />
          <span className="text-[12px] font-medium text-white">Powered by Chess Curve AI</span>
        </div>

        <div className="flex flex-col gap-5 rounded-[12px] border border-[#e5e5e5] bg-white p-2.5">
          <p className="text-[12px] leading-5 text-[#80839e]">Type your message...</p>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="flex size-[26px] items-center justify-center rounded-md border border-[#e5e5e5] bg-white shadow-[0_1px_1px_rgba(0,0,0,0.05)]">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M21.44 11.05l-9.19 9.19a5.5 5.5 0 01-7.78-7.78l9.19-9.19a3.67 3.67 0 015.19 5.19l-9.2 9.19a1.83 1.83 0 01-2.59-2.59l8.49-8.48"
                    stroke="#80839e"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="flex h-[26px] items-center gap-1.5 rounded-md border border-[#e5e5e5] bg-white px-2.5 text-[11px] font-semibold text-[#00063d] shadow-[0_1px_1px_rgba(0,0,0,0.05)]">
                <ChessCurveMark size={12} fill="#9c33ff" />
                ChessCurve(1.1)
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none">
                  <path d="M6 9l6 6 6-6" stroke="#80839e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="flex size-[26px] items-center justify-center rounded-md bg-[#f5f5f5]">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 15a3 3 0 003-3V6a3 3 0 00-6 0v6a3 3 0 003 3zm5-3a5 5 0 01-10 0M12 19v3"
                    stroke="#80839e"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span
                className="flex size-[26px] items-center justify-center rounded-md border border-white/[0.12] shadow-[0_1px_2px_rgba(14,18,27,0.24),0_0_0_1px_#9c33ff]"
                style={{ backgroundImage: PURPLE_GRADIENT }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <path d="M3 11l18-8-8 18-2-8-8-2z" fill="white" />
                </svg>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
