import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";
import SectionEyebrow from "../SectionEyebrow";
import SerifAccent from "../SerifAccent";
import { Container } from "../ui";

/* Figma "Play vs AI" (desktop 6252:7891, mobile 6255:19671): grey panel with
   the heading box, the mascot + "Choose Your Chess Challenge" badge (with its
   hand-drawn arrow on desktop), the difficulty tabs, the "Find the Best Move"
   board card beside five dashed feature cards, and the handwritten footnote.
   The board and mascot are the design's own artwork, cropped from the frame. */

const FEATURES = [
  { icon: "/assets/gamezone/ic-stack.svg", title: "Multiple Difficulty Levels", desc: "Beginner → Advanced" },
  { icon: "/assets/gamezone/ic-brain.svg", title: "Human-Like AI Thinking", desc: "Plays and responds the way a real opponent would." },
  { icon: "/assets/gamezone/ic-lightning.svg", title: "Instant Move Feedback", desc: "Every move is reviewed the moment it is played." },
  { icon: "/assets/gamezone/ic-warning.svg", title: "Mistake & Blunder Detection", desc: "Errors are flagged clearly, as they happen." },
  { icon: "/assets/gamezone/ic-bulb.svg", title: "Best Move Suggestions", desc: "See the stronger option that was available." },
];

const TABS = ["Beginner", "Intermediate", "Advanced"];

const TAB_ACTIVE_BG =
  "linear-gradient(180deg,rgba(255,255,255,0.2) 0%,rgba(255,255,255,0) 100%),linear-gradient(90deg,#9c33ff,#9c33ff)";

