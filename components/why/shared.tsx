import type { ReactNode } from "react";
import SectionEyebrow from "../SectionEyebrow";

/* Shared bits for the /why-chesscurve page (Figma "Why chessCurve", desktop
   6311:1319 / mobile 6311:16633). */

export const SHEEN_ORANGE =
  "linear-gradient(180deg,rgba(255,255,255,0.2) 0%,rgba(255,255,255,0) 100%),linear-gradient(90deg,#ff6800,#ff6800)";
export const SHEEN_WHITE =
  "linear-gradient(180deg,rgba(255,255,255,0.2) 0%,rgba(255,255,255,0) 100%),linear-gradient(90deg,#fff,#fff)";

/* Figma Button: px16 py8 + inner p4, 16/24 semibold — 48px tall (inside stroke). */
export const BTN_ORANGE =
  "inline-flex items-center justify-center rounded-[10px] border border-white/[0.12] px-5 py-[11px] text-center text-[16px] font-semibold leading-6 text-white shadow-[0px_1px_2px_0px_rgba(14,18,27,0.24),0px_0px_0px_1px_#f97316] transition-transform hover:scale-[1.02] active:scale-[0.99]";
export const BTN_WHITE =
  "inline-flex items-center justify-center rounded-[10px] border border-[#d3d3d3] px-5 py-[11px] text-center text-[16px] font-semibold leading-6 text-[#0b0b0b] shadow-[0px_1px_2px_0px_rgba(14,18,27,0.24)] transition-transform hover:scale-[1.02] active:scale-[0.99]";

type Tone = "pink" | "purple" | "orange" | "blue";

/** DM Serif accent — orange gradient on light grounds (the design's text fill). */
export function Accent({ children, block = false, className = "" }: { children: ReactNode; block?: boolean; className?: string }) {
  return (
    <span
      className={`${block ? "block" : "inline"} -mb-[0.14em] -mr-[0.2em] bg-[linear-gradient(100deg,#ff8633_0%,#ff6800_100%)] bg-clip-text pb-[0.14em] pr-[0.2em] font-serif font-normal italic tracking-[-0.03em] text-transparent [-webkit-box-decoration-break:clone] [box-decoration-break:clone] ${className}`}
    >
      {children}
    </span>
  );
}

/**
 * The Figma "Heading box": eyebrow, title (48/54 desktop, 32/38 phone), text
 * (18/28 desktop, 16/24 phone, max 500). Gaps 20 / 16 (phone 20 / 8).
 */
export function Heading({
  eyebrow,
  tone = "purple",
  title,
  text,
  onDark = false,
  className = "",
  titleClassName = "",
  textClassName = "",
}: {
  eyebrow: string;
  tone?: Tone;
  title: ReactNode;
  text?: ReactNode;
  onDark?: boolean;
  className?: string;
  titleClassName?: string;
  textClassName?: string;
}) {
  return (
    <div className={`flex w-full max-w-[768px] flex-col items-center gap-5 px-2 text-center lg:px-4 ${className}`}>
      <SectionEyebrow tone={tone} className="!px-[11px] !py-[5px] max-lg:!py-1">
        {eyebrow}
      </SectionEyebrow>
      <div className="flex w-full max-w-[624px] flex-col items-center gap-2 lg:gap-4">
        <h2
          className={`w-full text-[32px] font-medium leading-[38px] tracking-[-0.03em] lg:text-[48px] lg:leading-[54px] ${onDark ? "text-white" : "text-[#0b0b0b]"
            } ${titleClassName}`}
        >
          {title}
        </h2>
        {text && (
          <p
            className={`w-full max-w-[500px] text-[16px] leading-6 tracking-[-0.01em] lg:text-[18px] lg:leading-7 ${onDark ? "text-white/70" : "text-[#404040]"
              } ${textClassName}`}
          >
            {text}
          </p>
        )}
      </div>
    </div>
  );
}
