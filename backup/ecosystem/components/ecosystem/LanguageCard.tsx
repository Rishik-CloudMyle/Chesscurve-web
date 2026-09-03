"use client";

import { useState } from "react";

const LANGUAGES = [
  { name: "English", flag: "/assets/ecosystem/cards/flag-english.png" },
  { name: "Telugu", flag: "/assets/ecosystem/cards/flag-telugu.png" },
  { name: "Hindi", flag: "/assets/ecosystem/cards/flag-hindi.png" },
  { name: "Tamil", flag: "/assets/ecosystem/cards/flag-tamil.png" },
  { name: "Kannada", flag: "/assets/ecosystem/cards/flag-kannada.png" },
  { name: "Malayalam", flag: "/assets/ecosystem/cards/flag-malayalam.png" },
];

export default function LanguageCard() {
  const [selected, setSelected] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <div className="relative flex h-[314px] items-center overflow-hidden bg-white px-6">
      <img
        src="/assets/ecosystem/cards/blobs/language-blob.svg"
        alt=""
        className="pointer-events-none absolute -right-6 -top-8 h-32 w-32 transition-transform duration-500 group-hover:scale-110"
      />
      <div className="relative w-full">
        <p className="text-[9px] font-medium uppercase tracking-wide text-ink-soft">Learn in your languages</p>
        <div className="mt-3 grid grid-cols-3 gap-2.5">
          {LANGUAGES.map((l, i) => {
            const active = i === selected || i === hovered;
            return (
              <button
                key={l.name}
                onClick={() => setSelected(i)}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                className={`relative flex flex-col items-center gap-1.5 rounded-xl border bg-white p-2.5 shadow-sm transition-all duration-150 hover:-translate-y-1 hover:shadow-md ${
                  active ? "border-purple" : "border-line"
                }`}
              >
                {i === selected && (
                  <span className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-purple text-white shadow-sm">
                    <svg width="9" height="9" viewBox="0 0 24 24" fill="none">
                      <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                )}
                <img src={l.flag} alt="" className="h-10 w-auto" />
                <span className="text-xs text-navy">{l.name}</span>
              </button>
            );
          })}
        </div>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-white" />
    </div>
  );
}
