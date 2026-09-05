"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";
import SectionEyebrow from "../SectionEyebrow";

gsap.registerPlugin(ScrollTrigger);

/* Figma "Struggle Section" (node 5538:8738) — a static grey panel: eyebrow +
   colour-highlighted headline + sub-line, then the orange "ChessCurve was
   built to change that." card (node 5564:4644) with the mascot, flanked by
   two faint decorative chess pieces. The header fades in like every other
   section; the card gets its own distinct pop-in once it scrolls into view. */

const SHEEN_ORANGE =
  "linear-gradient(180deg,rgba(255,255,255,0.2) 0%,rgba(255,255,255,0) 100%),linear-gradient(90deg,#ff6800,#ff6800)";

/* Sampled from the Figma pattern asset: black @ 40% alternating with white @
   10%, laid over the card with mix-blend-overlay at 30% opacity. */
const CHECKER_OVERLAY =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Crect width='80' height='80' fill='black' fill-opacity='0.4'/%3E%3Crect x='80' y='80' width='80' height='80' fill='black' fill-opacity='0.4'/%3E%3Crect x='80' width='80' height='80' fill='white' fill-opacity='0.1'/%3E%3Crect y='80' width='80' height='80' fill='white' fill-opacity='0.1'/%3E%3C/svg%3E\")";

/* The pattern only shows through on the right (behind the mascot) — a second
   solid-to-transparent wash sits above it, per Figma node 5564:4646, so the
   left/text side of the card reads as flat solid orange. */
const RIGHT_FADE = "linear-gradient(to right, #ff6800 0%, #ff6800 32.148%, rgba(255,104,0,0) 100%)";
/* mobile stacks the mascot above the copy, so the wash runs bottom-up instead */
const DOWN_FADE = "linear-gradient(to bottom, rgba(255,104,0,0) 0%, #ff6800 55%, #ff6800 100%)";

export default function PainPoints() {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.set(card, { opacity: 0, y: 48, scale: 0.92, transformOrigin: "50% 100%" });

    const trigger = ScrollTrigger.create({
      trigger: card,
      start: "top 82%",
      once: true,
      onEnter: () =>
        gsap.to(card, { opacity: 1, y: 0, scale: 1, duration: 0.7, ease: "back.out(1.5)" }),
    });
    return () => trigger.kill();
  }, []);

  return (
    <section id="struggle" className="relative bg-[#fcfcfc]">
      <PageGrid chessboard={false} bottomRule />

      <div className="relative mx-auto w-full max-w-[1328px] lg:w-[87.8%] px-6">
        <div className="p-4">
          <Reveal className="relative flex w-full flex-col items-center gap-10 overflow-hidden bg-[#f5f5f5] px-6 py-14 sm:gap-12 sm:px-10 sm:py-20 lg:px-16 lg:py-[120px]">
            <img
              src="/assets/pain-points/decor-left.webp"
              alt=""
              aria-hidden
              className="pointer-events-none absolute bottom-4 left-4 hidden w-[150px] sm:block sm:w-[180px] lg:w-[221px]"
            />
            <img
              src="/assets/pain-points/decor-right.webp"
              alt=""
              aria-hidden
              className="pointer-events-none absolute bottom-4 right-4 hidden w-[94px] -scale-x-100 sm:block sm:w-[112px] lg:w-[138px]"
            />

            <div className="relative z-10 flex max-w-[768px] flex-col items-center gap-4 px-2 text-center sm:gap-5 sm:px-10">
              <SectionEyebrow tone="pink">The common struggle</SectionEyebrow>
              <h2 className="text-[24px] font-medium leading-[1.3] tracking-[-0.6px] text-[#0b0b0b] sm:text-[32px] sm:leading-[1.25] lg:text-[40px] lg:leading-[44px] lg:tracking-[-1.2px]">
                In every chess journey, parents want <span className="text-[#de7501]">proof</span>, students want{" "}
                <span className="text-[#9c33ff]">progress</span>, and coaches want{" "}
                <span className="text-[#118a5b]">better results</span>.
              </h2>
              <p className="text-[15px] leading-6 tracking-[-0.15px] text-[#535353] sm:text-[18px] sm:leading-7 sm:tracking-[-0.18px]">
                Traditional coaching can&apos;t answer any of it.
              </p>
            </div>

            {/* orange card — Figma node 5564:4644, its own scroll-triggered pop-in */}
            <div ref={cardRef} className="relative z-10 w-full max-w-[480px]">
              <div
                className="relative flex w-full flex-col-reverse items-center gap-5 overflow-hidden rounded-[24px] p-6 text-center sm:flex-row sm:text-left"
                style={{ backgroundImage: SHEEN_ORANGE }}
              >
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 mix-blend-overlay opacity-30"
                  style={{ backgroundImage: CHECKER_OVERLAY, backgroundSize: "160px 160px" }}
                />
                {/* The wash runs toward the mascot, so it follows the layout:
                   downward at base (mascot on top), rightward once the card
                   goes side-by-side at sm. */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 sm:hidden"
                  style={{ backgroundImage: DOWN_FADE }}
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 hidden sm:block"
                  style={{ backgroundImage: RIGHT_FADE }}
                />
                {/* Stacked at base (mascot above, per Figma mobile) — the row
                   layout squeezed the copy below its own max-width because the
                   mascot is shrink-0. flex-col-reverse keeps the copy first in
                   the DOM while painting the mascot on top. */}
                <p className="relative w-full text-[20px] font-medium leading-[1.2] tracking-[-0.6px] text-white sm:max-w-[240px] sm:text-[26px] sm:leading-8 sm:tracking-[-0.78px] lg:max-w-[260px] lg:text-[32px] lg:leading-9 lg:tracking-[-0.96px]">
                  ChessCurve was built to change that.
                </p>
                <img
                  src="/assets/pain-points/mascot-crossed-arms.png"
                  alt=""
                  aria-hidden
                  className="relative h-[150px] w-auto shrink-0 object-contain sm:ml-auto sm:h-[130px] lg:h-[161px]"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
