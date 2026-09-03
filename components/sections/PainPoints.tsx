"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import PageGrid from "../PageGrid";
import SectionEyebrow from "../SectionEyebrow";

gsap.registerPlugin(ScrollTrigger);

/* Figma "Struggle Section" (705:1041) and its four scroll states —
   "On Scroll of the Section 2 → 5" (708:1477 / 730:881 / 737:1580 / 737:2871).
   A pinned 1512 × 780 frame; grey panel #f5f5f5 1248 × 748 (16px inset).

   State 2  eyebrow + full sentence (slate) + sub-line, no cards, centred.
   State 3  content lifts; "proof" turns amber; the PARENTS card springs in.
   State 4  "progress" turns purple; the STUDENTS card springs in, PARENTS
            settles into a stack behind it.
   State 5  "better results" turns green; the COACHES card springs in, the
            other two fan out behind it.
   ScrollTrigger scrubs the whole thing and snaps to each of the four states. */

const INK_SOFT = "#4c5177";
const NAVY = "#00063d";

const CARDS = [
  {
    label: "PARENTS",
    quote: "“Is my child truly progressing, or just attending classes?”",
    outer: "#fee07f",
    inner: "#feefd7",
    accent: "#fb9c04",
    illustration: "/assets/pain-points/illustration-parents.svg",
    rotate: -3,
  },
  {
    label: "STUDENTS",
    quote: "“Am I learning in the right way??”",
    outer: "#d8afff",
    inner: "#ecd7ff",
    accent: "#9c33ff",
    illustration: "/assets/pain-points/illustration-students.svg",
    rotate: 2.5,
  },
  {
    label: "COACHES",
    quote: "“How do i track every student’s progress??”",
    outer: "#bfe7d7",
    inner: "#dff3eb",
    accent: "#1fa46e",
    illustration: "/assets/pain-points/illustration-coaches.svg",
    rotate: -2,
  },
];

// entrance windows in scroll-progress space (gaps between them are "holds")
const RISE = [0.14, 0.32] as const;
const CARD_IN = [
  [0.14, 0.32],
  [0.44, 0.6],
  [0.72, 0.9],
] as const;
const SNAP_POINTS = [0.06, 0.38, 0.66, 0.96];

