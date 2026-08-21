"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const INK_SOFT = "#4c5177";
const NAVY = "#00063d";

const CARDS = [
  {
    label: "PARENTS",
    quote: "“Is my child truly progressing, or just attending classes?”",
    bg: "#f7e8d2",
    accent: "#fb9c04",
    illustration: "/assets/pain-points/illustration-parents.svg",
    rotate: -2,
  },
  {
    label: "STUDENTS",
    quote: "“Am I learning in the right way??”",
    bg: "#ecd7ff",
    accent: "#9c33ff",
    illustration: "/assets/pain-points/illustration-students.svg",
    rotate: 2,
  },
  {
    label: "COACHES",
    quote: "“How do i track every student’s progress??”",
    bg: "#dff3eb",
    accent: "#1fa46e",
    illustration: "/assets/pain-points/illustration-coaches.svg",
    rotate: -1.5,
  },
];

// Scroll-progress ranges (0–1) for each phase of the sequence.
const GROW_END = 0.14;
const CARD_PHASES = [
  { start: 0.14, end: 0.4 },
  { start: 0.4, end: 0.66 },
  { start: 0.66, end: 0.88 },
];
const SUBTEXT_START = 0.88;

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v));
}
function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}
function lerpColor(hexA: string, hexB: string, t: number) {
  const a = parseInt(hexA.slice(1), 16);
  const b = parseInt(hexB.slice(1), 16);
  const ar = (a >> 16) & 255,
    ag = (a >> 8) & 255,
    ab = a & 255;
  const br = (b >> 16) & 255,
    bg = (b >> 8) & 255,
    bb = b & 255;
  const r = Math.round(ar + (br - ar) * t);
  const g = Math.round(ag + (bg - ag) * t);
  const bl = Math.round(ab + (bb - ab) * t);
  return `rgb(${r}, ${g}, ${bl})`;
}

/**
 * Pinned scroll-scrub matching the "On Scroll of the Section 2–5" states in
 * Figma: the section grows in, then each pain point cascades in as its own
 * card — stacking on top of the last — while its word in the heading lights
 * up to match the card's accent color. Driven entirely off scroll progress
 * via direct DOM writes (no React re-render per frame).
 */
export default function PainPoints() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const scaleWrapRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const subtextRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        const p = self.progress;

        const growT = easeOutCubic(clamp01(p / GROW_END));
        if (scaleWrapRef.current) {
          scaleWrapRef.current.style.transform = `scale(${0.86 + growT * 0.14})`;
          scaleWrapRef.current.style.opacity = `${0.5 + growT * 0.5}`;
        }

        CARD_PHASES.forEach((phase, i) => {
          const t = easeOutCubic(clamp01((p - phase.start) / (phase.end - phase.start)));

          const card = cardRefs.current[i];
          if (card) {
            const restY = i * 30;
            const restX = i === 0 ? 0 : i % 2 === 1 ? 20 : -20;
            const restRotate = CARDS[i].rotate;
            const riseY = 160 * (1 - t);
            card.style.opacity = `${t}`;
            card.style.transform = `translate(${t * restX}px, ${restY + riseY}px) rotate(${t * restRotate}deg) scale(${0.92 + t * 0.08})`;
            card.style.zIndex = `${10 + i}`;
          }

          const word = wordRefs.current[i];
          if (word) {
            word.style.color = lerpColor(INK_SOFT, CARDS[i].accent, t);
          }
        });

        if (subtextRef.current) {
          const t = easeOutCubic(clamp01((p - SUBTEXT_START) / (1 - SUBTEXT_START)));
          subtextRef.current.style.opacity = `${t}`;
          subtextRef.current.style.transform = `translateY(${(1 - t) * 12}px)`;
        }
      },
    });

    return () => trigger.kill();
  }, []);

  return (
    <section ref={sectionRef} className="relative bg-white" style={{ height: "380vh" }}>
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden bg-paper-muted">
        <img
          src="/assets/pain-points/chess-piece-left.png"
          alt=""
          className="pointer-events-none absolute bottom-[3%] left-[1%] hidden h-auto w-[13%] min-w-[140px] sm:block"
        />
        <img
          src="/assets/pain-points/chess-piece-right.png"
          alt=""
          className="pointer-events-none absolute bottom-[3%] right-[1%] hidden h-auto w-[9%] min-w-[100px] sm:block"
        />

        <div
          ref={scaleWrapRef}
          className="relative flex flex-col items-center gap-8 px-6"
          style={{ transform: "scale(0.86)", opacity: 0.5 }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white py-1.5 pl-1.5 pr-4 shadow-[0_2px_2px_rgba(0,0,0,0.05),0_8px_4px_rgba(0,0,0,0.04)]">
            <img src="/assets/pain-points/exploding-head.png" alt="" className="h-6 w-6" />
            <span className="text-[15px]" style={{ color: NAVY }}>
              The common struggle
            </span>
          </span>

          <p
            className="max-w-[732px] text-center text-[clamp(24px,4vw,40px)] leading-[1.3] tracking-[-1.2px]"
            style={{ color: INK_SOFT }}
          >
            <span className="font-medium" style={{ color: NAVY }}>
              In every chess journey, parents want{" "}
            </span>
            <span
              ref={(el) => {
                wordRefs.current[0] = el;
              }}
            >
              proof,
            </span>
            <span> students want </span>
            <span
              ref={(el) => {
                wordRefs.current[1] = el;
              }}
            >
              progress,
            </span>
            <span> and coaches want </span>
            <span
              ref={(el) => {
                wordRefs.current[2] = el;
              }}
            >
              better results.
            </span>
          </p>

          <div className="relative h-[300px] w-full max-w-md sm:h-[260px] sm:max-w-xl">
            {CARDS.map((c, i) => (
              <div
                key={c.label}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                className="absolute inset-x-0 top-0 mx-auto flex w-full max-w-md items-start overflow-hidden rounded-2xl border-2 border-white p-6 text-left shadow-xl sm:max-w-xl sm:p-8"
                style={{ opacity: 0, willChange: "transform, opacity", background: c.bg }}
              >
                <div className="flex flex-1 flex-col gap-3 pr-4">
                  <p
                    className="text-lg font-semibold tracking-[-0.18px]"
                    style={{ color: c.accent }}
                  >
                    {c.label}
                  </p>
                  <p
                    className="max-w-[280px] font-hand text-xl leading-[1.25] sm:text-2xl"
                    style={{ color: NAVY }}
                  >
                    {c.quote}
                  </p>
                </div>
                <img
                  src={c.illustration}
                  alt=""
                  className="pointer-events-none absolute -bottom-2 -right-2 h-[130px] w-auto sm:h-[170px]"
                />
              </div>
            ))}
          </div>

          <p
            ref={subtextRef}
            className="max-w-md text-center text-lg leading-[28px] tracking-[-0.18px]"
            style={{ opacity: 0, color: INK_SOFT }}
          >
            Yet traditional chess learning leaves too many questions answered.
          </p>
        </div>
      </div>
    </section>
  );
}
