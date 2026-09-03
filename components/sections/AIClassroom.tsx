"use client";

import { useEffect, useState } from "react";
import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";
import SectionEyebrow from "../SectionEyebrow";

/* Figma "Modules section" (node 5317:6617): eyebrow + 48px two-tone headline +
   description, a pill tab switcher (auto-advancing every 3s) and a
   browser-framed dashboard mockup that swaps with the active tab, flanked by
   the podium chess pieces and the green/orange blobs + starburst. */

const TABS = [
  { label: "Dashboard", image: "/assets/ai-classroom/tabs/dashboard.png" },
  { label: "Session", image: "/assets/ai-classroom/tabs/session.png" },
  { label: "Chat Module", image: "/assets/ai-classroom/tabs/chat-module.png" },
  { label: "AI Reports", image: "/assets/ai-classroom/tabs/ai-reports.png" },
  { label: "Game zone", image: "/assets/ai-classroom/tabs/game-zone.png" },
  { label: "Puzzle zone", image: "/assets/ai-classroom/tabs/puzzle-zone.png" },
];

const AUTO_MS = 3000;

const SHEEN =
  "linear-gradient(180deg,rgba(255,255,255,0.2) 0%,rgba(255,255,255,0) 100%),linear-gradient(90deg,#9c33ff,#9c33ff)";

/* A single podium + chess piece, positioned against the 1280×560 stage.
   Sizes/offsets are % of the 1280×560 stage, matching Figma's staggered row. */
function PodiumPiece({
  src,
  left,
  right,
  pieceH,
  podiumH = 0,
}: {
  src: string;
  left?: number;
  right?: number;
  pieceH: number;
  podiumH?: number;
}) {
  const W = 5.2; // piece column width, % of stage
  const P = 3.8; // podium width, % of stage (narrower, centred under the piece)
  const anchor = (w: number) => ({
    left: left !== undefined ? `${left + (W - w) / 2}%` : undefined,
    right: right !== undefined ? `${right + (W - w) / 2}%` : undefined,
    width: `${w}%`,
  });
  return (
    <>
      {podiumH > 0 && (
        <div
          className="absolute bottom-0 rounded-t-[2px] border-t border-white/70"
          style={{
            ...anchor(P),
            height: `${podiumH}%`,
            backgroundImage: "linear-gradient(to left, #dcdcdc 0%, #f2f2f2 55%)",
          }}
        />
      )}
      <div className="absolute" style={{ ...anchor(W), bottom: `${podiumH}%`, height: `${pieceH}%` }}>
        <img src={src} alt="" className="h-full w-full object-contain object-bottom" />
      </div>
    </>
  );
}