const CONTENT_TOP_LOW = 246; // state 2 (centred in the 748 panel)
const CONTENT_TOP_HIGH = 72; // state 3+ (lifted)

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const smooth = (a: number, b: number, v: number) => {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const easeOutBack = (t: number) => {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};
function lerpColor(hexA: string, hexB: string, t: number) {
  const a = parseInt(hexA.slice(1), 16),
    b = parseInt(hexB.slice(1), 16);
  const r = Math.round(((a >> 16) & 255) + (((b >> 16) & 255) - ((a >> 16) & 255)) * t);
  const g = Math.round(((a >> 8) & 255) + (((b >> 8) & 255) - ((a >> 8) & 255)) * t);
  const bl = Math.round((a & 255) + ((b & 255) - (a & 255)) * t);
  return `rgb(${r}, ${g}, ${bl})`;
}

export default function PainPoints() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    // the pinned scroll choreography is a desktop-only treatment
    if (!window.matchMedia("(min-width: 1024px)").matches) return;

    const apply = (p: number) => {
      // content box lift
      const riseT = smooth(RISE[0], RISE[1], p);
      if (contentRef.current) {
        contentRef.current.style.top = `${CONTENT_TOP_LOW - (CONTENT_TOP_LOW - CONTENT_TOP_HIGH) * riseT}px`;
      }

      // per-card entrance progress
      const c = CARD_IN.map(([a, b]) => smooth(a, b, p));

      c.forEach((ci, i) => {
        // how many later cards have begun entering -> this card's stack depth
        const depth = c.slice(i + 1).reduce((s, v) => s + v, 0);

        const card = cardRefs.current[i];
        if (card) {
          const enter = easeOutBack(clamp01(ci * 1.25));
          const enterY = (1 - enter) * 210;
          const enterScale = 0.9 + 0.1 * clamp01(ci * 1.25);

          const restRot = CARDS[i].rotate;
          const sideX = i % 2 === 0 ? 14 : -16;
          const tx = depth * sideX * Math.min(1, depth * 0.9 + 0.1);
          const ty = -10 * depth + enterY;
          const rot = restRot + (i % 2 === 0 ? 5 : -5) * depth;
          const scale = enterScale * (1 - 0.045 * depth);

          card.style.opacity = `${clamp01(ci * 2)}`;
          card.style.transform = `translate(${tx.toFixed(2)}px, ${ty.toFixed(2)}px) rotate(${rot.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
          card.style.zIndex = `${10 + i}`;
        }

        // word colour + a small "pop" as it lights up
        const word = wordRefs.current[i];
        if (word) {
          word.style.color = lerpColor(INK_SOFT, CARDS[i].accent, ci);
          const pop = Math.sin(Math.PI * clamp01(ci)) * (ci < 1 ? 1 : 0);
          word.style.transform = `scale(${(1 + 0.1 * pop).toFixed(3)})`;
          word.style.fontWeight = ci > 0.4 ? "600" : "400";
        }
      });
    };

    apply(0);

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.6,
      snap: {
        snapTo: (value) =>
          SNAP_POINTS.reduce((best, s) => (Math.abs(s - value) < Math.abs(best - value) ? s : best), SNAP_POINTS[0]),
        duration: { min: 0.2, max: 0.5 },
        delay: 0.08,
        ease: "power2.inOut",
      },
      onUpdate: (self) => apply(self.progress),
    });
    return () => trigger.kill();
  }, []);

  return (
    <section ref={sectionRef} id="struggle" className="relative bg-[#fcfcfc] lg:h-[360vh]">
      {/* ---------- mobile: header only (cards hidden on phones) ---------- */}
      <div className="relative overflow-hidden bg-[#fcfcfc] lg:hidden">
        <PageGrid chessboard={false} bottomRule />
        <div className="relative mx-auto flex max-w-[420px] flex-col items-center gap-5 px-6 py-14 text-center">
          <SectionEyebrow tone="pink">The common struggle</SectionEyebrow>
          <p className="text-[26px] font-medium leading-[1.25] tracking-[-0.6px]" style={{ color: INK_SOFT }}>
            <span style={{ color: NAVY }}>In every chess journey,</span> parents want{" "}
            <span style={{ color: CARDS[0].accent }}>proof</span>, students want{" "}
            <span style={{ color: CARDS[1].accent }}>progress</span>, and coaches want{" "}
            <span style={{ color: CARDS[2].accent }}>better results.</span>
          </p>
          <p className="text-[15px] leading-6 tracking-[-0.15px] text-[#4d5177]">
            Yet traditional chess learning leaves too many questions unanswered.
          </p>
        </div>
      </div>

      {/* ---------- desktop: pinned scroll choreography ---------- */}
      <div className="sticky top-0 z-10 hidden h-screen w-full items-center justify-center overflow-hidden bg-[#fcfcfc] lg:flex">
        <PageGrid chessboard={false} bottomRule />

        {/* authored at 1328 × 780; scaled to always fit the viewport */}
        <div
          className="relative w-full max-w-[1328px] px-6"
          style={{
            transform:
              "scale(min(1, calc((100vh - 40px) / 780px), calc((100vw - 8px) / 1328px)))",
          }}
        >
          <div className="p-4">
            <div className="relative h-[748px] w-full overflow-hidden bg-[#f5f5f5]">
              <img
                src="/assets/pain-points/decor-left.svg"
                alt=""
                aria-hidden
                className="pointer-events-none absolute bottom-4 left-4 w-[221px]"
              />
              <img
                src="/assets/pain-points/decor-right.svg"
                alt=""
                aria-hidden
                className="pointer-events-none absolute bottom-4 right-4 w-[138px] -scale-x-100"
              />

              {/* card stack — container 540 wide, fixed y (Figma "Card Container" 731:959) */}
              <div className="absolute left-1/2 top-[392px] h-[276px] w-[540px] -translate-x-1/2">
                {CARDS.map((c, i) => (
                  <div
                    key={c.label}
                    ref={(el) => {
                      cardRefs.current[i] = el;
                    }}
                    className="absolute inset-x-0 top-0 flex flex-col overflow-visible rounded-[24px] border-2 border-white p-[2px] text-left drop-shadow-[0px_59px_8.5px_rgba(0,0,0,0),0px_38px_7.5px_rgba(0,0,0,0.01),0px_21px_6.5px_rgba(0,0,0,0.03),0px_9px_4.5px_rgba(0,0,0,0.04),0px_2px_2.5px_rgba(0,0,0,0.05)]"
                    style={{ opacity: 0, willChange: "transform, opacity", backgroundColor: c.outer }}
                  >
                    <div
                      className="relative flex flex-col gap-6 overflow-hidden rounded-[22px] p-8"
                      style={{ backgroundColor: c.inner }}
                    >
                      <p
                        className="text-[18px] font-semibold leading-7 tracking-[-0.18px]"
                        style={{ color: c.accent }}
                      >
                        {c.label}
                      </p>
                      <p
                        className="w-[317px] font-hand text-[28px] font-medium leading-[1.2]"
                        style={{ color: NAVY }}
                      >
                        {c.quote}
                      </p>
                      <img
                        src={c.illustration}
                        alt=""
                        aria-hidden
                        className="pointer-events-none absolute bottom-[-10px] right-[-25px] h-[218px] w-[272px] object-contain"
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* content box — Figma "Content Box" 730:887 (w 732, px-32), lifted on scroll */}
              <div
                ref={contentRef}
                className="absolute left-1/2 w-[732px] max-w-[732px] -translate-x-1/2 px-8"
                style={{ top: CONTENT_TOP_LOW }}
              >
                <div className="flex flex-col items-center gap-5 text-center">
                  <SectionEyebrow tone="pink">The common struggle</SectionEyebrow>

                  <div className="flex w-full flex-col items-center gap-4">
                    <p className="text-[40px] leading-[1.3] tracking-[-1.2px]" style={{ color: INK_SOFT }}>
                      <span className="font-medium" style={{ color: NAVY }}>In every chess journey,</span>
                      <span> parents want </span>
                      <span
                        ref={(el) => {
                          wordRefs.current[0] = el;
                        }}
                        className="inline-block transition-none"
                      >
                        proof,
                      </span>
                      <span> students want </span>
                      <span
                        ref={(el) => {
                          wordRefs.current[1] = el;
                        }}
                        className="inline-block"
                      >
                        progress,
                      </span>
                      <span> and coaches want </span>
                      <span
                        ref={(el) => {
                          wordRefs.current[2] = el;
                        }}
                        className="inline-block"
                      >
                        better results.
                      </span>
                    </p>

                    <p className="text-[18px] leading-7 tracking-[-0.18px] text-[#4d5177]">
                      Yet traditional chess learning leaves too many questions unanswered.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
