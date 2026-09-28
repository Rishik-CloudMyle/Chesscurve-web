import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";
import SectionEyebrow from "../SectionEyebrow";
import SerifAccent from "../SerifAccent";
import { Container } from "../ui";

const FEATURES = [
  {
    icon: "/assets/gamezone/feat-difficulty.png",
    title: "Multiple Difficulty Levels",
    desc: "Beginner → Advanced",
  },
  {
    icon: "/assets/gamezone/feat-brain.png",
    title: "Human-Like AI Thinking",
    desc: "Plays and responds the way a real opponent would.",
  },
  {
    icon: "/assets/gamezone/feat-feedback.png",
    title: "Instant Move Feedback",
    desc: "Every move is reviewed the moment it is played.",
  },
  {
    icon: "/assets/gamezone/feat-mistake.png",
    title: "Mistake & Blunder Detection",
    desc: "Errors are flagged clearly, as they happen.",
  },
  {
    icon: "/assets/gamezone/feat-bestmove.png",
    title: "Best Move Suggestions",
    desc: "See the stronger option that was available.",
  },
];

const TABS = ["Beginner", "Intermediate", "Advanced"];

export default function PracticeAnytime() {
  return (
    <section className="relative bg-[#fcfcfc]">
      <PageGrid chessboard={false} bottomRule mobileGutter />
      <Container className="relative" mobileGutter>
        <div className="p-2 lg:p-4">
          <div className="relative overflow-hidden rounded-[20px] bg-[#f5f5f5] px-5 py-12 sm:px-8 lg:rounded-[28px] lg:px-16 lg:py-16">
            {/* header — centred, with the mascot floating on the right at lg */}
            <div className="relative">
              <Reveal className="flex flex-col items-center gap-5 text-center">
                <SectionEyebrow tone="blue">Play vs AI</SectionEyebrow>

                <h2 className="text-[36px] font-medium leading-[42px] tracking-[-0.03em] text-[#0b0b0b] lg:text-[52px] lg:leading-[58px]">
                  Practice Anytime.
                  <SerifAccent block className="pb-[0.14em] -mb-[0.14em]">
                    Improve Every Move.
                  </SerifAccent>
                </h2>

                <p className="max-w-[460px] text-body-base text-[#404040] lg:text-body-medium">
                  Students can play against intelligent AI opponents tailored to their skill level.
                </p>

                {/* mascot — in-flow on mobile */}
                <img
                  src="/assets/gamezone/mascot.png"
                  alt="ChessCurve mascot inviting you to choose your chess challenge"
                  className="mt-2 w-[240px] max-w-full lg:hidden"
                />

                <div className="mt-1 inline-flex items-center gap-1 rounded-full border border-[#e6e6e6] bg-white p-1.5 shadow-[0px_8px_18px_rgba(0,0,0,0.05)]">
                  {TABS.map((t, i) => (
                    <span
                      key={t}
                      className={`rounded-full px-4 py-2 text-[15px] font-medium leading-5 lg:px-5 ${
                        i === 0 ? "bg-[#9c33ff] text-white" : "text-[#0b0b0b]"
                      }`}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </Reveal>

              {/* mascot — floating right on desktop */}
              <img
                src="/assets/gamezone/mascot.png"
                alt=""
                aria-hidden
                className="pointer-events-none absolute right-0 top-1/2 hidden w-[300px] -translate-y-1/2 lg:block xl:w-[340px]"
              />

              {/* hand-drawn arrow from the mascot to the difficulty tabs (desktop only) */}
              <svg
                viewBox="0 0 130 80"
                aria-hidden
                className="pointer-events-none absolute right-[26%] bottom-1 hidden w-[92px] xl:right-[28%] lg:block"
              >
                <path d="M120 6 C 108 44, 78 64, 34 60" stroke="#9c33ff" strokeWidth="3.4" fill="none" strokeLinecap="round" />
                <path d="M34 60 l 20 -6 M34 60 l 12 16" stroke="#9c33ff" strokeWidth="3.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>

            {/* board + feature list */}
            <Reveal delay={0.1} className="mt-10 grid grid-cols-1 gap-4 lg:mt-14 lg:grid-cols-2 lg:gap-6">
              {/* Find the Best Move card */}
              <div className="rounded-[20px] border border-[#e6e6e6] bg-white p-4 shadow-[0px_18px_18px_rgba(0,0,0,0.03)] lg:p-5">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-[20px] font-semibold leading-7 text-[#0b0b0b]">Find the Best Move</h3>
                  <span className="text-[16px] font-semibold text-[#ec1380]">+50 XP</span>
                </div>
                <img
                  src="/assets/gamezone/board-find.png"
                  alt="A chess position — find the best move"
                  width={1140}
                  height={1145}
                  className="block h-auto w-full rounded-[12px]"
                />
              </div>

              {/* feature cards */}
              <div className="flex flex-col justify-between gap-3 lg:gap-3.5">
                {FEATURES.map((f) => (
                  <div
                    key={f.title}
                    className="flex flex-1 items-center gap-4 rounded-[16px] border border-dashed border-[#c2c2c2] bg-white px-4 py-4 lg:gap-5 lg:px-6"
                  >
                    <img src={f.icon} alt="" className="size-10 shrink-0 object-contain lg:size-12" />
                    <div className="flex flex-col gap-1">
                      <p className="text-[16px] font-semibold leading-6 text-[#0b0b0b] lg:text-[18px]">{f.title}</p>
                      <p className="text-[14px] leading-5 text-[#535353] lg:text-[15px]">{f.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            <p className="mt-10 text-center font-hand text-[18px] font-medium text-[#ec1380] lg:mt-12 lg:text-[22px]">
              Perfect for daily practice and rapid improvement.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
