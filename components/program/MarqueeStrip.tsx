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
        <path d="M12 2l2.4 7.4h7.6l-6.1 4.5 2.3 7.1L12 16.5 5.8 21l2.3-7.1-6.1-4.5h7.6z" />
      </svg>
    ),
    label: "Masterclasses",
    textColor: "text-[#0b0b0b]",
  },
  {
    icon: (
      <svg className="size-5 text-[#0284c7]" viewBox="0 0 24 24" fill="currentColor">
        <path d="M9 21c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9v1zm3-19C8.14 2 5 5.14 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.86-3.14-7-7-7zm2.85 11.1l-.85.6V16h-4v-2.3l-.85-.6A4.997 4.997 0 0 1 7 9c0-2.76 2.24-5 5-5s5 2.24 5 5c0 1.63-.8 3.16-2.15 4.1z" />
      </svg>
    ),
    label: "Doubt Clearing",
    textColor: "text-[#0b0b0b]",
  },
  {
    icon: (
      <svg className="size-5 text-[#d97706]" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z" />
      </svg>
    ),
    label: "FIDE Rating",
    textColor: "text-[#0b0b0b]",
  },
  {
    icon: (
      <svg className="size-5 text-[#9c33ff]" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20 6h-2.18c.07-.44.18-.86.18-1.3C18 2.13 15.87 0 13.3 0c-1.4 0-2.5.62-3.22 1.58L9 3 7.92 1.58C7.2.62 6.1 0 4.7 0 2.13 0 0 2.13 0 4.7c0 .44.11.86.18 1.3H0c-1.1 0-2 .9-2 2v11c0 1.1.9 2 2 2h20c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-6.7-4c1.25 0 2.3 1.25 2.3 2.7 0 1.55-.85 2.3-2.3 2.3H13V4.7C13 3.25 14.05 2 15.3 2z" />
      </svg>
    ),
    label: "Welcome Kit",
    textColor: "text-[#0b0b0b]",
  },
];

export default function MarqueeStrip() {
  return (
    // Same frame as the landing marquee: rails continue through it and the
    // track is clipped to the shared 1328 column instead of running full-bleed.
    <section className="relative bg-[#fcfcfc] py-6">
      <PageGrid chessboard={false} bottomRule mobileGutter />

      <div
        className="relative mx-auto w-full max-w-[1328px] overflow-hidden px-2 lg:w-[87.8%] lg:px-6"
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0, #000 80px, #000 calc(100% - 80px), transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0, #000 80px, #000 calc(100% - 80px), transparent 100%)",
        }}
      >
        <div className="flex w-max animate-marquee items-center gap-4">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <div
              key={idx}
              className="flex items-center gap-2.5 rounded-[12px] border border-[#e5e7eb] bg-white px-4 py-2.5 shadow-[0px_2px_4px_rgba(0,0,0,0.02)] transition-transform hover:scale-105 hover:shadow-[0_4px_12px_rgba(0,0,0,0.06)]"
            >
              <span className="shrink-0">{item.icon}</span>
              <span className="whitespace-nowrap text-[14px] font-medium tracking-tight text-[#0b0b0b]">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}