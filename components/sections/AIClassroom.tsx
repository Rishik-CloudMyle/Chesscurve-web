"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import Reveal from "@/lib/Reveal";
import useInView from "@/lib/useInView";
import PageGrid from "../PageGrid";
import SectionEyebrow from "../SectionEyebrow";

/* Figma "Modules section" (node 5317:6617): eyebrow + 48px two-tone headline +
   description, a pill tab switcher (auto-advancing every 3s) and a
   browser-framed dashboard mockup that swaps with the active tab, flanked by
   the podium chess pieces and the green/orange blobs + starburst. */

const TABS = [
  { label: "Dashboard", image: "/assets/ai-classroom/tabs/dashboard.webp" },
  { label: "Session", image: "/assets/ai-classroom/tabs/session.png" },
  { label: "Chat Module", image: "/assets/ai-classroom/tabs/chat-module.webp" },
  { label: "AI Reports", image: "/assets/ai-classroom/tabs/ai-reports.webp" },
  { label: "Game zone", image: "/assets/ai-classroom/tabs/game-zone.webp" },
  { label: "Puzzle zone", image: "/assets/ai-classroom/tabs/puzzle-zone.webp" },
];

const AUTO_MS = 2000;

const SHEEN =
  "linear-gradient(180deg,rgba(255,255,255,0.2) 0%,rgba(255,255,255,0) 100%),linear-gradient(90deg,#9c33ff,#9c33ff)";

/* The podium pieces are Figma's baked cluster exports now (see the stage
   markup) — the old PodiumPiece drew CSS gradient boxes under the hero piece
   images and seamed visibly where box met baked podium. */

