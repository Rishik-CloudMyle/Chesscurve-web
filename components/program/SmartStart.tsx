import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";
import SectionHeading from "../SectionHeading";
import SerifAccent from "../SerifAccent";
import { Container } from "../ui";

/* Figma "Smart Start".

   No panel — heading box on the plain page ground, the solid purple "Your
   Result" banner (ink outline, hard 5px drop), then the four dashed cards in
   a zig-zag joined by the hand-drawn arrows, with the queen / bishop / knight
   pedestals standing on the section's bottom rule at the left. Arrows and
   pieces are the design's own artwork.

   The zig-zag is laid out from coordinates measured off the 1280px column
   and scaled with the container (cqw), so tilt, overlap and arrow aim hold at
   every desktop width. Below xl it is the mobile frame's single column,
   cards alternately tilted with an arrow between each pair. */

const W = 1280;
const H = 591;
const cq = (px: number) => `${(px / W) * 100}cqw`;
const pX = (px: number) => `${(px / W) * 100}%`;
const pY = (px: number) => `${(px / H) * 100}%`;

type Card = {
  title: string;
  desc: string;
  /** the design's own icon, and its width in design px (heights follow) */
  icon: string;
  iconW: number;
  /** unrotated box in column px: left, top, and tilt */
  x: number;
  y: number;
  rotate: number;
};

const CARDS: Card[] = [
  {
    title: "Game Performance",
    desc: "How the student makes decisions during actual games.",
    icon: "/assets/program/smart-icon-game.png",
    iconW: 44,
    x: 36,
    y: 21,
    rotate: 0,
  },
  {
    title: "Puzzle Strength",
    desc: "How effectively the student identifies and solves tactical positions.",
    icon: "/assets/program/smart-icon-puzzle.png",
    iconW: 40,
    x: 364,
    y: 162,
    rotate: 4,
  },
  {
    title: "Accuracy & Playing Patterns",
    desc: "Where the student's strengths, mistakes, and recurring patterns appear.",
    icon: "/assets/program/smart-icon-accuracy.png",
    iconW: 44.5,
    x: 718,
    y: 11,
    rotate: -4,
  },
  {
    title: "Coach Evaluation",
    desc: "An expert assessment of overall understanding and development needs.",
    icon: "/assets/program/smart-icon-coach.png",
    iconW: 38,
    x: 938,
    y: 251,
    rotate: 0,
  },
];

const ARROWS = [
  { src: "/assets/program/arrow-1.png", x: 356, y: 52, w: 64 },
  { src: "/assets/program/arrow-2.png", x: 689, y: 250, w: 70 },
  { src: "/assets/program/arrow-3.png", x: 1050, y: 168, w: 74 },
];

const CARD_CLASS =
  "rounded-[14px] border-2 border-dashed border-[#a3a3a3] bg-white shadow-[0_10px_24px_rgba(0,0,0,0.06)]";

function ZigZagDesktop() {
  return (
    <div className="@container relative hidden w-full xl:block" style={{ aspectRatio: `${W} / ${H}` }}>
      {ARROWS.map((a) => (
        <img
          key={a.src}
          src={a.src}
          alt=""
          aria-hidden
          className="pointer-events-none absolute"
          style={{ left: pX(a.x), top: pY(a.y), width: pX(a.w) }}
        />
      ))}

      {CARDS.map((c) => (
        <div
          key={c.title}
          className={`absolute ${CARD_CLASS}`}
          style={{
            left: pX(c.x),
            top: pY(c.y),
            width: pX(300),
            height: pY(215),
            padding: cq(22),
            transform: `rotate(${c.rotate}deg)`,
          }}
        >
          <div className="flex items-end" style={{ height: cq(46), marginTop: cq(2) }}>
            <img src={c.icon} alt="" style={{ width: cq(c.iconW) }} />
          </div>
          <p
            className="font-medium text-[#0b0b0b]"
            style={{ marginTop: cq(26), fontSize: cq(20), lineHeight: cq(26), letterSpacing: "-0.03em", whiteSpace: "nowrap" }}
          >
            {c.title}
          </p>
          <p className="text-[#535353]" style={{ marginTop: cq(6), fontSize: cq(16), lineHeight: cq(24) }}>
            {c.desc}
          </p>
        </div>
      ))}

      <img
        src="/assets/program/pieces-smart.png"
        alt=""
        aria-hidden
        className="pointer-events-none absolute bottom-0"
        style={{ left: pX(16), width: pX(160) }}
      />
    </div>
  );
}

function ZigZagStacked() {
  return (
    <div className="mx-auto flex w-full max-w-[343px] flex-col items-center xl:hidden">
      {CARDS.map((c, i) => (
        <div key={c.title} className="flex w-full flex-col items-center">
          {i > 0 && (
            <img
              src="/assets/program/arrow-1.png"
              alt=""
              aria-hidden
              className={`my-2 w-11 rotate-[20deg] ${i === 2 ? "-scale-x-100" : ""}`}
            />
          )}
          <div
            className={`w-full px-6 py-6 ${CARD_CLASS}`}
            style={{ transform: `rotate(${c.rotate}deg)` }}
          >
            <div className="flex h-9 items-end">
              <img src={c.icon} alt="" style={{ width: c.iconW * 0.8 }} />
            </div>
            <p className="mt-5 text-[18px] font-medium leading-6 tracking-[-0.02em] text-[#0b0b0b]">{c.title}</p>
            <p className="mt-1.5 text-[15px] leading-[23px] text-[#535353]">{c.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function SmartStart() {
  return (
    <section className="relative bg-[#fcfcfc]">
      <PageGrid chessboard={false} bottomRule mobileGutter />

      <Container className="relative" mobileGutter>
        <div className="px-2 pb-12 pt-16 lg:px-0 lg:pb-0 lg:pt-20">
          <Reveal>
            <SectionHeading
              tone="purple"
              eyebrow="Smart Start"
              title={
                <>
                  Start at the Right Level.
                  <SerifAccent className="pb-[0.14em] -mb-[0.14em]">Not at the Beginning.</SerifAccent>
                </>
              }
              description="Every student is different. That's why ChessCurve doesn't assume where a student should start."
            />
          </Reveal>

          {/* Result banner */}
          <Reveal className="mx-auto mt-10 w-full max-w-[1032px] lg:mt-[60px]">
            <div className="rounded-[20px] border-[3px] border-[#0b0b0b] bg-[#9933ff] px-3 py-3 text-center text-white shadow-[0_5px_0_#0b0b0b] lg:rounded-[24px] lg:py-[13px]">
              <p className="text-[14px] leading-5 text-white/90 lg:text-[18px] lg:leading-6">Your Result</p>
              <p
                className="mt-1 whitespace-nowrap text-[13px] italic leading-5 sm:text-[20px] lg:text-[26px] lg:leading-8"
                style={{ fontFamily: "var(--font-dm-serif), Georgia, serif" }}
              >
                Right Level&nbsp;&nbsp;→&nbsp;&nbsp;Right Curriculum&nbsp;&nbsp;→&nbsp;&nbsp;Right Training
              </p>
            </div>
          </Reveal>

          <div className="mt-10 xl:mt-[60px]">
            <ZigZagDesktop />
            <ZigZagStacked />
          </div>
        </div>
      </Container>
    </section>
  );
}
