"use client";

import { useState } from "react";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
const SCORES = [40, 52, 75, 60, 68, 82];
const STATS = [
  { label: "Played", value: 64 },
  { label: "Won", value: 41 },
  { label: "Lost", value: 18 },
  { label: "Draw", value: 5 },
];

function scorePath(scores: number[], w: number, h: number) {
  const step = w / (scores.length - 1);
  return scores.map((s, i) => `${i === 0 ? "M" : "L"}${i * step},${h - (s / 100) * h}`).join(" ");
}

export default function ParentCard() {
  const [hover, setHover] = useState(2);
  const chartW = 200;
  const chartH = 90;

  return (
    <div className="relative h-[314px] overflow-hidden bg-white">
      {/* decorative blob peeking from the top-right, matching the other ecosystem cards */}
      <div className="pointer-events-none absolute -right-12 -top-16 h-52 w-52 rounded-[45%_55%_58%_42%/52%_46%_54%_48%] bg-[#ec1380] transition-transform duration-500 group-hover:scale-110" />

      {/* chart panel — exact Figma placement: left 3%, top 5.4%, width 39.5%, height 88.8% */}
      <div className="absolute left-[3%] top-[5.4%] flex h-[88.8%] w-[39.5%] min-w-[220px] flex-col gap-3 rounded-2xl border border-line bg-white p-3 shadow-lg">
        <p className="text-xs font-semibold text-ink">Overall Learning Score Trend</p>
        <svg width="100%" height={chartH + 20} viewBox={`0 0 ${chartW} ${chartH + 20}`} className="overflow-visible" preserveAspectRatio="none">
          {[0, 0.25, 0.5, 0.75, 1].map((f) => (
            <line key={f} x1={0} y1={chartH * f} x2={chartW} y2={chartH * f} stroke="#eee" strokeWidth="1" />
          ))}
          <line
            x1={(chartW / (SCORES.length - 1)) * hover}
            y1={0}
            x2={(chartW / (SCORES.length - 1)) * hover}
            y2={chartH}
            stroke="#eee"
            strokeWidth="1"
          />
          <path d={scorePath(SCORES, chartW, chartH)} fill="none" stroke="#3b82f6" strokeWidth="2" />
          <path
            d={`${scorePath(SCORES, chartW, chartH)} L${chartW},${chartH} L0,${chartH} Z`}
            fill="url(#scoreFade)"
            opacity={0.25}
          />
          <defs>
            <linearGradient id="scoreFade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#3b82f6" stopOpacity={0} />
            </linearGradient>
          </defs>
          {SCORES.map((s, i) => {
            const x = (chartW / (SCORES.length - 1)) * i;
            const y = chartH - (s / 100) * chartH;
            return (
              <circle
                key={i}
                cx={x}
                cy={y}
                r={hover === i ? 4 : 2.5}
                fill="#3b82f6"
                className="cursor-pointer transition-all"
                onMouseEnter={() => setHover(i)}
              />
            );
          })}
          {MONTHS.map((m, i) => (
            <text key={m} x={(chartW / (SCORES.length - 1)) * i} y={chartH + 15} fontSize="8" textAnchor="middle" fill="#80839e">
              {m}
            </text>
          ))}
        </svg>
        <div className="rounded-lg border border-line bg-paper-muted px-2.5 py-1.5 text-[10px]">
          <span className="font-semibold text-navy">March 2026</span>
          <span className="ml-2 text-ink-soft">Learning Score {SCORES[hover]}%</span>
        </div>
      </div>

      {/* main video photo — left 47.1%, top 7.6%, width 46.1%, height 68.2%.
          Figma uses two distinct photos here (image 2566 vs Frame2147235273), not one reused. */}
      <div className="absolute left-[47.1%] top-[7.6%] h-[68.2%] w-[46.1%] min-w-[240px] overflow-hidden rounded-xl bg-[#656565]">
        <img src="/assets/ecosystem/cards/parent-video-main.webp" alt="" className="h-full w-full object-cover" />
      </div>

      {/* Sarah PiP thumbnail — right 3%, top 56.4%, width 15.4%, height 28% */}
      <div className="absolute right-[3%] top-[56.4%] h-[28%] w-[15.4%] min-w-[90px] overflow-hidden rounded-lg border-2 border-white shadow-lg">
        <img src="/assets/ecosystem/cards/parent-video-sarah.webp" alt="" className="h-full w-full object-cover" />
        <span className="absolute bottom-1 left-1 text-[9px] font-medium text-white drop-shadow">Sarah</span>
        <span className="absolute right-1 top-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-blue-500 text-white">
          <svg width="7" height="7" viewBox="0 0 24 24" fill="none">
            <path d="M12 15a3 3 0 003-3V6a3 3 0 00-6 0v6a3 3 0 003 3z" fill="currentColor" />
          </svg>
        </span>
      </div>

      {/* Bullet stats card overlapping the photo's bottom-left — left 44.1%, top 63.1%, width 35.8% */}
      <div className="absolute left-[44.1%] top-[63.1%] w-[35.8%] min-w-[210px] rounded-xl border border-line bg-white p-2.5 shadow-lg">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-xs font-semibold text-ink">
            <span className="flex h-5 w-5 items-center justify-center rounded-md bg-purple-soft text-purple">
              <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l9 5v10l-9 5-9-5V7l9-5z" />
              </svg>
            </span>
            Bullet
          </span>
          <span className="rounded border border-line px-1.5 py-0.5 text-[10px] font-semibold text-ink">1652</span>
        </div>
        <div className="mt-2 flex gap-1.5">
          {STATS.map((s) => (
            <div key={s.label} className="flex flex-1 flex-col items-start gap-0.5 rounded-lg bg-paper-muted px-2 py-1.5 transition-colors hover:bg-orange/10">
              <p className="text-[8px] text-ink-faint">{s.label}</p>
              <p className="text-[10px] font-semibold text-navy">{s.value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
