import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";
import { Container } from "../ui";
import { Accent, Heading } from "./shared";

/* Figma "Human Coaching + Intelligent Technology" (desktop 6311:1427, mobile
   6311:16741): black panel on the dark board (fading to solid from the
   bottom), heading, the 470px board flanked by 2 + 3 feature cards (phones:
   board, then all five cards), and the pink handwritten line. */

export const DARK_SQUARES =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Crect width='160' height='160' fill='%23161616'/%3E%3Crect x='80' width='80' height='80' fill='%23222222'/%3E%3Crect y='80' width='80' height='80' fill='%23222222'/%3E%3C/svg%3E\")";

const LEFT = ["Advanced Digital Classroom", "AI-Powered Game & Performance Insights"];
const RIGHT = ["Cheeku AI Assistant", "Student, Parent & Coach Dashboards", "Integrated Practice & Learning Tools"];

function Card({ label }: { label: string }) {
  return (
    <div className="flex w-full items-center gap-2 rounded-[16px] border border-white/20 bg-[#272727] p-4 xl:w-[293px] xl:p-6">
      <img decoding="async" src="/assets/why/check-pink.svg" alt="" aria-hidden className="size-6 shrink-0 p-[1.1px] xl:size-7 xl:p-[1.3px]" />
      <p className="min-w-0 flex-1 text-[15px] font-medium leading-6 text-white xl:text-[18px] xl:leading-7 xl:tracking-[-0.01em]">{label}</p>
    </div>
  );
}

function Board({ className = "" }: { className?: string }) {
  return (
    <div className={`relative shrink-0 overflow-hidden ${className}`}>
      <img decoding="async"
        src="/assets/why/board.webp"
        alt="A chessboard position from a ChessCurve lesson"
        className="absolute left-0 top-0 h-full w-[102.29%] max-w-none"
      />
    </div>
  );
}

export default function RightBalance() {
  return (
    <section className="relative bg-[#fcfcfc]">
      <PageGrid chessboard={false} bottomRule mobileGutter />
      <Container className="relative" mobileGutter>
        <div className="p-2 lg:p-4">
          <div className="relative flex flex-col items-center gap-10 overflow-hidden bg-[#0b0b0b] py-12 lg:gap-14 lg:py-20">
            <div aria-hidden className="pointer-events-none absolute inset-x-0 top-px h-[1148px] xl:top-0 xl:h-full" style={{ backgroundImage: DARK_SQUARES, backgroundSize: "160px 160px", backgroundPosition: "left top" }} />
            <div aria-hidden className="pointer-events-none absolute inset-x-0 top-px h-[1148px] bg-[linear-gradient(0deg,#0b0b0b_65.029%,rgba(10,10,10,0)_100%)] xl:top-0 xl:h-[1003px]" />

            <Reveal className="relative flex w-full justify-center">
              <Heading
                eyebrow="Human Coaching + Intelligent Technology"
                tone="pink"
                onDark
                title={
                  <>
                    The Right Balance of <Accent>Human Expertise and AI.</Accent>
                  </>
                }
                text="Technology doesn't replace the coach—it helps the coach and student understand the learning journey better."
              />
            </Reveal>

            {/* desktop: cards · board · cards */}
            <Reveal className="relative hidden w-full max-w-[1120px] items-center justify-center gap-6 xl:flex">
              <div className="flex flex-col gap-4">
                {LEFT.map((l) => (
                  <Card key={l} label={l} />
                ))}
              </div>
              <Board className="size-[470px] rounded-[12.3px] drop-shadow-[0px_10px_7.5px_rgba(0,0,0,0.1)]" />
              <div className="flex flex-col gap-4">
                {RIGHT.map((l) => (
                  <Card key={l} label={l} />
                ))}
              </div>
            </Reveal>

            {/* phone / tablet: board, then the five cards */}
            <Reveal className="relative flex w-full flex-col items-center gap-6 xl:hidden">
              <div className="flex w-full justify-center px-4">
                <Board className="aspect-square w-full max-w-[470px]" />
              </div>
              <div className="flex w-full max-w-[560px] flex-col gap-4 px-4">
                {[...LEFT, ...RIGHT].map((l) => (
                  <Card key={l} label={l} />
                ))}
              </div>
            </Reveal>

            <p className="relative px-4 text-center font-hand text-[16px] font-medium leading-[1.2] text-[#fc38a4] lg:text-[24px]">
              Smarter learning, better visibility, and more informed coaching.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
