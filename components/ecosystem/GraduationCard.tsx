"use client";

import { useState } from "react";

const SEMESTERS = ["Semester 1", "Semester 2", "Semester 3", "Semester 4"];
const STATS = [
  { label: "Lessons", value: "12/48", pct: 28 },
  { label: "Assessment", value: "4/16", pct: 28 },
];

function ProgressRing({ pct }: { pct: number }) {
  const r = 26;
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" className="shrink-0">
      <circle cx="32" cy="32" r={r} fill="none" stroke="#ececec" strokeWidth="6" />
      <circle
        cx="32"
        cy="32"
        r={r}
        fill="none"
        stroke="#9c33ff"
        strokeWidth="6"
        strokeLinecap="round"
        strokeDasharray="3.2 4.4"
        pathLength={100}
        strokeDashoffset={100 - pct}
        transform="rotate(-90 32 32)"
        style={{ transition: "stroke-dashoffset 0.4s" }}
      />
      <text x="32" y="30" textAnchor="middle" fontSize="12" fontWeight="700" fill="#00063d">
        {pct}%
      </text>
      <text x="32" y="41" textAnchor="middle" fontSize="6.5" fill="#80839e">
        Completed.
      </text>
    </svg>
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
      <div className="absolute -right-12 -top-20 h-52 w-52 rounded-full border border-navy bg-[#45d198] transition-transform duration-500 group-hover:scale-110" />

      <div className="absolute left-4 right-4 top-6 overflow-hidden rounded-2xl border border-line bg-white shadow-lg">
        <div className="p-4 pb-3">
          <p className="text-[9px] font-medium uppercase tracking-wide text-ink-soft">Semester journey</p>
          <div className="mt-2 flex gap-1.5">
            {SEMESTERS.map((s, i) => (
              <button
                key={s}
                onClick={() => setActive(i)}
                className={`rounded-full px-2.5 py-1.5 text-[10px] font-semibold transition-colors ${
                  i === active ? "bg-[#9c33ff] text-white shadow-sm" : "border border-line text-navy hover:bg-paper-muted"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
        <div className="bg-[#f5f5f5] p-4">
          <p className="text-[9px] font-medium uppercase tracking-wide text-ink-soft">Semester 1</p>
          <p className="text-sm font-medium text-navy">Beginner</p>
          <div className="mt-3 flex items-center gap-4 rounded-xl border border-line bg-white p-3">
            <ProgressRing pct={STATS[0].pct} />
            <div className="flex flex-1 flex-col gap-2.5">
              {STATS.map((s) => (
                <div key={s.label} className="flex items-center gap-2">
                  {s.label === "Lessons" ? <LessonsIcon /> : <AssessmentIcon />}
                  <div className="flex flex-col leading-tight">
                    <span className="text-[9px] text-ink-faint">{s.label}</span>
                    <span className="text-xs font-medium text-navy">{s.value}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* exact Figma mascot asset — sized/positioned to match Figma exactly (58.4% left, 50% top, 48.5% wide) */}
      <img
        src="/assets/ecosystem/cards/mascots/graduation-bot.png"
        alt=""
        className="pointer-events-none absolute left-[58.4%] top-1/2 z-10 w-[48.5%] object-contain drop-shadow-lg transition-transform duration-300 group-hover:-translate-y-1"
      />
    </div>
  );
}
