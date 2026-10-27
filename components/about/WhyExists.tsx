import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";
import SectionHeading from "../SectionHeading";
import SerifAccent from "../SerifAccent";
import { Container } from "../ui";

/* Figma "About us" / "Programs Sections" (node 5671:117263) — despite the
   layer name this is "Why ChessCurve Exists": a #f5f5f5 panel with the heading
   box, then one white 986px card split into a problem column and a solid
   orange solution column.

   The previous version carried a grained purple star bleeding off the panel's
   bottom-right corner; the redesigned section has no blob at all. */

const SHEEN_ORANGE =
  "linear-gradient(180deg,rgba(255,255,255,0.2) 0%,rgba(255,255,255,0) 100%),linear-gradient(90deg,#ff6800,#ff6800)";

const PROBLEMS = [
  "Random lessons",
  "Unstructured coaching",
  "Limited progress tracking",
  "No clear destination & platform",
];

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
      <PageGrid chessboard={false} bottomRule mobileGutter />

      <Container className="relative" mobileGutter>
        <div className="p-2 lg:p-4">
          <Reveal className="relative flex flex-col items-center gap-10 overflow-hidden bg-[#f5f5f5] px-2 py-12 lg:gap-14 lg:px-4 lg:py-20">
            {/* Figma breaks after "Deserves" and keeps the accent inline on the
               second line, so this one is block={false}. */}
            <SectionHeading
              tone="purple"
              eyebrow="Why ChessCurve Exists"
              title={
                <>
                  Every Child Deserves
                  <br />
                  A Better Way to <SerifAccent block={false}>Learn Chess.</SerifAccent>
                </>
              }
              description="ChessCurve blends expert coaching and tech for a clear, inspiring chess journey for kids."
            />

            <div className="mx-auto flex w-full max-w-[986px] flex-col items-stretch justify-center gap-6 rounded-[24px] border border-[#e6e6e6] bg-white p-3 lg:flex-row lg:items-start">
              {/* problem column — no background of its own */}
              <div className="flex min-w-0 flex-1 flex-col gap-6 rounded-[24px] p-4 sm:p-6 lg:p-8">
                <div className="flex flex-col gap-2 pt-2">
                  <p className="max-w-[536px] text-body-base text-[#535353]">With other platform</p>
                  <p className="text-body-large font-medium text-[#0b0b0b]">The problem you are facing</p>
                </div>
                <div className="h-px w-full bg-[#e6e6e6]" />
                <ul className="flex flex-col gap-4">
                  {PROBLEMS.map((p) => (
                    <li key={p} className="flex items-center gap-2 text-body-xsmall text-[#0b0b0b]">
                      <img decoding="async" src="/assets/about/icon-x-badge.svg" alt="" className="size-6 shrink-0" />
                      {p}
                    </li>
                  ))}
                </ul>

                {/* Figma washes 30% white over #ffefd3 rather than using a
                   lighter hex — the flat colour read noticeably deeper. */}
                <div
                  className="mt-2 flex items-stretch overflow-hidden rounded-[24px] border-2 border-white"
                  style={{
                    backgroundImage:
                      "linear-gradient(90deg,rgba(255,255,255,0.3) 0%,rgba(255,255,255,0.3) 100%),linear-gradient(90deg,#ffefd3,#ffefd3)",
                  }}
                >
                  <div className="flex min-w-0 flex-1 flex-col justify-center gap-3 py-5 pl-5 lg:py-6 lg:pl-6">
                    <p className="text-body-2xsmall-cap font-semibold uppercase text-[#fb9d05]">
                      Parents questions
                    </p>
                    {/* Shantell Sans *Medium* — the weight was defaulting to 400 */}
                    <p className="font-hand text-body-medium font-medium leading-6 text-[#0b0b0b]">
                      &ldquo;Is my child really progressing?&rdquo;
                    </p>
                  </div>
                  <img decoding="async"
                    src="/assets/about/icon-parent-worried.svg"
                    alt=""
                    aria-hidden
                    className="w-[105px] shrink-0 self-center object-contain scale-x-[-1] lg:w-[174px]"
                  />
                </div>
              </div>

              {/* solution column — stretches to match the problem column */}
              <div
                className="relative flex min-w-0 flex-1 flex-col gap-6 self-stretch overflow-hidden rounded-[24px] p-4 text-white shadow-[0px_92px_55px_-40px_rgba(0,0,0,0.01),0px_41px_41px_-24px_rgba(0,0,0,0.02),0px_10px_22px_-8px_rgba(0,0,0,0.02)] sm:p-6 lg:p-8"
                style={{ backgroundImage: SHEEN_ORANGE, border: "1px solid rgba(255,255,255,0.12)" }}
              >
                <div className="flex size-16 shrink-0 items-center justify-center rounded-[20px] bg-white shadow-[0px_19px_5.5px_rgba(0,0,0,0.03),0px_9px_4.5px_rgba(0,0,0,0.04),0px_2px_2.5px_rgba(0,0,0,0.05)]">
                  {/* Figma's 24 x 40 logomark: the pawn starts 16.38% down, it
                     does not fill the box. Stretching it to inset-0 made the
                     piece ~20% too tall. Insets go on wrappers because an <img>
                     with width:auto ignores the opposing offset. */}
                  <div className="relative h-10 w-6">
                    <div className="absolute inset-[16.38%_0_0.11%_0]">
                      <img decoding="async" src="/assets/about/icon-logo-pawn.svg" alt="" className="block h-full w-full" />
                    </div>
                    <div className="absolute inset-[0_18.91%_72.17%_8.32%]">
                      <img decoding="async" src="/assets/about/icon-logo-cap.svg" alt="" className="block h-full w-full" />
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-2 pt-2">
                  <p className="max-w-[536px] text-body-base text-white/90">With ChessCurve</p>
                  <p className="text-body-large font-semibold">Created to change that.</p>
                </div>
                <div className="h-px w-full bg-white/25" />
                <ul className="flex flex-col justify-end gap-4">
                  {SOLUTIONS.map((s) => (
                    <li key={s} className="flex items-center gap-2 text-body-base text-white/90">
                      <span className="relative size-6 shrink-0 overflow-hidden">
                        <img decoding="async"
                          src="/assets/about/icon-check-white.svg"
                          alt=""
                          className="absolute inset-[4.6%] block h-[90.8%] w-[90.8%]"
                        />
                      </span>
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
