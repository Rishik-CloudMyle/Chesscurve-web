"use client";

import { useState } from "react";
import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";

/* Figma "Journey section" / AI classroom (node 863:3315) + its five tab
   states. Eyebrow + 48px headline + description, a pill tab switcher, and a
   browser-framed dashboard mockup that swaps with the active tab. */

const TABS = [
  { label: "Dashboard", image: "/assets/ai-classroom/tabs/dashboard.png" },
  { label: "Session", image: "/assets/ai-classroom/tabs/session.png" },
  { label: "Chat Module", image: "/assets/ai-classroom/tabs/chat-module.png" },
  { label: "AI Reports", image: "/assets/ai-classroom/tabs/ai-reports.png" },
  { label: "Gamezone", image: "/assets/ai-classroom/tabs/game-zone.png" },
  { label: "Puzzle zone", image: "/assets/ai-classroom/tabs/puzzle-zone.png" },
];

const SHEEN =
  "linear-gradient(180deg,rgba(255,255,255,0.2) 0%,rgba(255,255,255,0) 100%),linear-gradient(90deg,#9c33ff,#9c33ff)";

export default function AIClassroom() {
  const [active, setActive] = useState(0);

  return (
    <section id="ai-classroom" className="relative overflow-hidden bg-[#fcfcfc]">
      <PageGrid chessboard={false} bottomRule />

      <div className="relative mx-auto w-full max-w-[1328px] px-6">
        <div className="px-4 pt-4">
          {/* header */}
          <div className="flex flex-col items-center pb-8 pt-16">
            <Reveal className="flex w-full max-w-[572px] flex-col items-center gap-5 px-10 text-center">
              <span className="inline-flex items-center rounded-[120px] border border-[#e5e5e5] bg-white px-4 py-1.5 drop-shadow-[0px_48px_6.5px_rgba(0,0,0,0),0px_31px_6px_rgba(0,0,0,0.01),0px_17px_5px_rgba(0,0,0,0.03),0px_8px_4px_rgba(0,0,0,0.04),0px_2px_2px_rgba(0,0,0,0.05)]">
                <span className="text-[15px] leading-5 text-[#00063d]">Power AI Classroom</span>
              </span>

              <div className="flex flex-col items-center gap-4">
                <h2 className="flex flex-col whitespace-nowrap text-[48px] leading-[1.1]">
                  <span className="font-medium tracking-[-1.44px] text-[#00063d]">The most advanced</span>
                  <span
                    className="bg-[linear-gradient(109deg,#ff8633_5%,#ff6800_96%)] bg-clip-text italic tracking-[-0.96px] text-transparent"
                    style={{ fontFamily: "var(--font-dm-serif), Georgia, serif" }}
                  >
                    AI digital chess classroom.
                  </span>
                </h2>
                <p className="text-[18px] leading-7 tracking-[-0.18px] text-[#4d5177]">
                  Dashboard. Analytics. Homework. Parent view. Tournament pathway. All in one alive,
                  floating workspace.
                </p>
              </div>
            </Reveal>
          </div>

          {/* tabs + mockup */}
          <Reveal delay={0.1} className="flex w-full flex-col items-center gap-5 overflow-hidden">
            <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-[120px] border border-[#e5e5e5] bg-white p-1 drop-shadow-[0px_48px_6.5px_rgba(0,0,0,0),0px_31px_6px_rgba(0,0,0,0.01),0px_17px_5px_rgba(0,0,0,0.03),0px_8px_4px_rgba(0,0,0,0.04),0px_2px_2px_rgba(0,0,0,0.05)]">
              {TABS.map((tab, i) => (
                <button
                  key={tab.label}
                  type="button"
                  onClick={() => setActive(i)}
                  className={`whitespace-nowrap px-3 py-1.5 text-[14px] font-medium leading-5 transition-colors ${
                    i === active
                      ? "rounded-[120px] border border-white/[0.12] text-white shadow-[0px_1px_2px_0px_rgba(14,18,27,0.24),0px_0px_0px_1px_#9c33ff]"
                      : "rounded-[10px] text-[#80839e] hover:text-[#00063d]"
                  }`}
                  style={i === active ? { backgroundImage: SHEEN } : undefined}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="relative w-full" style={{ aspectRatio: "1280 / 560" }}>
              <img
                src="/assets/ai-classroom/deco/blob-left.svg"
                alt=""
                aria-hidden
                className="pointer-events-none absolute -rotate-[18.7deg]"
                style={{ left: "1%", top: "-6%", width: "22%" }}
              />
              <img
                src="/assets/ai-classroom/deco/blob-right.svg"
                alt=""
                aria-hidden
                className="pointer-events-none absolute"
                style={{ left: "74.1%", top: "18.75%", width: "18%" }}
              />
              <img
                src="/assets/ai-classroom/deco/star-small.svg"
                alt=""
                aria-hidden
                className="pointer-events-none absolute"
                style={{ left: "12.6%", top: "50%", width: "4.9%" }}
              />

              {/* browser-framed mockup */}
              <div className="absolute left-1/2 top-[24px] flex w-full max-w-[888px] -translate-x-1/2 flex-col overflow-hidden rounded-[12px] border border-[#e5e5e5] bg-white shadow-[0px_24px_48px_-16px_rgba(0,0,0,0.18)]">
                <div className="flex items-center gap-3 border-b border-[#e5e5e5] bg-white/60 px-3 py-2 backdrop-blur">
                  <span className="flex gap-1.5">
                    <span className="size-2 rounded-full border border-[#c7493e] bg-[#ee6a5f]" />
                    <span className="size-2 rounded-full border border-[#cd9b35] bg-[#f4be50]" />
                    <span className="size-2 rounded-full border border-[#16a34a] bg-[#22c55e]" />
                  </span>
                  <span className="flex flex-1 items-center rounded-[3px] bg-[#f2f2f2] px-2 py-1 text-[8px] tracking-[-0.08px] text-[#4c4c4c]">
                    www.chesscurve.com/dashboard
                  </span>
                </div>
                <img
                  key={TABS[active].image}
                  src={TABS[active].image}
                  alt={`ChessCurve AI classroom — ${TABS[active].label}`}
                  className="w-full animate-[card-in_0.35s_ease-out]"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
