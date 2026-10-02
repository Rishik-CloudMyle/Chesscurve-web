import Reveal from "@/lib/Reveal";
import LeadCTA from "../LeadCTA";
import SectionEyebrow from "../SectionEyebrow";
import SerifAccent from "../SerifAccent";
import { Container } from "../ui";
import PageGrid from "../PageGrid";
import { BTN_ORANGE, SHEEN_ORANGE } from "./shared";

/* Figma "Puzzle Zone" (desktop 6252:8134, mobile 6255:19914): black panel with
   the dark 80px board (#161616 / #222222) fading to solid #0b0b0b from the
   bottom, heading box, the practice-mode screenshot with its four handwritten
   notes and arrows, and the CTA.

   Desktop: the screenshot + notes are the design's own artwork, cropped
   panel-wide from the frame with the dark ground keyed out, so every note,
   arrow and angle sits exactly where Figma puts it. Mobile: the screenshot,
   one arrow and the four notes stacked. */

const DARK_SQUARES =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Crect width='160' height='160' fill='%23161616'/%3E%3Crect x='80' width='80' height='80' fill='%23222222'/%3E%3Crect y='80' width='80' height='80' fill='%23222222'/%3E%3C/svg%3E\")";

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
          <div className="relative flex flex-col items-center gap-10 overflow-hidden bg-[#0b0b0b] pb-14 pt-12 lg:gap-14 lg:pt-20">
            {/* board, then the fade to solid black (Figma: 65% solid from the bottom) */}
            <div aria-hidden className="pointer-events-none absolute inset-x-0 top-px h-[798px] lg:top-0 lg:h-full" style={{ backgroundImage: DARK_SQUARES, backgroundSize: "160px 160px", backgroundPosition: "left top" }} />
            <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[858px] bg-[linear-gradient(0deg,#0b0b0b_65.029%,rgba(10,10,10,0)_100%)] lg:h-[1082px]" />

            <Reveal className="relative flex w-full max-w-[768px] flex-col items-center gap-5 px-4 text-center">
              <SectionEyebrow tone="pink" className="!px-[11px] !py-[5px] max-lg:!py-1">Puzzle Zone</SectionEyebrow>
              <div className="flex w-full max-w-[624px] flex-col items-center gap-2 lg:gap-4">
                <h2 className="w-full text-[32px] font-medium leading-[38px] tracking-[-0.03em] text-white lg:text-[48px] lg:leading-[54px]">
                  Train Your Brain Like a
                  {/* the mobile frame sets the accent in white; desktop in the orange gradient */}
                  <SerifAccent className="pb-[0.14em] -mb-[0.14em] max-lg:bg-none max-lg:text-white">Champion</SerifAccent>
                </h2>
                <p className="w-full max-w-[500px] text-[16px] leading-6 tracking-[-0.01em] text-white/70 lg:text-[18px] lg:leading-7">
                  Solve chess puzzles designed to improve tactics, calculation, and pattern recognition.
                </p>
              </div>
            </Reveal>

            {/* desktop: screenshot + notes, panel-wide artwork */}
            <img decoding="async"
              src="/assets/gamezone/puzzle-flex.webp"
              alt="ChessCurve Practice Mode: a puzzle position with the revealed solution Qxf7+, a double attack rated Medium. Notes: Tactical Puzzles, Focus on Real Game Situations, Difficulty Progression System, Puzzle Streaks and Achievements."
              width={1248}
              height={529}
              className="relative hidden h-auto w-full lg:block"
            />

            {/* mobile: screenshot, arrow, stacked notes */}
            <div className="relative flex w-full flex-col items-center gap-6 lg:hidden">
              <img decoding="async"
                src="/assets/gamezone/puzzle-shot-m.webp"
                alt="ChessCurve Practice Mode: a puzzle position with the revealed solution Qxf7+"
                width={326}
                height={236}
                className="block h-auto w-full max-w-[326px] px-0"
              />
              <div className="flex flex-col items-center gap-4">
                <span className="flex size-11 items-center justify-center">
                  <img decoding="async" src="/assets/gamezone/curl-arrow-m.svg" alt="" aria-hidden className="h-[14.9px] w-[47.4px] max-w-none -rotate-[135deg] -scale-y-100" />
                </span>
                {NOTES.map((n) => (
                  <p key={n} className="whitespace-nowrap text-center font-hand text-[16px] font-medium leading-[1.2] tracking-normal text-white">
                    {n}
                  </p>
                ))}
              </div>
            </div>

            <LeadCTA plan="gamezone-puzzle" className={`${BTN_ORANGE} relative`} style={{ backgroundImage: SHEEN_ORANGE }}>
              Let’s Solve This Puzzle
            </LeadCTA>
          </div>
        </div>
      </Container>
    </section>
  );
}
