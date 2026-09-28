import Reveal from "@/lib/Reveal";
import LeadCTA from "../LeadCTA";
import PageGrid from "../PageGrid";
import SectionEyebrow from "../SectionEyebrow";
import SerifAccent from "../SerifAccent";
import { Container } from "../ui";
import { BTN_ORANGE, CoordFrame, SHEEN_ORANGE } from "./shared";

const CHIPS = [
  { icon: "/assets/gamezone/chip-habit.png", label: "Daily Practice Habit" },
  { icon: "/assets/gamezone/chip-focus.png", label: "Improves Focus & Accuracy" },
  { icon: "/assets/gamezone/chip-consistency.png", label: "Maintains Learning Consistency" },
  { icon: "/assets/gamezone/chip-reward.png", label: "Rewards for Streak Completion" },
];

function Chip({ icon, label, className = "" }: { icon: string; label: string; className?: string }) {
  return (
    <div
      className={`flex items-center gap-3 rounded-[14px] border border-[#e6e6e6] bg-white px-3 py-2.5 shadow-[0px_12px_24px_rgba(0,0,0,0.06)] ${className}`}
    >
      <img src={icon} alt="" className="size-9 shrink-0 rounded-[10px] object-contain" />
      <span className="text-[15px] font-medium leading-5 text-[#0b0b0b]">{label}</span>
    </div>
  );
}

const UNITS = [
  { value: "02", label: "Hours", num: "#1b38f5", pill: "#eef2ff" },
  { value: "12", label: "Minutes", num: "#ec1380", pill: "#fef1f9" },
  { value: "22", label: "Seconds", num: "#ff6800", pill: "#fff8ec" },
];

function ChallengeCard({ className = "" }: { className?: string }) {
  return (
    <div
      className={`rounded-[20px] border-2 border-[#9c33ff] p-2.5 shadow-[0px_20px_40px_rgba(156,51,255,0.25)] ${className}`}
      style={{ backgroundImage: "linear-gradient(180deg,#b571f0 0%,#9c33ff 100%)" }}
    >
      {/* queen piece perched on the top-right corner */}
      <img
        src="/assets/gamezone/queen.png"
        alt=""
        aria-hidden
        className="pointer-events-none absolute -right-3 -top-12 w-[64px]"
      />
      <div className="flex items-center gap-2 px-2 py-2 text-white">
        <span className="flex size-5 items-center justify-center rounded-full border border-white/70">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden>
            <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
            <path d="M12 7v5l3 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <span className="text-[15px] font-medium leading-5">Ready for a Challenge?</span>
        <span aria-hidden>🔥</span>
      </div>
      <div className="flex items-center justify-between gap-1 rounded-[14px] bg-white px-3 py-4">
        {UNITS.map((u, i) => (
          <div key={u.label} className="flex items-center gap-1">
            <div className="flex flex-col items-center gap-1.5">
              <span className="text-[34px] font-semibold leading-none tabular-nums" style={{ color: u.num }}>
                {u.value}
              </span>
              <span
                className="rounded-full px-2.5 py-1 text-[13px] font-medium text-[#0b0b0b]"
                style={{ backgroundColor: u.pill }}
              >
                {u.label}
              </span>
            </div>
            {i < UNITS.length - 1 && <span className="pb-6 text-[22px] font-semibold text-[#a3a3a3]">:</span>}
          </div>
        ))}
      </div>
    </div>
  );
}

/* white sparkle burst */
function Star({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <path
        d="M50 2 L58 42 L98 50 L58 58 L50 98 L42 58 L2 50 L42 42 Z"
        fill="#ffffff"
        stroke="#0b0b0b"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function DailyPuzzle() {
  return (
    <section className="relative bg-[#fcfcfc]">
      <PageGrid chessboard={false} mobileGutter />
      <Container className="relative" mobileGutter>
        <Reveal className="flex flex-col items-center gap-5 px-2 pb-10 pt-14 text-center lg:pb-12 lg:pt-16">
          <SectionEyebrow tone="pink">Daily Puzzle Challenge</SectionEyebrow>
          <h2 className="max-w-[680px] text-[34px] font-medium leading-[40px] tracking-[-0.03em] text-[#0b0b0b] lg:text-[52px] lg:leading-[58px]">
            One Puzzle a Day.{" "}
            <SerifAccent block={false} className="pb-[0.14em] -mb-[0.14em]">
              Continuous Growth Every Day.
            </SerifAccent>
          </h2>
          <p className="max-w-[460px] text-body-base text-[#404040] lg:text-body-medium">
            Students receive a new puzzle every day to stay consistent and engaged.
          </p>
          <LeadCTA plan="gamezone-daily" className={`${BTN_ORANGE} mt-2`} style={{ backgroundImage: SHEEN_ORANGE }}>
            Solve Today&apos;s Puzzle Now
          </LeadCTA>
        </Reveal>

        {/* mobile: challenge card sits above the kid */}
        <div className="px-2 pb-6 lg:hidden">
          <ChallengeCard className="relative mx-auto max-w-[360px]" />
        </div>
      </Container>

      {/* kid on the coordinate board */}
      <CoordFrame>
        {/* desktop stage — fixed height so the floating pieces land deterministically */}
        <div className="relative mx-auto hidden h-[620px] w-full max-w-[1180px] lg:block">
          <ChallengeCard className="absolute right-0 top-1 z-20 w-[360px]" />
          <Chip {...CHIPS[0]} className="absolute left-0 top-4 z-10" />
          <Chip {...CHIPS[1]} className="absolute left-8 top-[196px] z-10" />
          <Chip {...CHIPS[2]} className="absolute left-0 top-[366px] z-10 max-w-[240px]" />
          <Chip {...CHIPS[3]} className="absolute right-4 top-[214px] z-10" />
          <img
            src="/assets/gamezone/king.png"
            alt=""
            aria-hidden
            className="pointer-events-none absolute bottom-0 right-8 z-10 w-[140px]"
          />
          <Star className="absolute left-[23%] top-[250px] z-10 h-14 w-14" />
          <img
            src="/assets/gamezone/kid.png"
            alt="A young student smiling while playing chess"
            width={1080}
            height={1160}
            className="absolute bottom-0 left-1/2 z-0 w-[580px] -translate-x-1/2"
          />
        </div>

        {/* mobile: kid centred */}
        <img
          src="/assets/gamezone/kid.png"
          alt="A young student smiling while playing chess"
          width={1080}
          height={1160}
          className="mx-auto block h-auto w-[320px] sm:w-[400px] lg:hidden"
        />
      </CoordFrame>

      {/* mobile: chips stacked below the kid */}
      <Container className="relative" mobileGutter>
        <div className="flex flex-col gap-3 px-2 py-8 lg:hidden">
          {CHIPS.map((c) => (
            <Chip key={c.label} {...c} />
          ))}
        </div>
      </Container>
    </section>
  );
}
