import Reveal from "@/lib/Reveal";
import LeadCTA from "../LeadCTA";
import SectionEyebrow from "../SectionEyebrow";
import SerifAccent from "../SerifAccent";
import { Container } from "../ui";
import PageGrid from "../PageGrid";
import { BTN_ORANGE, DARK_BOARD, SHEEN_ORANGE } from "./shared";

/* Small hand-drawn curl arrow used for the desktop annotations. `flip`/`rot`
   orient it toward the board. */
function Curl({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 40" fill="none" className={className} aria-hidden>
      <path
        d="M6 4c2 14 10 24 26 27"
        stroke="#ffffff"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path d="M26 24l6 7 8-3" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const NOTES = [
  "Tactical Puzzles",
  "Focus on Real Game Situations",
  "Difficulty Progression System",
  "Puzzle Streaks & Achievements",
];

export default function PuzzleZone() {
  return (
    <section className="relative bg-[#fcfcfc]">
      <PageGrid chessboard={false} bottomRule mobileGutter />
      <Container className="relative" mobileGutter>
        <div className="p-2 lg:p-4">
        <div
          className="relative overflow-hidden bg-[#0b0b0b]"
          style={{ backgroundImage: DARK_BOARD, backgroundSize: "cover, cover, 160px 160px", backgroundPosition: "center top" }}
        >
          <div className="relative px-4 pb-14 pt-14 sm:px-8 lg:px-12 lg:pb-16 lg:pt-16">
            <Reveal className="mx-auto flex max-w-[720px] flex-col items-center gap-5 text-center">
              <SectionEyebrow tone="pink">Puzzle Zone</SectionEyebrow>
              <h2 className="text-[34px] font-medium leading-[40px] tracking-[-0.03em] text-white lg:text-[52px] lg:leading-[58px]">
                Train Your Brain Like a
                <SerifAccent block className="pb-[0.14em] -mb-[0.14em]">
                  Champion
                </SerifAccent>
              </h2>
              <p className="max-w-[520px] text-body-base text-white/70 lg:text-body-medium">
                Solve chess puzzles designed to improve tactics, calculation, and pattern recognition.
              </p>
            </Reveal>

            {/* screenshot + annotations */}
            <div className="relative mx-auto mt-10 max-w-[620px] lg:mt-12">
              {/* desktop annotations — parked in the dark margin on either side */}
              <span className="absolute left-[-190px] top-[8%] hidden w-[160px] flex-col items-start font-hand text-[18px] font-medium leading-tight text-white lg:flex">
                Tactical Puzzles
                <Curl className="mt-1 h-8 w-12" />
              </span>
              <span className="absolute left-[-190px] bottom-[10%] hidden w-[160px] flex-col items-start font-hand text-[18px] font-medium leading-tight text-white lg:flex">
                <Curl className="mb-1 h-8 w-12 -scale-y-100" />
                Focus on Real Game Situations
              </span>
              <span className="absolute right-[-190px] top-[34%] hidden w-[160px] flex-col items-end text-right font-hand text-[18px] font-medium leading-tight text-white lg:flex">
                <Curl className="mb-1 h-8 w-12 -scale-x-100" />
                Difficulty Progression System
              </span>
              <span className="absolute right-[-190px] bottom-[8%] hidden w-[160px] flex-col items-end text-right font-hand text-[18px] font-medium leading-tight text-white lg:flex">
                <Curl className="mb-1 h-8 w-12 -scale-100" />
                Puzzle Streaks & Achievements
              </span>

              <img
                src="/assets/gamezone/dark-screenshot.png"
                alt="ChessCurve Practice Mode: a puzzle position with the revealed solution Qxf7+, a double attack rated Medium"
                width={1500}
                height={1080}
                className="mx-auto block h-auto w-full rounded-[12px] shadow-[0px_30px_60px_rgba(0,0,0,0.4)]"
              />
            </div>

            {/* mobile annotation list */}
            <div className="mt-8 flex flex-col items-center gap-3 lg:hidden">
              <Curl className="h-8 w-12" />
              {NOTES.map((n) => (
                <p key={n} className="text-center font-hand text-[17px] font-medium text-white">
                  {n}
                </p>
              ))}
            </div>

            <div className="mt-10 flex justify-center lg:mt-12">
              <LeadCTA plan="gamezone-puzzle" className={BTN_ORANGE} style={{ backgroundImage: SHEEN_ORANGE }}>
                Let&apos;s Solve This Puzzle
              </LeadCTA>
            </div>
          </div>
        </div>
        </div>
      </Container>
    </section>
  );
}
