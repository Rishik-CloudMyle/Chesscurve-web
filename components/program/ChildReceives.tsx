"use client";

import React from "react";
import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";
import { Container } from "../ui";

const DURING_JOURNEY = [
  { label: "Semester Digital Books", emoji: "📚" },
  { label: "Student ID Card", emoji: "🪪" },
  { label: "Advanced AI Platform", emoji: "🤖" },
  { label: "Dedicated Coach", emoji: "🏆" },
  { label: "Mid-Semester Certificates", emoji: "📜" },
  { label: "Weekly Tournaments", emoji: "⚔️" },
  { label: "Multi-Level Homework", emoji: "📝" },
  { label: "Monthly Parent-Teacher Meeting", emoji: "👨‍👩‍👧" },
  { label: "Monthly Masterclass", emoji: "🎓" },
  { label: "Strong Chess Community", emoji: "🤝" },
  { label: "And Much More...", emoji: "✨" },
];

const AFTER_GRADUATION = [
  { label: "Graduation Cap & Certificate", emoji: "🎓", highlight: false },
  { label: "Graduation Ceremony", emoji: "🎉", highlight: false },
  { label: "Life-time Live Passport", emoji: "🛂", highlight: false },
  { label: "FIDE Rating", emoji: "♟️", highlight: true },
  { label: "Tournament Experience", emoji: "🏅", highlight: false },
  { label: "Promotion Opportunities", emoji: "📈", highlight: false },
  { label: "Free Masterclasses", emoji: "🎯", highlight: false },
  { label: "Mentorship for Lifetime", emoji: "💡", highlight: false },
  { label: "Access to CC Content Lifetime", emoji: "♾️", highlight: false },
  { label: "Free Entry for 4 National/International Tournaments", emoji: "🌍", highlight: false },
];

export default function ChildReceives() {
  return (
    <section className="relative bg-[#fcfcfc]">
      <PageGrid chessboard={false} bottomRule mobileGutter />

      {/* Inset #f5f5f5 panel between the column rails, same as the landing Programs section */}
      <Container className="relative" mobileGutter>
        <div className="p-2 lg:p-4">
          <div className="relative overflow-hidden bg-[#f5f5f5] px-2 py-12 lg:p-16">
            {/* Section Header */}
            <Reveal className="mx-auto flex max-w-[760px] flex-col items-center gap-4 text-center px-4 mb-12 sm:mb-16">
              <div className="inline-flex items-center rounded-full bg-[#1b38f5] px-4 py-1.5 shadow-[0px_4px_16px_rgba(27,56,245,0.3)]">
                <span className="text-[13px] font-semibold text-white">What Does Your Child Receive?</span>
              </div>

              <h2 className="flex flex-col text-[34px] font-medium leading-[1.12] tracking-[-1px] text-[#0b0b0b] sm:text-[46px] lg:text-[54px] lg:leading-[1.1]">
                <span>It is Much More than a</span>
                <span
                  className="bg-[linear-gradient(135deg,#ff8633_0%,#ff6800_100%)] bg-clip-text italic text-transparent font-normal"
                  style={{ fontFamily: "var(--font-dm-serif), Georgia, serif" }}
                >
                  Weekly Chess Class.
                </span>
              </h2>

              <p className="max-w-[600px] text-[15px] leading-7 tracking-[-0.15px] text-[#535353] sm:text-[17px]">
                The value starts on day one and continues long after the final semester examination.
              </p>
            </Reveal>

            {/* 2 Side-by-Side Cards */}
            <div className="mx-auto grid w-full max-w-[1140px] grid-cols-1 gap-6 lg:grid-cols-2">
              {/* Card 1: Blue Card (DURING THE JOURNEY) */}
              <Reveal className="relative overflow-hidden rounded-[24px] bg-[#335cff] p-6 text-white shadow-[0px_20px_48px_-15px_rgba(51,92,255,0.4)] sm:p-8">
                {/* Decorative blobs */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-[#1e44e2] opacity-60 blur-[3px]"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute -left-10 -bottom-10 size-40 rounded-full bg-[#2449d8] opacity-40 blur-[2px]"
                />

                {/* Pill Badge */}
                <div className="relative z-10 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 shadow-sm">
                  <span className="flex size-5 items-center justify-center rounded-full bg-[#335cff] text-white">
                    <svg className="size-3" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
                    </svg>
                  </span>
                  <span className="text-[12px] font-bold tracking-wider text-[#335cff]">DURING THE JOURNEY</span>
                </div>

                {/* Title & Desc */}
                <div className="relative z-10 mt-5 mb-6">
                  <h3 className="text-[22px] font-bold text-white sm:text-[24px]">AI-Powered Learning</h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-white/80">
                    Live doubt solving, AI progress reports, and Cheeku AI guiding every step.
                  </p>
                </div>

                {/* Checklist Items */}
                <div className="relative z-10 flex flex-col gap-2">
                  {DURING_JOURNEY.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-3 rounded-full bg-white px-4 py-2.5 shadow-[0px_2px_6px_rgba(0,0,0,0.04)] transition-all hover:scale-[1.01] hover:shadow-[0_4px_12px_rgba(0,0,0,0.08)]"
                    >
                      <span className="text-[16px] shrink-0 leading-none">{item.emoji}</span>
                      <span className="text-[13.5px] font-medium tracking-tight text-[#111]">{item.label}</span>
                    </div>
                  ))}
                </div>
              </Reveal>

              {/* Card 2: Purple Card (AFTER GRADUATION) */}
              <Reveal delay={0.1} className="relative overflow-hidden rounded-[24px] bg-[#7c3aed] p-6 text-white shadow-[0px_20px_48px_-15px_rgba(124,58,237,0.4)] sm:p-8">
                {/* Decorative blobs */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-14 -top-14 size-52 rounded-full bg-[#6d28d9] opacity-60 blur-[3px]"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute -left-10 -bottom-10 size-40 rounded-full bg-[#5b21b6] opacity-40 blur-[2px]"
                />

                {/* Pill Badge */}
                <div className="relative z-10 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 shadow-sm">
                  <span className="flex size-5 items-center justify-center rounded-full bg-[#7c3aed] text-white text-[11px]">
                    🎓
                  </span>
                  <span className="text-[12px] font-bold tracking-wider text-[#7c3aed]">AFTER GRADUATION</span>
                </div>

                {/* Title & Desc */}
                <div className="relative z-10 mt-5 mb-6">
                  <h3 className="text-[22px] font-bold text-white sm:text-[24px]">Once Your Child Graduates</h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-white/80">
                    Recognition, competition, and a place in the ChessCurve alumni network.
                  </p>
                </div>

                {/* Checklist Items */}
                <div className="relative z-10 flex flex-col gap-2">
                  {AFTER_GRADUATION.map((item, idx) => (
                    <div
                      key={idx}
                      className={`flex items-center gap-3 rounded-full bg-white px-4 py-2.5 shadow-[0px_2px_6px_rgba(0,0,0,0.04)] transition-all hover:scale-[1.01] hover:shadow-[0_4px_12px_rgba(0,0,0,0.08)] ${
                        item.highlight
                          ? "ring-2 ring-[#38bdf8] ring-offset-2 ring-offset-[#7c3aed]"
                          : ""
                      }`}
                    >
                      <span className="text-[16px] shrink-0 leading-none">{item.emoji}</span>
                      <span className="text-[13.5px] font-medium tracking-tight text-[#111]">{item.label}</span>
                      {item.highlight && (
                        <span className="ml-auto shrink-0 rounded-full bg-[#0ea5e9] px-2 py-0.5 text-[10px] font-bold text-white">
                          FIDE
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
