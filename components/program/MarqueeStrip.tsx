"use client";

import React from "react";
import PageGrid from "../PageGrid";

const MARQUEE_ITEMS = [
  {
    icon: (
      <svg className="size-5 text-[#9c33ff]" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 4h5v8l-2.5-1.5L6 12V4zm0 16V14h12v6H6zm12-8h-5V4h5v8z" />
      </svg>
    ),
    label: "Semester Books",
    textColor: "text-[#0b0b0b]",
  },
  {
    icon: (
      <svg className="size-5 text-[#1b38f5]" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2a2 2 0 0 1 2 2c0 .74-.4 1.38-1 1.72V7h4a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3v-8a3 3 0 0 1 3-3h4V5.72A2 2 0 0 1 10 4a2 2 0 0 1 2-2zm-4 9a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm8 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm-6 5h4a1 1 0 0 1 0 2h-4a1 1 0 0 1 0-2z" />
      </svg>
    ),
    label: "AI Reports",
    textColor: "text-[#0b0b0b]",
  },
  {
    icon: (
      <svg className="size-5 text-[#ff6800]" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3zm0 8.5L4.5 8 12 4l7.5 4L12 11.5zM5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z" />
      </svg>
    ),
    label: "GM-Designed Curriculum",
    textColor: "text-[#0b0b0b]",
  },
  {
    icon: (
      <svg className="size-5 text-[#059669]" viewBox="0 0 24 24" fill="currentColor">
        <path d="M5 4h14v2h2v5a4 4 0 0 1-4 4h-1.1A6 6 0 0 1 13 18.9V20h3v2H8v-2h3v-1.1A6 6 0 0 1 8.1 15H7a4 4 0 0 1-4-4V6h2V4zm0 4H4v3a2 2 0 0 0 2 2h1V8H5zm14 0h-2v5h1a2 2 0 0 0 2-2V8h-1z" />
      </svg>
    ),
    label: "Tournaments",
    textColor: "text-[#0b0b0b]",
  },
  {
    icon: (
      <svg className="size-5 text-[#ec1380]" viewBox="0 0 24 24" fill="currentColor">
        <path d="M3 3h18a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1h-8v2h4v2H7v-2h4v-2H3a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm1 2v9h16V5H4zm8 1.2a1.6 1.6 0 1 1 0 3.2 1.6 1.6 0 0 1 0-3.2zM9 13c0-1.6 1.4-2.4 3-2.4s3 .8 3 2.4H9z" />
      </svg>
    ),
    label: "Masterclasses",
    textColor: "text-[#0b0b0b]",
  },
];

/* Figma: the landing page's segmented chip row — alternating transparent
   (top + bottom rule) and #f5f5f5 (full border) cells, 15px label, 20px colour
   icon — hard-clipped at the column rails (no edge fade on this page). */
export default function MarqueeStrip() {
  // four copies of the five items: the track slides half (-50% = ten cells,
  // an even count) per loop, so the alternating cell fills never jump at the seam
  const loop = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <section className="relative bg-[#fcfcfc] py-6">
      <PageGrid chessboard={false} bottomRule mobileGutter />

      <div className="relative mx-auto w-full max-w-[1328px] overflow-hidden px-2 lg:w-[87.8%] lg:px-6">
        <div className="overflow-hidden">
          <div className="flex w-max animate-marquee items-stretch">
            {loop.map((item, idx) => (
              <span
                key={idx}
                className={`flex shrink-0 items-center gap-1.5 whitespace-nowrap px-4 py-3 text-[15px] leading-5 tracking-[-0.15px] text-[#0b0b0b] ${
                  idx % 2 === 0 ? "border-y border-[#e6e6e6]" : "border border-[#e6e6e6] bg-[#f5f5f5]"
                }`}
              >
                <span className="shrink-0">{item.icon}</span>
                {item.label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
