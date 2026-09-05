import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";
import SectionEyebrow from "../SectionEyebrow";

/* Figma "About us" / "Solution Section" (node 5190:3366): grey panel —
   eyebrow + headline, then a two-panel problem/solution card (cream
   quote-card inset on the left, solid orange "created to change that" on
   the right), with a grained purple star bleeding off the bottom-right
   corner. All icons/illustrations below are the real Figma exports. */

const SHEEN_ORANGE =
  "linear-gradient(180deg,rgba(255,255,255,0.2) 0%,rgba(255,255,255,0) 100%),linear-gradient(90deg,#ff6800,#ff6800)";

// same grain technique as the Programs/Our-Story blobs
const GRAIN =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='120' height='120' filter='url(%23n)' opacity='0.6'/%3E%3C/svg%3E";

const PROBLEMS = ["Random lessons", "Unstructured coaching", "Limited progress tracking", "No clear destination & platform"];
const SOLUTIONS = [
  "Learning is structured",
  "Progress is measurable.",
  "Coaching is personalized.",
  "Technology supports every step.",
  "Every student has a clear path forward.",
];

export default function WhyExists() {
  return (
    <section className="relative bg-[#fcfcfc]">
      <PageGrid chessboard={false} bottomRule />

      <div className="relative mx-auto w-full max-w-[1328px] lg:w-[87.8%] px-6">
        <div className="p-4">
          <Reveal className="relative flex flex-col items-center gap-14 overflow-hidden bg-[#f5f5f5] px-6 py-16 sm:px-10 sm:py-20 lg:px-16">
            {/* purple star bleeding off the bottom-right corner */}
            <div
              aria-hidden
              className="pointer-events-none absolute bottom-[-35px] right-[-15px] size-[150px] sm:bottom-[-55px] sm:right-[-25px] sm:size-[220px] lg:bottom-[-70px] lg:right-[-30px] lg:size-[300px]"
            >
              <img src="/assets/programs/blob-purple-2.svg" alt="" className="size-full rotate-[-135deg]" />
              <div
                className="absolute inset-0 rotate-[-135deg] mix-blend-overlay opacity-60"
                style={{
                  backgroundImage: `url("${GRAIN}")`,
                  backgroundSize: "120px 120px",
                  WebkitMaskImage: 'url("/assets/programs/mask-purple-2.svg")',
                  maskImage: 'url("/assets/programs/mask-purple-2.svg")',
                  WebkitMaskSize: "100% 100%",
                  maskSize: "100% 100%",
                  WebkitMaskRepeat: "no-repeat",
                  maskRepeat: "no-repeat",
                }}
              />
            </div>

            <div className="relative z-10 flex max-w-[680px] flex-col items-center gap-4 text-center">
              <SectionEyebrow tone="purple">Why ChessCurve Exists</SectionEyebrow>
              <h2 className="text-[28px] font-medium leading-[1.2] text-[#0b0b0b] sm:text-[38px] lg:text-[48px] lg:leading-[54px] lg:tracking-[-1.44px]">
                Every child deserves a better way to
                <br />
                <span
                  className="bg-[linear-gradient(134deg,#ff8633_0%,#ff6800_100%)] bg-clip-text italic text-transparent"
                  style={{ fontFamily: "var(--font-dm-serif), Georgia, serif" }}
                >
                  learn chess.
                </span>
              </h2>
            </div>

            <div className="relative z-10 mx-auto grid w-full max-w-[986px] gap-8 overflow-hidden rounded-[24px] border border-[#e6e6e6] bg-white p-3 lg:grid-cols-2">
              {/* problem panel */}
              <div className="flex flex-col gap-6 rounded-[24px] p-6 sm:p-8">
                <div className="flex flex-col gap-2 pt-2">
                  <p className="text-[16px] leading-6 text-[#535353]">With other platform</p>
                  <p className="text-[20px] font-medium leading-7 tracking-[-0.2px] text-[#0b0b0b]">The problem you are facing</p>
                </div>
                <div className="h-px w-full bg-[#eee]" />
                <ul className="flex flex-col gap-4">
                  {PROBLEMS.map((p) => (
                    <li key={p} className="flex items-center gap-2 text-[14px] text-[#0b0b0b]">
                      <img src="/assets/about/icon-x-badge.svg" alt="" className="size-6 shrink-0" />
                      {p}
                    </li>
                  ))}
                </ul>

                <div className="mt-2 flex items-stretch gap-3 overflow-hidden rounded-[24px] border-2 border-white bg-[#ffefd3] py-6 pl-6 pr-4 sm:pr-0">
                  <div className="flex flex-1 flex-col justify-center gap-3">
                    <p className="text-[12px] font-semibold uppercase tracking-[0.48px] text-[#fb9d05]">Parents questions</p>
                    <p className="font-hand text-[18px] leading-6 text-[#0b0b0b]">
                      &ldquo;Is my child really progressing?&rdquo;
                    </p>
                  </div>
                  <img
                    src="/assets/about/icon-parent-worried.svg"
                    alt=""
                    aria-hidden
                    className="w-[76px] shrink-0 scale-x-[-1] object-contain sm:w-[110px] lg:w-[140px]"
                  />
                </div>
              </div>

              {/* solution panel */}
              <div
                className="relative flex flex-col gap-6 overflow-hidden rounded-[24px] p-6 text-white shadow-[0px_92px_55px_-40px_rgba(0,0,0,0.01),0px_41px_41px_-24px_rgba(0,0,0,0.02),0px_10px_22px_-8px_rgba(0,0,0,0.02)] sm:p-8"
                style={{ backgroundImage: SHEEN_ORANGE, border: "1px solid rgba(255,255,255,0.12)" }}
              >
                <div className="flex size-16 items-center justify-center rounded-[20px] bg-white shadow-[0px_19px_5.5px_rgba(0,0,0,0.03),0px_9px_4.5px_rgba(0,0,0,0.04),0px_2px_2.5px_rgba(0,0,0,0.05)]">
                  <div className="relative h-10 w-6">
                    <img src="/assets/about/icon-logo-pawn.svg" alt="" className="absolute inset-0 size-full" />
                    <img src="/assets/about/icon-logo-cap.svg" alt="" className="absolute left-[8.3%] top-0 w-[73%]" />
                  </div>
                </div>
                <div className="flex flex-col gap-2 pt-2">
                  <p className="text-[16px] leading-6 text-white/90">With ChessCurve</p>
                  <p className="text-[20px] font-semibold leading-7 tracking-[-0.2px]">Created to change that.</p>
                </div>
                <div className="h-px w-full bg-white/25" />
                <ul className="flex flex-col gap-4">
                  {SOLUTIONS.map((s) => (
                    <li key={s} className="flex items-center gap-2 text-[16px] leading-6">
                      <img src="/assets/about/icon-check-white.svg" alt="" className="size-6 shrink-0" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
