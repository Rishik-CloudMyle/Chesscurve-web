import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";
import SectionEyebrow from "../SectionEyebrow";
import { Container } from "../ui";
import { CHESSBOARD_FIGMA_LIGHT } from "@/lib/patterns";
import { Accent } from "./shared";

/* Figma "World-Class Coaching" (desktop 6311:1536, mobile 6311:16850): a
   576px left-aligned heading column beside a hairline-divided card column on
   the chessboard. Six tinted cards (white 70% over the tint) carry the
   design's corner art on desktop — cropped from the frame since each shape is
   a rotated vector with a masked grain texture. Phones stack heading → cards,
   without the art. */

const CARDS = [
  { tag: "FIDE EXPERTS", title: "Experienced FIDE-Rated Coaches", tint: "#ffe587", fg: "#fb9d05", shadow: true },
  { tag: "YOUR STRATEGY", title: "Personalized Guidance", tint: "#a998ed", fg: "#7a4fd8" },
  { tag: "SMART LEARNING", title: "Structured Lesson Plans", tint: "#adedcb", fg: "#118a5b" },
  { tag: "PRO INSIGHTS", title: "Coach Feedback", tint: "#ffcbec", fg: "#ec1380" },
  { tag: "PLAYER SUPPORT", title: "Dedicated Relationship Manager", tint: "#ffe587", fg: "#fb9d05", shadow: true },
  { tag: "LEARN YOUR WAY", title: "Multi-Language Learning", tint: "#a998ed", fg: "#7a4fd8" },
];

const CARD_SHADOW =
  "0px 34px 20px 0px rgba(0,0,0,0.01), 0px 15px 15px 0px rgba(0,0,0,0.02), 0px 4px 8px 0px rgba(0,0,0,0.02)";

export default function WorldClassCoaching() {
  return (
    <section className="relative bg-[#fcfcfc]">
      <PageGrid chessboard={false} bottomRule mobileGutter />
      {/* the card column's board paints over PageGrid's bottom rule — redraw it on top */}
      <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-px bg-[#e6e6e6]" />
      <Container className="relative" mobileGutter>
        <div className="flex flex-col items-start lg:flex-row">
          <Reveal className="flex w-full flex-col items-start px-4 py-12 lg:max-w-[576px] lg:flex-1 lg:px-16 lg:py-20">
            <div className="flex w-full flex-col items-start gap-5 px-2 lg:px-4">
              <SectionEyebrow tone="blue" className="!px-[11px] !py-[5px] max-lg:!py-1">
                World-Class Coaching
              </SectionEyebrow>
              <div className="flex w-full flex-col items-start gap-2 lg:gap-4">
                <h2 className="w-full text-[32px] font-medium leading-[38px] tracking-[-0.03em] text-[#0b0b0b] lg:text-[48px] lg:leading-[54px]">
                  Learn from Coaches Who <Accent>Develop Players.</Accent>
                </h2>
                <p className="w-full max-w-[500px] text-[16px] leading-6 tracking-[-0.01em] text-[#404040] lg:text-[18px] lg:leading-7">
                  Students learn through experienced FIDE-rated coaches and mentors, supported by a structured curriculum and continuous feedback.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="relative flex w-full flex-col items-start gap-5 overflow-hidden border-l border-[#e6e6e6] px-4 py-4 lg:min-w-0 lg:flex-1 lg:gap-6 lg:px-16 lg:py-20">
            <div
              aria-hidden
              className="pointer-events-none absolute left-0 top-0 h-[741px] w-full lg:h-full"
              style={{ backgroundImage: CHESSBOARD_FIGMA_LIGHT, backgroundSize: "160px 160px", backgroundPosition: "left top" }}
            />
            {CARDS.map((c, i) => (
              <Reveal key={c.tag} delay={i * 0.05} className="relative w-full">
              <div
                className="relative flex w-full items-start overflow-hidden rounded-[24px] border-2 border-white p-[22px] lg:p-[30px]"
                style={{
                  backgroundImage: `linear-gradient(90deg,rgba(255,255,255,0.7),rgba(255,255,255,0.7)),linear-gradient(90deg,${c.tint},${c.tint})`,
                  boxShadow: c.shadow ? CARD_SHADOW : undefined,
                }}
              >
                <img
                  src={`/assets/why/coach-art-${i + 1}.webp`}
                  alt=""
                  aria-hidden
                  className="pointer-events-none absolute right-0 top-0 hidden h-[118px] w-[220px] lg:block"
                />
                <div className="relative flex min-w-0 max-w-[320px] flex-1 flex-col items-start gap-1.5">
                  <p className="text-[15px] font-semibold leading-6 lg:text-[16px]" style={{ color: c.fg }}>
                    {c.tag}
                  </p>
                  <p className="text-[18px] font-medium leading-7 tracking-[-0.01em] text-[#0b0b0b] lg:text-[20px]">{c.title}</p>
                </div>
              </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