export default function AIClassroom() {
  const [active, setActive] = useState(0);
  const [reduced, setReduced] = useState(false);
  const [sectionRef, inView] = useInView<HTMLElement>();

  // the pill slides to sit behind the active tab; `background-image` isn't
  // transitionable, so the fill lives on one moving element instead of on
  // each button. Offsets are measured against the bar, which stays the scroll
  // container on mobile, so the pill tracks correctly when the row scrolls.
  const tabBarRef = useRef<HTMLDivElement>(null);
  const btnRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [pill, setPill] = useState<{ left: number; top: number; width: number; height: number } | null>(null);

  const measurePill = useCallback(() => {
    const btn = btnRefs.current[active];
    if (!btn) return;
    setPill({ left: btn.offsetLeft, top: btn.offsetTop, width: btn.offsetWidth, height: btn.offsetHeight });
  }, [active]);

  useLayoutEffect(measurePill, [measurePill]);

  useEffect(() => {
    const onResize = () => measurePill();
    window.addEventListener("resize", onResize);
    // webfonts land after first paint and change the button widths
    document.fonts?.ready.then(onResize).catch(() => {});
    return () => window.removeEventListener("resize", onResize);
  }, [measurePill]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // On mobile the bar scrolls horizontally, so the 3s auto-advance would walk
  // the active tab out of view. Scroll the bar itself rather than calling
  // scrollIntoView on the button, which would also jump the page vertically.
  useEffect(() => {
    const bar = tabBarRef.current;
    const btn = btnRefs.current[active];
    if (!bar || !btn || bar.scrollWidth <= bar.clientWidth) return;
    bar.scrollTo({
      left: Math.max(0, btn.offsetLeft - (bar.clientWidth - btn.offsetWidth) / 2),
      behavior: reduced ? "auto" : "smooth",
    });
  }, [active, reduced]);

  // auto-advance the tab every 3s; a manual click re-seeds the same 3s window.
  // Held still for anyone who asked for reduced motion.
  useEffect(() => {
    if (reduced || !inView) return;
    const id = setInterval(() => setActive((a) => (a + 1) % TABS.length), AUTO_MS);
    return () => clearInterval(id);
  }, [active, reduced, inView]);

  return (
    <section ref={sectionRef} id="ai-classroom" className="relative overflow-hidden bg-[#fcfcfc]">
      <PageGrid chessboard={false} bottomRule mobileGutter />

      <div className="relative mx-auto w-full max-w-[1328px] px-2 lg:w-[87.8%] lg:px-6">
        <div className="flex flex-col items-center gap-14 pt-12 sm:pt-16">
          {/* header */}
          {/* max-w-768 = Figma's Heading box; at 600px the 48px serif line
             wrapped in two ("AI Digital Chess / Classroom."). */}
          <Reveal className="flex w-full max-w-[768px] flex-col items-center gap-5 px-2 text-center sm:px-10">
            <SectionEyebrow tone="purple">Power AI classroom</SectionEyebrow>

            <div className="flex flex-col items-center gap-4">
              <h2 className="flex flex-col text-[30px] leading-[1.15] sm:text-[40px] lg:text-[48px] lg:leading-[54px]">
                <span className="font-medium tracking-[-0.03em] text-[#0b0b0b]">The Most Advanced</span>
                <span
                  className="bg-[linear-gradient(134deg,#ff8633_0%,#ff6800_100%)] bg-clip-text italic tracking-[-0.03em] text-transparent lg:whitespace-nowrap"
                  style={{ fontFamily: "var(--font-dm-serif), Georgia, serif" }}
                >
                  AI Digital Chess Classroom.
                </span>
              </h2>
              <p className="max-w-[480px] text-[18px] leading-7 tracking-[-0.18px] text-[#535353]">
                Dashboard. Analytics. Homework. Parent view. Tournament pathway. All in one alive,
                floating workspace.
              </p>
            </div>
          </Reveal>

          {/* tabs + mockup */}
          <Reveal delay={0.1} className="flex w-full flex-col items-center gap-5">
            <div
              ref={tabBarRef}
              className="no-scrollbar relative flex max-w-full items-center gap-2 overflow-x-auto rounded-[120px] border border-[#e6e6e6] bg-white p-1 drop-shadow-[0px_31px_6px_rgba(0,0,0,0.01),0px_17px_5px_rgba(0,0,0,0.03),0px_8px_4px_rgba(0,0,0,0.04),0px_2px_2px_rgba(0,0,0,0.05)] sm:justify-center sm:overflow-visible"
            >
              {/* the sliding fill, behind the labels */}
              {pill && (
                <span
                  aria-hidden
                  className="pointer-events-none absolute rounded-[120px] border border-white/[0.12] shadow-[0px_1px_2px_0px_rgba(14,18,27,0.24),0px_0px_0px_1px_#9c33ff]"
                  style={{
                    backgroundImage: SHEEN,
                    width: pill.width,
                    height: pill.height,
                    transform: `translate3d(${pill.left}px, ${pill.top}px, 0)`,
                    left: 0,
                    top: 0,
                    transition: reduced ? "none" : "transform 450ms cubic-bezier(0.22,1,0.36,1), width 450ms cubic-bezier(0.22,1,0.36,1)",
                  }}
                />
              )}
              {TABS.map((tab, i) => (
                <button
                  key={tab.label}
                  ref={(el) => {
                    btnRefs.current[i] = el;
                  }}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-pressed={i === active}
                  className={`relative z-10 shrink-0 whitespace-nowrap rounded-[120px] px-3 py-1.5 text-[14px] font-medium leading-5 transition-colors ${
                    i === active ? "text-white" : "text-[#535353] hover:text-[#0b0b0b]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* 1280 × 560 stage */}
            <div className="relative w-full overflow-hidden sm:aspect-[1280/560]">
              {/* Blobs + starburst. Mobile geometry is Figma node 5538:12648
                 verbatim (374-wide Image Container): the green blob is a
                 230/374 = 61.5%-wide shape at left 182px = 48.7%, bleeding off
                 the right edge (the stage's overflow-hidden IS the clip Figma
                 draws); the orange blob is the 134.9px vector (36.1%) rotated
                 -18.7°, whose rotated box sits at (-48, -12) — placed here by
                 its centre. Both offset 20px down: Figma's container starts
                 20px below the tab row. */}
              {/* Mobile swaps the blobs' sides vs desktop: the GREEN shape
                 (blob-left.svg) is Figma's right-hand Group 33944, unrotated;
                 the ORANGE (blob-right.svg) is left-hand Group 33945 at
                 -18.7°. Desktop keeps its original placement per breakpoint. */}
              {/* Desktop green blob: Figma's Group 33945 bbox (65,-25,
                 359.7×354) is the ROTATED box. CSS rotates the unrotated
                 287×278 img about its centre, so left/top must be the
                 back-computed unrotated corner (101.4, 13 → 7.92%, 2.33%) —
                 at (5%, -4.5%) the blob sat ~37px high-left, hiding most of it
                 under the stage clip and the mockup. */}
              <img decoding="async"
                src="/assets/ai-classroom/deco/blob-left.svg"
                alt=""
                aria-hidden
                className="pointer-events-none absolute left-[48.7%] top-[20px] w-[61.5%] sm:left-[7.92%] sm:top-[2.33%] sm:w-[22.4%] sm:-rotate-[18.7deg]"
              />
              <img decoding="async"
                src="/assets/ai-classroom/deco/blob-right.svg"
                alt=""
                aria-hidden
                className="pointer-events-none absolute left-[-8.2%] top-[26px] w-[36.1%] -rotate-[18.7deg] sm:left-[74.1%] sm:top-[18.75%] sm:w-[18%] sm:rotate-0"
              />
              {/* Figma layers the starburst (Vector 279) LAST in the Image
                 Container — above the browser mockup — so its right half
                 overlaps the panel instead of hiding behind it. z-10 lifts it
                 over the mockup (which stays at z-auto). */}
              <img decoding="async"
                src="/assets/ai-classroom/deco/star-small.svg"
                alt=""
                aria-hidden
                className="pointer-events-none absolute z-10 hidden sm:block sm:left-[12.6%] sm:top-[50%] sm:w-[4.9%]"
              />

              {/* podium chess pieces — Figma's own baked clusters (Groups
                 33936/33935 in node 5538:9176): pieces + staggered podiums +
                 shadows in ONE export each, flush to the stage's bottom
                 corners. The old build stacked CSS gradient boxes under the
                 hero's piece images, which showed seams between the baked
                 podium and its extension. */}
              <div className="pointer-events-none absolute inset-0 hidden sm:block" aria-hidden>
                <img decoding="async"
                  src="/assets/ai-classroom/deco/pieces-left-t.png"
                  alt=""
                  className="absolute bottom-0 left-0 w-[12.5%]"
                />
                <img decoding="async"
                  src="/assets/ai-classroom/deco/pieces-right-t.png"
                  alt=""
                  className="absolute bottom-0 right-0 w-[12.5%]"
                />
              </div>

              {/* browser-framed mockup */}
              {/* 15.3% / 69.4% keeps the panel centred on the stage and scales
                 correctly below 1328px, where the stage is narrower than 1280. */}
              {/* mt-9 = Figma's 36px between the tab row and the mockup top
                 (container gap 20 + mockup inset 16); the blobs peek above and
                 beside it in that band */}
              <div className="relative mx-auto mt-9 flex w-full max-w-[888px] flex-col overflow-hidden rounded-[12px] border border-[#e6e6e6] bg-white shadow-[0px_24px_48px_-16px_rgba(0,0,0,0.18)] sm:absolute sm:left-[15.3%] sm:top-[24px] sm:mx-0 sm:mt-0 sm:w-[69.4%]">
                {/* was bg-white/60 + backdrop-blur — a backdrop read on every
                   frame the section is on screen, for a 1px chrome bar */}
                <div className="flex items-center gap-3 border-b border-[#e6e6e6] bg-white/90 px-3 py-2">
                  <span className="flex gap-1.5">
                    <span className="size-2 rounded-full border border-[#c7493e] bg-[#ee6a5f]" />
                    <span className="size-2 rounded-full border border-[#cd9b35] bg-[#f4be50]" />
                    <span className="size-2 rounded-full border border-[#16a34a] bg-[#22c55e]" />
                  </span>
                  <span className="flex flex-1 items-center rounded-[3px] bg-[#f2f2f2] px-2 py-1 text-[8px] tracking-[-0.08px] text-[#4c4c4c]">
                    www.chesscurve.com/dashboard
                  </span>
                </div>
                {/* All six mount once and ride a single sliding track, so only
                    one is ever visible — the old stacked crossfade showed two
                    at partial opacity mid-swap, which ghosted. 888 × 631 is
                    Figma's own image box (node 5538:9501); the previous
                    888 / 499 cropped ~30% off the bottom of several tabs. */}
                <div className="relative w-full overflow-hidden" style={{ aspectRatio: "888 / 631" }}>
                  <div
                    className="flex h-full w-full"
                    style={{
                      transform: `translate3d(-${active * 100}%, 0, 0)`,
                      transition: reduced ? "none" : "transform 400ms cubic-bezier(0.22,1,0.36,1)",
                    }}
                  >
                    {TABS.map((tab, i) => (
                      <div key={tab.label} className="relative h-full w-full shrink-0">
                        <Image
                          src={tab.image}
                          alt={`ChessCurve AI classroom — ${tab.label}`}
                          fill
                          sizes="(min-width: 640px) 888px, 100vw"
                          priority={i === 0}
                          className="object-cover object-top"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
      {/* rails + bottom rule redrawn above the section's opaque planes and artwork */}
      <PageGrid chessboard={false} bottomRule className="z-10" mobileGutter />
    </section>
  );
}
