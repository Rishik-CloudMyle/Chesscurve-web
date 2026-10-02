import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";
import { Container } from "../ui";
import { Accent, Heading } from "./shared";
import { HAND_REGULAR } from "./fonts";

/* Figma "Measurable Progress" (desktop 6311:1600, mobile 6311:16914): grey
   panel, heading, then one white card — the pink panel with the student
   achievements dashboard (the design's own 544 × 432 render; phones show its
   left part, clipped by the card) and the visibility checklist. */

const ITEMS = [
  "Performance Reports",
  "Assessments & Results",
  "Attendance",
  "Homework & Practice",
  "Achievements",
  "Parent Dashboard",
];

export default function SeeTheJourney() {
  return (
    <section className="relative bg-[#fcfcfc]">
      <PageGrid chessboard={false} bottomRule mobileGutter />
      <Container className="relative" mobileGutter>
        <div className="p-2 lg:p-4">
          <div className="flex flex-col items-center gap-10 bg-[#f5f5f5] px-2 py-12 lg:gap-14 lg:px-4 lg:py-20">
            <Reveal className="flex w-full justify-center">
              <Heading
                eyebrow="Measurable Progress"
                title={
                  <>
                    Don&apos;t Just Attend Classes. <Accent>See the Journey.</Accent>
                  </>
                }
                text="Parents shouldn't have to guess whether their child is improving."
              />
            </Reveal>

            <Reveal className="flex w-full max-w-[1120px] flex-wrap items-start overflow-hidden rounded-[16px] border border-[#e6e6e6] bg-white">
              <div className="w-full shrink-0 p-2 lg:w-[560px]">
                <div className="relative h-[432px] w-full overflow-hidden rounded-[8px] bg-[#fee5f5]">
                  <img decoding="async"
                    src="/assets/why/journey-panel.webp"
                    alt="The ChessCurve student achievements dashboard: badges, certificates, milestones and performance stats"
                    width={544}
                    height={432}
                    className="absolute left-0 top-0 h-[432px] w-[544px] max-w-none"
                  />
                </div>
              </div>

              <div className="flex min-w-0 flex-1 flex-col items-center justify-center gap-3 p-5 lg:items-start lg:justify-start lg:gap-6 lg:p-10">
                <p className="w-full max-w-[400px] text-[20px] font-medium leading-7 tracking-[-0.03em] text-[#0b0b0b] lg:text-[24px]">
                  ChessCurve provides visibility into the learning journey through:
                </p>
                <ul className="flex w-full flex-col gap-2 pt-4">
                  {ITEMS.map((t) => (
                    <li key={t} className="flex items-center gap-3">
                      <img decoding="async" src="/assets/why/check-pink-sm.svg" alt="" aria-hidden className="size-6 shrink-0 p-[1.1px]" />
                      <span className="min-w-0 flex-1 text-[15px] leading-6 text-[#0b0b0b] lg:text-[16px]">{t}</span>
                    </li>
                  ))}
                </ul>
                <p className={`w-full max-w-[400px] text-[15px] leading-[18px] text-[#ec1380] lg:text-[16px] lg:leading-5 ${HAND_REGULAR}`}>
                  Parents can clearly understand their child&apos;s learning, participation, and progress.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
