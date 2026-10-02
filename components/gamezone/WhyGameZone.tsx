import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";
import SectionEyebrow from "../SectionEyebrow";
import SerifAccent from "../SerifAccent";
import { Container } from "../ui";

/* Figma "Why Game Zone Matters" (desktop 6252:8291, mobile 6255:20167):
   heading box, then a grey strip (hairline on top) holding four 290px cards —
   a 150 × 100 illustration box, title and line. Mobile stacks the cards full
   width. The illustrations are Figma's own 3x renders of those boxes — the
   browser drew the vector versions with harder shadow edges. */

const CARDS = [
  { icon: "/assets/gamezone/why-fun.png", title: "Fun", desc: "Practice sessions keep learners motivated and involved." },
  { icon: "/assets/gamezone/why-competitive.png", title: "Competitive", desc: "Students can test skills in a supportive environment." },
  { icon: "/assets/gamezone/why-consistent.png", title: "Consistent", desc: "Daily puzzles and streaks encourage regular practice." },
  { icon: "/assets/gamezone/why-measurable.png", title: "Measurable", desc: "Progress, XP and performance become visible." },
];

export default function WhyGameZone() {
  return (
    <section className="relative bg-[#fcfcfc]">
      <PageGrid chessboard={false} bottomRule mobileGutter />
      <Container className="relative" mobileGutter>
        <div className="flex flex-col items-center gap-10 pt-12 lg:gap-14 lg:pt-20">
          <Reveal className="flex w-full max-w-[768px] flex-col items-center gap-5 px-2 text-center lg:px-4">
            <SectionEyebrow tone="purple" className="!px-[11px] !py-[5px] max-lg:!py-1">Why Game Zone Matters</SectionEyebrow>
            <div className="flex w-full max-w-[624px] flex-col items-center gap-2 lg:gap-4">
              <h2 className="w-full text-[32px] font-medium leading-[38px] tracking-[-0.03em] text-[#0b0b0b] lg:text-[48px] lg:leading-[54px]">
                Make practice fun, competitive, and{" "}
                {/* the mobile frame sets the accent in ink; desktop in the orange gradient */}
                <SerifAccent block={false} className="pb-[0.14em] -mb-[0.14em] max-lg:bg-none max-lg:text-[#0b0b0b]">
                  measurable.
                </SerifAccent>
              </h2>
              <p className="w-full max-w-[500px] text-[16px] leading-6 tracking-[-0.01em] text-[#404040] lg:text-[18px] lg:leading-7">
                Most students struggle due to lack of practice. ChessCurve makes practice engaging and structured.
              </p>
            </div>
          </Reveal>

          <Reveal
            delay={0.1}
            className="flex w-full flex-col gap-3 border-t border-[#e6e6e6] bg-[#f5f5f5] p-4 md:flex-row md:flex-wrap lg:flex-row lg:flex-wrap lg:items-start lg:justify-center lg:gap-6"
          >
            {CARDS.map((c) => (
              <div
                key={c.title}
                className="flex w-full flex-col items-center gap-4 overflow-hidden rounded-[16px] border border-[#e6e6e6] bg-white px-6 py-4 text-center md:w-[calc(50%-6px)] lg:w-[290px] lg:gap-5 lg:p-6"
              >
                <img decoding="async" src={c.icon} alt="" aria-hidden width={150} height={100} className="block h-[100px] w-[150px] shrink-0" />
                <div className="flex w-full flex-col items-center gap-1">
                  <p className="w-full text-[16px] font-medium leading-6 text-[#0b0b0b]">{c.title}</p>
                  <p className="w-full text-[14px] leading-[18px] text-[#535353] lg:leading-5">{c.desc}</p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </Container>
      {/* rails + bottom rule redrawn above the section's opaque planes and artwork */}
      <PageGrid chessboard={false} bottomRule className="z-10" mobileGutter />
    </section>
  );
}
