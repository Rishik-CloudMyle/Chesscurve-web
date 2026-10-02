import Reveal from "@/lib/Reveal";
import LeadCTA from "../LeadCTA";
import PageGrid from "../PageGrid";
import SectionEyebrow from "../SectionEyebrow";
import SerifAccent from "../SerifAccent";
import { Container } from "../ui";
import { BTN_ORANGE, BTN_WHITE, SHEEN_ORANGE, SHEEN_WHITE } from "./shared";

/* Figma "Technology Page" hero: heading box, CTAs, a short rule, the three
   chips, then the chessboard band with the live-session classroom (the
   design's own artwork — board, letters, ranks, Cheeku and the AI popover).
   Mobile uses the mobile frame's band. */

const CHIPS = [
  { label: "One Platform.", bg: "#f9f4ff", color: "#9c33ff" },
  { label: "Every Lesson", bg: "#fff8ec", color: "#ff6800" },
  { label: "Every Milestone", bg: "#eef2ff", color: "#1b38f5" },
];

export default function TechHero() {
  return (
    <section id="top" className="relative bg-[#fcfcfc]">
      <PageGrid chessboard={false} mobileGutter />

      <Container className="relative" mobileGutter>
        <Reveal className="flex w-full flex-col items-center gap-5 px-2 pb-8 pt-12 text-center lg:pb-10 lg:pt-20">
          <SectionEyebrow tone="purple">ChessCurve Technology</SectionEyebrow>

          <h1 className="w-full max-w-[600px] text-[38px] font-medium leading-[46px] tracking-[-0.03em] text-[#0b0b0b] lg:text-heading-xlarge lg:leading-[70px]">
            The Most Advanced Digital <SerifAccent block={false} className="pb-[0.14em] -mb-[0.14em]">Classroom</SerifAccent>
          </h1>

          <p className="w-full max-w-[500px] text-body-base text-[#404040] lg:text-body-medium">
            ChessCurve provides live coaching, AI learning, practice, tournaments, progress tracking, and
            parent engagement all in one platform.
          </p>

          <div className="flex w-full flex-col items-stretch gap-3 pt-3 sm:w-auto sm:flex-row sm:items-center">
            <a href="#see-classroom" className={BTN_ORANGE} style={{ backgroundImage: SHEEN_ORANGE }}>
              Explore the Digital Classroom
            </a>
            <LeadCTA plan="technology-hero" className={BTN_WHITE} style={{ backgroundImage: SHEEN_WHITE }}>
              Book Your Free Demo
            </LeadCTA>
          </div>

          <span aria-hidden className="mt-3 h-px w-40 bg-[#e6e6e6]" />

          <div className="flex max-w-[260px] flex-wrap items-center justify-center gap-2 sm:max-w-none">
            {CHIPS.map((c) => (
              <span
                key={c.label}
                className="rounded-[8px] px-3 py-1.5 text-[15px] leading-5"
                style={{ backgroundColor: c.bg, color: c.color }}
              >
                {c.label}
              </span>
            ))}
          </div>
        </Reveal>
      </Container>

      {/* chessboard band — hairlines at the board's top and bottom edges */}
      <div className="relative hidden md:block">
        <span aria-hidden className="pointer-events-none absolute inset-x-0 z-10 h-px bg-[#e6e6e6]" style={{ top: `${(25 / 689) * 100}%` }} />
        <span aria-hidden className="pointer-events-none absolute inset-x-0 z-10 bottom-0 h-px bg-[#e6e6e6]" />
        <PageGrid chessboard={false} mobileGutter />
        <Container className="relative" mobileGutter>
          <img decoding="async"
            src="/assets/technology/hero-band.webp"
            alt="A live ChessCurve session: the coach's board, video call and move list, with Cheeku and ChessCurve AI feedback"
            width={1280}
            height={689}
            className="block h-auto w-full"
          />
        </Container>
        {/* column rails redrawn above the band artwork, which otherwise hides them */}
        <PageGrid chessboard={false} className="z-10" mobileGutter />
      </div>
      <div className="relative md:hidden">
        <span aria-hidden className="pointer-events-none absolute inset-x-0 z-10 top-0 h-px bg-[#e6e6e6]" />
        <span aria-hidden className="pointer-events-none absolute inset-x-0 z-10 bottom-0 h-px bg-[#e6e6e6]" />
        <PageGrid chessboard={false} mobileGutter />
        <Container className="relative" mobileGutter>
          <img decoding="async"
            src="/assets/technology/m-hero-band.webp"
            alt="A live ChessCurve session with the coach's board and video call"
            width={374}
            height={237}
            className="block h-auto w-full"
          />
        </Container>
        {/* column rails redrawn above the band artwork, which otherwise hides them */}
        <PageGrid chessboard={false} className="z-10" mobileGutter />
      </div>
    </section>
  );
}
