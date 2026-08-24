"use client";

import { useState } from "react";

const SEMESTERS = ["Semester 1", "Semester 2", "Semester 3", "Semester 4"];
const STATS = [
  { label: "Lessons", value: "12/48" },
  { label: "Assessment", value: "4/16" },
];
const PCT = 28;

/**
 * The real Figma ring is not a dashed/beaded stroke — it's a solid gray
 * donut track, with a solid purple wedge (shaped like a comma, not a plain
 * pie-slice) laid over its top-right quadrant, topped with a masked group of
 * 9 diagonal white-to-transparent streaks for a glossy highlight. These are
 * the exact exported Figma assets, layered exactly as Figma layers them.
 */
function ProgressRing({ pct }: { pct: number }) {
  return (
    <div className="relative h-[100px] w-[100px] shrink-0">
      <img src="/assets/ecosystem/cards/progress-track.svg" alt="" className="absolute inset-0 h-full w-full" />
      <img
        src="/assets/ecosystem/cards/progress-ellipse2.svg"
        alt=""
        className="absolute right-0 top-0 h-[49.77%] w-[49.77%]"
      />
      <img src="/assets/ecosystem/cards/progress-arc.svg" alt="" className="absolute inset-0 h-full w-full" />
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-[13px] font-bold text-[#00063d]">{pct}%</span>
        <span className="text-[7.6px] text-[#666a8b]">Completed.</span>
      </div>
    </div>
  );
}

function LessonsIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <path d="M4 4.5A1.5 1.5 0 015.5 3H12v18H5.5A1.5 1.5 0 014 19.5v-15z" stroke="#9c33ff" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M20 4.5A1.5 1.5 0 0018.5 3H12v18h6.5a1.5 1.5 0 001.5-1.5v-15z" stroke="#9c33ff" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}

function AssessmentIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke="#22c55e" strokeWidth="1.6" />
      <path d="M8.5 12.5l2.3 2.3 4.7-4.9" stroke="#22c55e" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function GraduationCard() {
  const [active, setActive] = useState(0);

  return (
    <div className="relative h-[314px] overflow-hidden bg-white">
      {/* exact Figma shape: a circle (size 376×376), not an oval — left 8px, top -159px */}
      <div className="absolute left-2 -top-[159px] h-[376px] w-[376px] rounded-full border border-navy bg-[#45d198] transition-transform duration-500 group-hover:scale-110" />

      {/* white panel — exact Figma placement: left 40px, width 312px (of the 392px card) */}
      <div className="absolute left-10 right-10 top-6 overflow-hidden rounded-2xl border border-line bg-white shadow-lg">
        <div className="p-4 pb-3">
          <p className="text-[9px] font-medium uppercase tracking-wide" style={{ color: "#4d5177" }}>
            Semester journey
          </p>
          <div className="mt-2 flex gap-1.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {SEMESTERS.map((s, i) => (
              <button
                key={s}
                onClick={() => setActive(i)}
                className={`shrink-0 whitespace-nowrap rounded-[5px] px-2 py-1.5 text-[10px] font-semibold transition-colors ${
                  i === active ? "bg-[#9c33ff] text-white shadow-sm" : "border border-line text-navy hover:bg-paper-muted"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="h-px w-full bg-line" />

        <div className="bg-[#f5f5f5] p-4">
          <p className="text-[9px] font-medium uppercase tracking-wide" style={{ color: "#4d5177" }}>
            Semester 1
          </p>
          <p className="text-sm font-medium text-navy">Beginner</p>
          <div className="mt-3 flex items-center gap-4 rounded-xl border border-line bg-white p-3">
            <ProgressRing pct={PCT} />
            <div className="flex flex-1 flex-col gap-2.5">
              {STATS.map((s) => (
                <div key={s.label} className="flex items-center gap-2">
                  {s.label === "Lessons" ? <LessonsIcon /> : <AssessmentIcon />}
                  <div className="flex flex-col leading-tight">
                    <span className="text-[9px]" style={{ color: "#80839e" }}>
                      {s.label}
                    </span>
                    <span className="text-[13px] font-medium text-navy">{s.value}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Figma places this mascot bleeding off the card's right edge (229+190px in a 392px card);
          that's harmless on Figma's own canvas but clips harshly against this card's white
          overflow-hidden boundary, so it's pulled in slightly to sit fully in frame. */}
      <img
        src="/assets/ecosystem/cards/mascots/graduation-bot.png"
        alt=""
        className="pointer-events-none absolute left-[62%] top-[58%] z-10 w-[34%] object-contain drop-shadow-lg transition-transform duration-300 group-hover:-translate-y-1"
      />
    </div>
  );
}
