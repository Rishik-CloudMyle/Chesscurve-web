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
  icon: React.ReactNode;
  /** unrotated box in column px: left, top, and tilt */
  x: number;
  y: number;
  rotate: number;
};

const ICON = "size-full";
const CARDS: Card[] = [
  {
    title: "Game Performance",
    desc: "How the student makes decisions during actual games.",
    icon: (
      <svg viewBox="0 0 24 24" className={`${ICON} text-[#ff5a1f]`} fill="currentColor" aria-hidden>
        <path d="M7 6h10a5 5 0 0 1 4.9 6l-.8 4.2a2.6 2.6 0 0 1-4.5 1.2L14.4 15H9.6l-2.2 2.4a2.6 2.6 0 0 1-4.5-1.2L2.1 12A5 5 0 0 1 7 6zm0 3.2v1.3H5.7v1.4H7v1.3h1.4v-1.3h1.3v-1.4H8.4V9.2H7zm8.3 1.1a1 1 0 1 0 0 2h2.2a1 1 0 1 0 0-2h-2.2z" />
      </svg>
    ),
    x: 36,
    y: 21,
    rotate: 0,
  },
  {
    title: "Puzzle Strength",
    desc: "How effectively the student identifies and solves tactical positions.",
    icon: (
      <svg viewBox="0 0 24 24" className={`${ICON} text-[#1e9e63]`} fill="currentColor" aria-hidden>
        <path d="M19 12h-2V8a2 2 0 0 0-2-2h-4V4a2 2 0 0 0-4 0v2H3a2 2 0 0 0-2 2v4h2a2 2 0 0 1 0 4H1v4a2 2 0 0 0 2 2h4v-2a2 2 0 0 1 4 0v2h4a2 2 0 0 0 2-2v-4h2a2 2 0 0 0 0-4z" />
      </svg>
    ),
    x: 364,
    y: 162,
    rotate: 4,
  },
  {
    title: "Accuracy & Playing Patterns",
    desc: "Where the student's strengths, mistakes, and recurring patterns appear.",
    icon: (
      <span aria-hidden className="grid size-full grid-cols-5 grid-rows-5">
        {Array.from({ length: 25 }).map((_, i) => (
          <span key={i} className={(Math.floor(i / 5) + (i % 5)) % 2 === 0 ? "bg-[#ff9500]" : "bg-[#ffc46b]"} />
        ))}
      </span>
    ),
    x: 718,
    y: 11,
    rotate: -4,
  },
  {
    title: "Coach Evaluation",
    desc: "An expert assessment of overall understanding and development needs.",
    icon: (
      <svg viewBox="0 0 24 24" className={`${ICON} text-[#1425e1]`} fill="currentColor" aria-hidden>
        <path d="M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9zm0 2c-4 0-8 2-8 5.5V21h16v-1.5c0-3.5-4-5.5-8-5.5z" />
      </svg>
    ),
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
          <div style={{ width: cq(48), height: cq(42), marginTop: cq(4) }}>{c.icon}</div>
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
            <div className="h-8 w-9">{c.icon}</div>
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
                  <SerifAccent>Not at the Beginning.</SerifAccent>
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
