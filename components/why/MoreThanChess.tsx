import Reveal from "@/lib/Reveal";
import LeadCTA from "../LeadCTA";
import PageGrid from "../PageGrid";
import { Container } from "../ui";
import { BTN_ORANGE, Heading, SHEEN_ORANGE } from "./shared";

/* Figma "Play vs AI" / Why ChessCurve? (desktop 6311:2857, mobile 6311:18171):
   heading + CTA (no panel fill — the frame shows the page ground), the board card beside six white benefit cards and
   the pink handwritten sign-off. Phones: board, then the cards. */

const ITEMS = [
  { icon: "more-bulb", box: { top: "0%", left: "0%", width: "100.00%", height: "100.00%" }, label: "A better way to learn" },
  { icon: "more-bars", box: { top: "8.93%", left: "3.56%", width: "92.85%", height: "82.14%" }, label: "A way to see their progress" },
  { icon: "more-target", box: { top: "3.95%", left: "2.63%", width: "93.41%", height: "93.42%" }, label: "The right guidance" },
  { icon: "more-brain", box: { top: "0%", left: "0%", width: "100.00%", height: "100.00%" }, label: "Technology that supports their growth" },
  { icon: "more-trophy", box: { top: "6.5%", left: "7%", width: "85.00%", height: "85.00%" }, label: "Opportunities to compete" },
  { icon: "more-medal", box: { top: "0%", left: "0%", width: "100.00%", height: "100.00%" }, label: "Milestones worth celebrating" },
];

export default function MoreThanChess() {
  return (
    <section className="relative bg-[#fcfcfc]">
      <PageGrid chessboard={false} bottomRule mobileGutter />
      <Container className="relative" mobileGutter>
        <div className="p-2 lg:p-4">
          <div className="flex flex-col items-center gap-10 px-2 pb-3 pt-12 lg:gap-14 lg:px-4 lg:pb-10 lg:pt-20">
            <Reveal className="flex w-full flex-col items-center gap-5">
              <Heading eyebrow="Why ChessCurve?" tone="blue" title="Every Child Deserves More than Chess." text="Everything Your Child Needs to Learn, Grow, Compete, and Succeed." />
              <div className="pt-3">
                <LeadCTA plan="why-more" className={BTN_ORANGE} style={{ backgroundImage: SHEEN_ORANGE }}>
                  Start Your 2 Free Sessions
                </LeadCTA>
              </div>
            </Reveal>

            <Reveal className="flex w-full flex-col items-center gap-5 lg:flex-row lg:gap-10 lg:px-3 lg:pb-3 lg:pt-6">
              {/* board — desktop: the white 600px card; phones: the bare board */}
              <img decoding="async"
                src="/assets/why/more-board.webp"
                alt="A chessboard position from a ChessCurve lesson"
                width={600}
                height={600}
                className="hidden h-[600px] w-[600px] max-w-[52%] shrink-0 object-contain lg:block"
              />
              <div className="relative aspect-square w-full max-w-[470px] overflow-hidden rounded-[12px] shadow-[0px_10px_7.5px_rgba(0,0,0,0.1),0px_4px_3px_rgba(0,0,0,0.1)] lg:hidden">
                <img decoding="async"
                  src="/assets/why/board.webp"
                  alt="A chessboard position from a ChessCurve lesson"
                  className="absolute left-0 top-0 h-full w-[102.29%] max-w-none"
                />
              </div>

              <div className="flex w-full min-w-0 flex-col gap-3 lg:flex-1 lg:gap-5">
                {ITEMS.map((it) => (
                  <div
                    key={it.label}
                    className="flex items-center gap-3 overflow-hidden rounded-[16px] bg-white p-4 shadow-[0px_2px_13px_-2px_rgba(0,0,0,0.15)] lg:gap-5"
                  >
                    <span className="relative size-[30px] shrink-0 lg:size-[38px]">
                      <img decoding="async" src={`/assets/why/${it.icon}.svg`} alt="" aria-hidden className="absolute max-w-none" style={it.box} />
                    </span>
                    <p className="min-w-0 flex-1 text-[16px] font-medium leading-6 tracking-[-0.03em] text-[#0b0b0b] lg:text-[20px] lg:leading-[22px]">
                      {it.label}
                    </p>
                  </div>
                ))}
                <p className="pb-4 text-center font-hand text-[14px] font-medium leading-[1.2] text-[#fc38a4] lg:pb-0 lg:text-left lg:text-[24px]">
                  Learn with Purpose. Graduate with Pride.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
