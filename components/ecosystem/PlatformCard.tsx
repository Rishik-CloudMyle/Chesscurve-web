"use client";

import { useState } from "react";

const TABS = ["Games", "Statistics", "Tournament", "Puzzle", "Friends", "Achievements"];

const STATS = [
  { label: "Overall Rating", value: "2,148", bg: "#fdf5cf", emoji: "🌟" },
  { label: "Rapid Rating", value: "2145", bg: "#fbe4ee", emoji: "🐰" },
  { label: "Blitz Rating", value: "2032", bg: "#ffe3cc", emoji: "🍓" },
  { label: "Bullet Rating", value: "1945", bg: "#f0f0f0", emoji: "🏳️" },
  { label: "Puzzle Rating", value: "2215", bg: "#e5f0ff", emoji: "🧩" },
  { label: "Peak Rating", value: "2182", bg: "#e5f0ff", emoji: "♟️" },
];

export default function PlatformCard() {
  const [active, setActive] = useState(0);

  return (
    <div className="relative h-[314px] overflow-hidden bg-white">
      <div className="absolute -left-16 -top-12 h-56 w-56 rounded-[45%_55%_58%_42%/52%_46%_54%_48%] border border-navy bg-[#f584bd] transition-transform duration-500 group-hover:scale-110" />

      {/* Figma: the mock panel is wider than the card and anchored at the left,
          so its right column peeks past the card edge (node 5317:5665). */}
      <div className="absolute left-6 top-5 flex w-[calc(100%+44px)] gap-4 rounded-2xl border border-line bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_20px_40px_-16px_rgba(0,0,0,0.16)]">
        <div className="flex w-[120px] shrink-0 flex-col gap-2">
          <div className="h-[110px] w-full overflow-hidden rounded-xl bg-paper-muted">
            <img src="/assets/ecosystem/cards/aarav-patel.png" alt="" className="h-full w-full object-cover object-top" />
          </div>
          <div className="flex items-center gap-1">
            <span className="text-xs font-semibold text-navy">Aarav Patel</span>
            <span className="rounded bg-purple-soft px-1 py-0.5 text-[9px] font-semibold text-purple">GM</span>
          </div>
          <span className="w-fit rounded-full border border-line px-2 py-0.5 text-[9px] text-ink-faint">@aaravpatel</span>
        </div>

        <div className="flex flex-1 flex-col gap-2.5 overflow-hidden">
          <div className="flex flex-wrap gap-1">
            {TABS.map((t, i) => (
              <button
                key={t}
                onClick={() => setActive(i)}
                className={`rounded-md px-2 py-1 text-[9px] font-medium transition-colors ${
                  i === active ? "bg-orange text-white shadow-sm" : "border border-line text-navy hover:bg-paper-muted"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-2">
            {STATS.map((s, i) => (
              <div
                key={s.label}
                className={`relative flex flex-col items-center justify-center gap-1.5 overflow-hidden rounded-xl border border-line py-3 text-center transition-all hover:-translate-y-0.5 hover:border-orange/40 hover:shadow-sm ${
                  i === 0
                    ? "z-10 -translate-y-1 border-orange/30 bg-white shadow-[0_16px_28px_-8px_rgba(0,0,0,0.18)]"
                    : ""
                }`}
                style={{
                  backgroundImage:
                    "linear-gradient(#0000000a 1px, transparent 1px), linear-gradient(90deg, #0000000a 1px, transparent 1px)",
                  backgroundSize: "8px 8px",
                }}
              >
                <span
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-base"
                  style={{ backgroundColor: s.bg }}
                >
                  {s.emoji}
                </span>
                <p className="text-[7px] font-medium uppercase tracking-wide text-ink-faint">{s.label}</p>
                <p className="text-xs font-bold text-ink">{s.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-b from-transparent to-white" />
    </div>
  );
}
