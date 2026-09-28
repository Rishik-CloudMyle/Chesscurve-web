import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";
import SectionEyebrow from "../SectionEyebrow";
import SerifAccent from "../SerifAccent";
import { Container } from "../ui";

const CARDS = [
  {
    icon: "/assets/gamezone/why-fun.png",
    title: "Fun",
    desc: "Practice sessions keep learners motivated and involved.",
  },
  {
    icon: "/assets/gamezone/why-competitive.png",
    title: "Competitive",
    desc: "Students can test skills in a supportive environment.",
  },
  {
    icon: "/assets/gamezone/why-consistent.png",
    title: "Consistent",
    desc: "Daily puzzles and streaks encourage regular practice.",
  },
  {
    icon: "/assets/gamezone/why-measurable.png",
    title: "Measurable",
    desc: "Progress, XP and performance become visible.",
  },
];

export default function WhyGameZone() {
  return (
    <section className="relative bg-[#fcfcfc]">
      <PageGrid chessboard={false} bottomRule mobileGutter />
      <Container className="relative" mobileGutter>
        <Reveal className="flex flex-col items-center gap-5 px-2 pt-14 text-center lg:pt-16">
          <SectionEyebrow tone="purple">Why Game Zone Matters</SectionEyebrow>
          <h2 className="max-w-[300px] text-[34px] font-medium leading-[40px] tracking-[-0.03em] text-[#0b0b0b] lg:max-w-none lg:text-[52px] lg:leading-[58px]">
            Make practice fun,
            <br className="hidden lg:block" /> competitive, and{" "}
            <SerifAccent block={false} className="pb-[0.14em] -mb-[0.14em]">
              measurable.
            </SerifAccent>
          </h2>
          <p className="max-w-[520px] text-body-base text-[#404040] lg:text-body-medium">
            Most students struggle due to lack of practice. ChessCurve makes practice engaging and structured.
          </p>
        </Reveal>

        <Reveal
          delay={0.1}
          className="mt-10 grid grid-cols-1 gap-4 pb-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-5"
        >
          {CARDS.map((c) => (
            <div
              key={c.title}
              className="flex flex-col items-center gap-3 rounded-[16px] border border-[#e6e6e6] bg-white px-5 py-9 text-center shadow-[0px_18px_18px_rgba(0,0,0,0.02)]"
            >
              <img src={c.icon} alt="" className="h-[72px] w-[72px] object-contain" />
              <p className="mt-1 text-[18px] font-semibold leading-6 text-[#0b0b0b]">{c.title}</p>
              <p className="max-w-[220px] text-[14px] leading-5 text-[#535353]">{c.desc}</p>
            </div>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