export default function PracticeAnytime() {
  return (
    <section className="relative bg-[#fcfcfc]">
      <PageGrid chessboard={false} bottomRule mobileGutter />
      <Container className="relative" mobileGutter>
        <div className="p-2 lg:p-4">
          <div className="relative flex flex-col items-center gap-10 bg-[#f5f5f5] px-2 pb-5 pt-12 lg:gap-14 lg:px-4 lg:pb-10 lg:pt-20">
            {/* desktop: mascot + badge + arrow, anchored to the panel centre as in the frame */}
            <img decoding="async"
              src="/assets/gamezone/pva-mascot.webp"
              alt="ChessCurve mascot: Choose Your Chess Challenge"
              width={400}
              height={355}
              className="pointer-events-none absolute top-[60px] hidden h-auto lg:block lg:left-[calc(50%+262px)] lg:w-[calc(50%-270px)] xl:left-[calc(50%+176px)] xl:w-[400px]"
            />

            <Reveal className="flex w-full max-w-[768px] flex-col items-center gap-5 px-2 text-center lg:px-4">
              <SectionEyebrow tone="blue" className="!px-[11px] !py-[5px] max-lg:!py-1">Play vs AI</SectionEyebrow>
              <div className="relative z-10 flex w-full max-w-[624px] flex-col items-center gap-2 lg:gap-4">
                <h2 className="w-full text-[32px] font-medium leading-[38px] tracking-[-0.03em] text-[#0b0b0b] lg:text-[48px] lg:leading-[54px]">
                  Practice Anytime.
                  <SerifAccent className="pb-[0.14em] -mb-[0.14em] max-lg:bg-none max-lg:text-[#0b0b0b]">
                    Improve Every Move.
                  </SerifAccent>
                </h2>
                <p className="w-full max-w-[500px] text-[16px] leading-6 tracking-[-0.01em] text-[#404040] lg:text-[18px] lg:leading-7">
                  Students can play against intelligent AI opponents tailored to their skill level.
                </p>
              </div>
            </Reveal>

            <div className="flex w-full flex-col items-center gap-5 lg:gap-10">
              {/* mobile: the mascot sits in-flow above the tabs */}
              <img decoding="async"
                src="/assets/gamezone/pva-mascot-m.webp"
                alt="ChessCurve mascot: Choose Your Chess Challenge"
                width={194}
                height={201}
                className="block h-auto w-[194px] lg:hidden"
              />

              <div className="flex w-full flex-col items-center gap-4 lg:gap-10">
                <div className="flex w-full flex-col items-center gap-3 lg:gap-6">
                  <div className="flex items-center gap-2 rounded-[120px] border border-[#e6e6e6] bg-white p-1 [filter:drop-shadow(0px_31px_6px_rgba(0,0,0,0.01))_drop-shadow(0px_17px_5px_rgba(0,0,0,0.03))_drop-shadow(0px_8px_4px_rgba(0,0,0,0.04))_drop-shadow(0px_2px_2px_rgba(0,0,0,0.05))]">
                    {TABS.map((t, i) =>
                      i === 0 ? (
                        <span
                          key={t}
                          className="rounded-[120px] border border-white/[0.12] px-3 py-1.5 text-[14px] font-medium leading-5 text-white shadow-[0px_1px_2px_0px_rgba(14,18,27,0.24),0px_0px_0px_1px_#9c33ff]"
                          style={{ backgroundImage: TAB_ACTIVE_BG }}
                        >
                          {t}
                        </span>
                      ) : (
                        <span key={t} className="px-3 py-1.5 text-[14px] font-medium leading-5 text-[#535353]">
                          {t}
                        </span>
                      ),
                    )}
                  </div>

                  <Reveal
                    delay={0.1}
                    className="flex w-full flex-col items-center gap-3 px-2 pt-3 lg:flex-row lg:justify-center lg:gap-10 lg:px-3 lg:pb-3 lg:pt-6"
                  >
                    {/* Find the Best Move */}
                    <div className="w-full max-w-[600px] shrink-0 overflow-hidden rounded-[12px] bg-white lg:w-[600px] lg:max-w-[52%]">
                      <div className="flex items-center justify-between whitespace-nowrap px-4 pt-4 text-[16px] font-medium leading-6 lg:px-6 lg:pt-6 lg:text-[24px] lg:leading-7 lg:tracking-[-0.03em]">
                        <h3 className="text-[#0b0b0b]">Find the Best Move</h3>
                        <span className="text-[#ec1380]">+50 XP</span>
                      </div>
                      <img decoding="async"
                        src="/assets/gamezone/pva-board.webp"
                        alt="A chess position: find the best move"
                        width={600}
                        height={587}
                        className="mt-[13px] hidden h-auto w-full lg:block"
                      />
                      <img decoding="async"
                        src="/assets/gamezone/pva-board-m.webp"
                        alt="A chess position: find the best move"
                        width={326}
                        height={316}
                        className="mt-[6px] block h-auto w-full lg:hidden"
                      />
                    </div>

                    {/* feature cards */}
                    <div className="flex w-full flex-col gap-3 py-3 lg:min-w-0 lg:flex-1 lg:gap-5 lg:py-0">
                      {FEATURES.map((f) => (
                        <div
                          key={f.title}
                          className="flex items-center gap-3 rounded-[16px] border-2 border-dashed border-[#a3a3a3] bg-white px-[14px] py-[10px] shadow-[0px_2px_13px_-2px_rgba(0,0,0,0.25)] lg:gap-5 lg:p-[22px]"
                        >
                          <img decoding="async" src={f.icon} alt="" aria-hidden className="size-[30px] shrink-0 lg:size-11" />
                          <div className="flex min-w-0 flex-1 flex-col gap-1 lg:gap-1.5">
                            <p className="text-[16px] font-medium leading-7 tracking-[-0.01em] text-[#0b0b0b] lg:text-[20px] lg:leading-[22px] lg:tracking-[-0.03em]">
                              {f.title}
                            </p>
                            <p className="text-[14px] leading-5 text-[#535353] lg:text-[16px] lg:leading-6">{f.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </Reveal>
                </div>

                <p className="px-2 text-center font-hand text-[16px] font-medium leading-[1.2] text-[#fc38a4] lg:text-[24px]">
                  Perfect for daily practice and rapid improvement.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
