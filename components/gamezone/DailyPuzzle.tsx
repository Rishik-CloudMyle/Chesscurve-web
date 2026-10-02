import Reveal from "@/lib/Reveal";
import LeadCTA from "../LeadCTA";
import PageGrid from "../PageGrid";
import SectionEyebrow from "../SectionEyebrow";
import SerifAccent from "../SerifAccent";
import { Container } from "../ui";
import { BTN_ORANGE, SHEEN_ORANGE } from "./shared";

/* Figma "Daily Puzzle Challenge" (desktop 6252:8211, mobile 6255:19991):
   heading box + CTA, then the coordinate board with the kid, the countdown
   card, the four habit chips, the star, the king and the queen.

   The stage is the design's own artwork (exported from the frame) so every
   chip, arrow and piece lands exactly where Figma puts it — desktop: 1280 × 709
   (45px above the board for the queen, 8 × 80px rows, the 24px letter row);
   mobile: the 374 × 923 strip with the card, kid and stacked chips. */

const BAND_H = 709;
const TOP_ROW = 45;

const CHIPS = [
  "Daily Practice Habit",
  "Improves Focus & Accuracy",
  "Maintains Learning Consistency",
  "Rewards for Streak Completion",
];

function Ranks({ side }: { side: "left" | "right" }) {
  const ranks = side === "left" ? [1, 2, 3, 4, 5, 6, 7, 8] : [8, 7, 6, 5, 4, 3, 2, 1];
  return (
    <div
      aria-hidden
      className={`absolute hidden flex-col text-[15px] font-medium text-[#d3d3d3] lg:flex ${side === "left" ? "-left-[18px]" : "-right-[18px]"
        }`}
      style={{ top: `${(TOP_ROW / BAND_H) * 100}%`, height: `${(640 / BAND_H) * 100}%` }}
    >
      {ranks.map((r) => (
        <span key={r} className="flex flex-1 items-center">
          {r}
        </span>
      ))}
    </div>
  );
}

export default function DailyPuzzle() {
  return (
    <section className="relative bg-[#fcfcfc]">
      <PageGrid chessboard={false} mobileGutter />
      <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-px bg-[#e6e6e6]" />

      <Container className="relative z-10" mobileGutter>
        <Reveal className="flex flex-col items-center gap-5 px-2 pt-12 text-center lg:px-4 lg:pt-20">
          <SectionEyebrow tone="pink" className="!px-[11px] !py-[5px] max-lg:!py-1">Daily Puzzle Challenge</SectionEyebrow>
          <div className="flex w-full max-w-[624px] flex-col items-center gap-2 lg:gap-4">
            <h2 className="w-full text-[32px] font-medium leading-[38px] tracking-[-0.03em] text-[#0b0b0b] lg:text-[48px] lg:leading-[54px]">
              One Puzzle a Day.{" "}
              <SerifAccent block={false} className="pb-[0.14em] -mb-[0.14em] [-webkit-box-decoration-break:clone] [box-decoration-break:clone]">
                Continuous Growth Every Day.
              </SerifAccent>
            </h2>
            <p className="w-full max-w-[500px] text-[16px] leading-6 tracking-[-0.01em] text-[#404040] lg:text-[18px] lg:leading-7">
              Students receive a new puzzle every day to stay consistent and engaged.
            </p>
          </div>
          <div className="pt-3">
            <LeadCTA plan="gamezone-daily" className={BTN_ORANGE} style={{ backgroundImage: SHEEN_ORANGE }}>
              Solve Today’s Puzzle Now
            </LeadCTA>
          </div>
        </Reveal>
      </Container>

      <ul className="sr-only">
        <li>Ready for a Challenge? 02 hours, 12 minutes, 22 seconds</li>
        {CHIPS.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>

      {/* desktop stage */}
      <div className="relative mt-[38px] hidden lg:block">
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-0 h-px bg-[#e6e6e6]"
          style={{ top: `${(TOP_ROW / BAND_H) * 100}%` }}
        />
        <Container className="relative" mobileGutter>
          <div className="relative">
            <Ranks side="left" />
            <Ranks side="right" />
            <img decoding="async"
              src="/assets/gamezone/daily-stage.webp"
              alt="A young student smiling while playing chess, with the Ready for a Challenge countdown and the daily-habit chips"
              width={1280}
              height={BAND_H}
              className="relative block h-auto w-full"
            />
          </div>
        </Container>
        {/* column rails redrawn above the artwork, which otherwise hides them */}
        <PageGrid chessboard={false} className="z-10" mobileGutter />
      </div>

      {/* phone / tablet stage */}
      <div className="relative -mt-[11px] lg:hidden">
        <span aria-hidden className="pointer-events-none absolute inset-x-0 h-px bg-[#e6e6e6]" style={{ top: `${(41 / 923) * 100}%` }} />
        <Container className="relative" mobileGutter>
          <img decoding="async"
            src="/assets/gamezone/daily-stage-m.webp"
            alt="A young student smiling while playing chess, with the Ready for a Challenge countdown and the daily-habit chips"
            width={374}
            height={923}
            className="relative mx-auto block h-auto w-full max-w-[560px]"
          />
        </Container>
        <PageGrid chessboard={false} className="z-10" mobileGutter />
      </div>
    </section>
  );
}
