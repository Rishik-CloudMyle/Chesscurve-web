import Reveal from "@/lib/Reveal";
import SectionHeading from "../SectionHeading";
import SerifAccent from "../SerifAccent";
import { DARK_BOARD, PanelSection } from "./shared";

/* Figma "AI-Powered Learning": #0b0b0b panel, chessboard fading behind the
   heading, then the analysed board (design art) beside the hand-written
   stats (design art) and the #272727 checklist card; the hand-written line
   closes the panel. Mobile stacks board → notes → checklist. */

const POINTS = [
  "Move Accuracy Analysis",
  "Mistake & Blunder Detection",
  "Best-Move Insights",
  "Pattern Recognition",
  "Performance Score",
  "Growth Reports",
];

export default function AIInsights() {
  return (
    <PanelSection className="bg-[#0b0b0b]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px]"
        style={{ backgroundImage: DARK_BOARD, backgroundSize: "auto, 160px 160px", backgroundPosition: "left top" }}
      />

      <div className="relative px-2 pb-10 pt-12 lg:px-16 lg:pb-[74px] lg:pt-20">
        <Reveal>
          <SectionHeading
            tone="pink"
            eyebrow="AI-Powered Learning"
            titleClassName="text-[30px] leading-[36px] tracking-[-0.03em] lg:text-heading-large lg:leading-[54px]"
            onDark
            title={
              <>
                AI That Helps Students Understand <SerifAccent block={false} className="pb-[0.14em] -mb-[0.14em]">Their Game.</SerifAccent>
              </>
            }
            description="ChessCurve uses AI-powered analysis to turn gameplay and learning activity into meaningful insights."
          />
        </Reveal>

        <div className="mt-8 flex flex-col items-center gap-6 lg:mt-[60px] lg:flex-row lg:items-stretch lg:gap-10">
          <Reveal className="w-full max-w-[524px] lg:w-[524px] lg:shrink-0">
            <img decoding="async" src="/assets/technology/ai-board.webp" alt="A game position analysed by ChessCurve AI" width={524} height={524} className="hidden h-auto w-full lg:block" />
            <img decoding="async" src="/assets/technology/m-ai-board.webp" alt="A game position analysed by ChessCurve AI" width={326} height={326} className="h-auto w-full lg:hidden" />
          </Reveal>

          <div className="flex w-full min-w-0 flex-1 flex-col items-center gap-6 lg:justify-between lg:gap-0">
            <img decoding="async"
              src="/assets/technology/ai-notes.png"
              alt="88% move accuracy · 1,882 performance score · F6 knight pattern"
              className="hidden w-full max-w-[560px] lg:-ml-5 lg:block lg:self-start"
            />
            <img decoding="async"
              src="/assets/technology/m-ai-notes.png"
              alt="88% move accuracy · 1,882 performance score · F6 knight pattern"
              className="w-[270px] lg:hidden"
            />

            <ul className="flex w-full flex-col gap-5 rounded-[16px] border border-[#3a3a3a] bg-[#272727] p-6 text-[17px] leading-6 text-white lg:gap-6 lg:text-[18px]">
              {POINTS.map((p) => (
                <li key={p} className="flex items-center gap-3">
                  <img decoding="async" src="/assets/pricing/check-pink.svg" alt="" className="size-6 shrink-0" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-10 text-center font-hand text-[15px] leading-6 text-white lg:mt-16 lg:text-[24px] lg:leading-8">
          Every Game Becomes an Opportunity to Learn.
        </p>
      </div>
    </PanelSection>
  );
}