export default function AIClassroom() {
  const [active, setActive] = useState(0);

  // auto-advance the tab every 3s; a manual click re-seeds the same 3s window.
  useEffect(() => {
    const id = setInterval(() => setActive((a) => (a + 1) % TABS.length), AUTO_MS);
    return () => clearInterval(id);
  }, [active]);

  return (
    <section id="ai-classroom" className="relative overflow-hidden bg-[#fcfcfc]">
      <PageGrid chessboard={false} bottomRule />

      <div className="relative mx-auto w-full max-w-[1328px] px-6">
        <div className="flex flex-col items-center gap-14 pt-12 sm:pt-16">
          {/* header */}
          <Reveal className="flex w-full max-w-[600px] flex-col items-center gap-5 px-2 text-center sm:px-10">
            <SectionEyebrow tone="purple">Power AI classroom</SectionEyebrow>

            <div className="flex flex-col items-center gap-4">
              <h2 className="flex flex-col text-[30px] leading-[1.15] sm:text-[40px] lg:text-[48px] lg:leading-[54px]">
                <span className="font-medium tracking-[-1.44px] text-[#0b0b0b]">The most advanced</span>
                <span
                  className="bg-[linear-gradient(134deg,#ff8633_0%,#ff6800_100%)] bg-clip-text italic tracking-[-1.44px] text-transparent"
                  style={{ fontFamily: "var(--font-dm-serif), Georgia, serif" }}
                >
                  AI digital chess classroom.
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
            <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-[120px] border border-[#e6e6e6] bg-white p-1 drop-shadow-[0px_31px_6px_rgba(0,0,0,0.01),0px_17px_5px_rgba(0,0,0,0.03),0px_8px_4px_rgba(0,0,0,0.04),0px_2px_2px_rgba(0,0,0,0.05)]">
              {TABS.map((tab, i) => (
                <button
                  key={tab.label}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-pressed={i === active}
                  className={`whitespace-nowrap px-3 py-1.5 text-[14px] font-medium leading-5 transition-colors ${
                    i === active
                      ? "rounded-[120px] border border-white/[0.12] text-white shadow-[0px_1px_2px_0px_rgba(14,18,27,0.24),0px_0px_0px_1px_#9c33ff]"
                      : "rounded-[10px] text-[#535353] hover:text-[#0b0b0b]"
                  }`}
                  style={i === active ? { backgroundImage: SHEEN } : undefined}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* 1280 × 560 stage */}
            <div className="relative w-full overflow-hidden sm:aspect-[1280/560]">
              {/* blobs + starburst */}
              <img
                src="/assets/ai-classroom/deco/blob-left.svg"
                alt=""
                aria-hidden
                className="pointer-events-none absolute hidden -rotate-[18.7deg] sm:block"
                style={{ left: "5%", top: "-4.5%", width: "22.4%" }}
              />
              <img
                src="/assets/ai-classroom/deco/blob-right.svg"
                alt=""
                aria-hidden
                className="pointer-events-none absolute hidden sm:block"
                style={{ left: "74.1%", top: "18.75%", width: "18%" }}
              />
              <img
                src="/assets/ai-classroom/deco/star-small.svg"
                alt=""
                aria-hidden
                className="pointer-events-none absolute hidden sm:block"
                style={{ left: "12.6%", top: "50%", width: "4.9%" }}
              />

              {/* podium chess pieces — staggered row, back piece tallest (Figma) */}
              <div className="pointer-events-none absolute inset-0 hidden sm:block" aria-hidden>
                <PodiumPiece src="/assets/hero/pieces/left-a.png" left={0} pieceH={26} podiumH={16.5} />
                <PodiumPiece src="/assets/hero/pieces/left-b.png" left={4.2} pieceH={22} podiumH={9.5} />
                <PodiumPiece src="/assets/hero/pieces/left-c.png" left={8} pieceH={19} />
                <PodiumPiece src="/assets/hero/pieces/right-d.png" right={0} pieceH={27} podiumH={16.5} />
                <PodiumPiece src="/assets/hero/pieces/right-e.png" right={4.2} pieceH={20} podiumH={9.5} />
                <PodiumPiece src="/assets/hero/pieces/right-f.png" right={8} pieceH={15} />
              </div>

              {/* browser-framed mockup */}
              <div className="relative mx-auto mt-6 flex w-full max-w-[888px] flex-col overflow-hidden rounded-[12px] border border-[#e6e6e6] bg-white shadow-[0px_24px_48px_-16px_rgba(0,0,0,0.18)] sm:absolute sm:left-[15.3%] sm:top-[24px] sm:mx-0 sm:mt-0 sm:w-[69.4%]">
                <div className="flex items-center gap-3 border-b border-[#e6e6e6] bg-white/60 px-3 py-2 backdrop-blur">
                  <span className="flex gap-1.5">
                    <span className="size-2 rounded-full border border-[#c7493e] bg-[#ee6a5f]" />
                    <span className="size-2 rounded-full border border-[#cd9b35] bg-[#f4be50]" />
                    <span className="size-2 rounded-full border border-[#16a34a] bg-[#22c55e]" />
                  </span>
                  <span className="flex flex-1 items-center rounded-[3px] bg-[#f2f2f2] px-2 py-1 text-[8px] tracking-[-0.08px] text-[#4c4c4c]">
                    www.chesscurve.com/dashboard
                  </span>
                </div>
                {/* all six screenshots mount once and crossfade — no re-fetch
                    or decode stall when the tab auto-advances. */}
                <div className="relative w-full" style={{ aspectRatio: "888 / 499" }}>
                  {TABS.map((tab, i) => (
                    <img
                      key={tab.label}
                      src={tab.image}
                      alt={`ChessCurve AI classroom — ${tab.label}`}
                      decoding="async"
                      loading={i === 0 ? "eager" : "lazy"}
                      className="absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-500 ease-out"
                      style={{ opacity: i === active ? 1 : 0 }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
