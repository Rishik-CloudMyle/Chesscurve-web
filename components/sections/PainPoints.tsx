import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";
import SectionEyebrow from "../SectionEyebrow";

/* Figma "Struggle Section" (node 5538:8738) — a static grey panel: eyebrow +
   colour-highlighted headline + sub-line, then the orange "ChessCurve was
   built to change that." card with the mascot, flanked by two faint
   decorative chess pieces. No scroll choreography — plain fade-in like every
   other section. */

const SHEEN_ORANGE =
  "linear-gradient(180deg,rgba(255,255,255,0.2) 0%,rgba(255,255,255,0) 100%),linear-gradient(90deg,#ff6800,#ff6800)";

const CHECKER_OVERLAY =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Crect x='80' width='80' height='80' fill='white' fill-opacity='0.18'/%3E%3Crect y='80' width='80' height='80' fill='white' fill-opacity='0.18'/%3E%3C/svg%3E\")";

export default function PainPoints() {
  return (
    <section id="struggle" className="relative bg-[#fcfcfc]">
      <PageGrid chessboard={false} bottomRule />

      <div className="relative mx-auto w-full max-w-[1328px] px-6">
        <div className="p-4">
          <Reveal className="relative flex w-full flex-col items-center gap-10 overflow-hidden bg-[#f5f5f5] px-6 py-14 sm:gap-12 sm:px-10 sm:py-20 lg:px-16 lg:py-[120px]">
            <img
              src="/assets/pain-points/decor-left.svg"
              alt=""
              aria-hidden
              className="pointer-events-none absolute bottom-4 left-4 hidden w-[150px] sm:block sm:w-[180px] lg:w-[221px]"
            />
            <img
              src="/assets/pain-points/decor-right.svg"
              alt=""
              aria-hidden
              className="pointer-events-none absolute bottom-4 right-4 hidden w-[94px] -scale-x-100 sm:block sm:w-[112px] lg:w-[138px]"
            />

            <div className="relative z-10 flex max-w-[768px] flex-col items-center gap-4 px-2 text-center sm:gap-5 sm:px-10">
              <SectionEyebrow tone="pink">The common struggle</SectionEyebrow>
              <h2 className="text-[24px] font-medium leading-[1.3] tracking-[-0.6px] text-[#0b0b0b] sm:text-[32px] sm:leading-[1.25] lg:text-[40px] lg:leading-[44px] lg:tracking-[-1.2px]">
                In every chess journey, parents want <span className="text-[#de7501]">proof</span>, students want{" "}
                <span className="text-[#9c33ff]">progress</span>, and coaches want{" "}
                <span className="text-[#118a5b]">better results</span>.
              </h2>
              <p className="text-[15px] leading-6 tracking-[-0.15px] text-[#535353] sm:text-[18px] sm:leading-7 sm:tracking-[-0.18px]">
                Traditional coaching can&apos;t answer any of it.
              </p>
            </div>

            <div
              className="relative z-10 flex w-full max-w-[480px] items-center gap-4 overflow-hidden rounded-[24px] p-6 sm:gap-5 sm:p-8"
              style={{ backgroundImage: SHEEN_ORANGE }}
            >
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 mix-blend-overlay opacity-30"
                style={{ backgroundImage: CHECKER_OVERLAY, backgroundSize: "160px 160px" }}
              />
              <p className="relative max-w-[190px] text-[20px] font-medium leading-[1.2] tracking-[-0.6px] text-white sm:max-w-[240px] sm:text-[28px] sm:leading-9 sm:tracking-[-0.84px]">
                ChessCurve was built to change that.
              </p>
              <img
                src="/assets/bot/bot-mascot.png"
                alt=""
                aria-hidden
                className="relative ml-auto h-[92px] w-auto shrink-0 object-contain sm:h-[130px]"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
