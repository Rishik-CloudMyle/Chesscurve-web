"use client";

import React, { useState } from "react";
import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";
import { Container } from "../ui";

export default function SemesterStructure() {
  const [selectedChapter, setSelectedChapter] = useState<number | null>(null);

  const CHAPTER_BLOCK_1 = [1, 2, 3, 4, 5, 6, 7, 8];
  const CHAPTER_BLOCK_2 = [9, 10, 11, 12, 13, 14, 15, 16];
  const CHAPTER_BLOCK_3 = [17, 18, 19, 20, 21, 22, 23, 24];

  const CHAPTER_FEATURES = [
    {
      icon: (
        <svg className="size-5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z"/>
        </svg>
      ),
      bg: "bg-[#9c33ff]",
      text: "text-white",
      shadow: "shadow-[0_4px_10px_rgba(156,51,255,0.3)]",
      title: "45-minute class",
      desc: "Live with your coach",
    },
    {
      icon: (
        <svg className="size-5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M18 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 4h5v8l-2.5-1.5L6 12V4zm0 16V14h12v6H6zm12-8h-5V4h5v8z"/>
        </svg>
      ),
      bg: "bg-[#fff4eb]",
      text: "text-[#ff6800]",
      shadow: "",
      title: "Theory & notes",
      desc: "Written for every chapter",
    },
    {
      icon: (
        <svg className="size-5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/>
        </svg>
      ),
      bg: "bg-[#eff6ff]",
      text: "text-[#1b38f5]",
      shadow: "",
      title: "3-level homework",
      desc: "Easy • Medium • Hard",
    },
    {
      icon: (
        <svg className="size-5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z"/>
        </svg>
      ),
      bg: "bg-[#ecfdf5]",
      text: "text-[#059669]",
      shadow: "",
      title: "Doubt clearing",
      desc: "During & after class",
    },
    {
      icon: (
        <svg className="size-5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2a2 2 0 0 1 2 2c0 .74-.4 1.38-1 1.72V7h4a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3v-8a3 3 0 0 1 3-3h4V5.72A2 2 0 0 1 10 4a2 2 0 0 1 2-2zm-4 9a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm8 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm-6 5h4a1 1 0 0 1 0 2h-4a1 1 0 0 1 0-2z"/>
        </svg>
      ),
      bg: "bg-[#f3e8ff]",
      text: "text-[#9c33ff]",
      shadow: "",
      title: "24/7 AI support",
      desc: "Whenever a student is stuck",
    },
  ];

  const EXAM_STEPS_LEFT = [
    { num: "01", label: "Final Semester Examination" },
    { num: "02", label: "Hall Ticket Released" },
    { num: "03", label: "Exam Slot Booked" },
    { num: "04", label: "Semester Examination" },
  ];

  const EXAM_STEPS_RIGHT = [
    { num: "05", label: "Results" },
    { num: "06", label: "Complete the Semester" },
    { num: "07", label: "Promoted to the Next Semester" },
  ];

  return (
    <section className="relative bg-[#fcfcfc]">
      <PageGrid chessboard={false} bottomRule mobileGutter />

      {/* Inset #f5f5f5 panel between the column rails, same as the landing Programs section */}
      <Container className="relative" mobileGutter>
        <div className="p-2 lg:p-4">
          <div className="relative overflow-hidden bg-[#f5f5f5] px-2 py-12 lg:p-16">
            {/* Section Header */}
            <Reveal className="mx-auto flex max-w-[760px] flex-col items-center gap-5 text-center px-4 mb-12 sm:mb-16">
              {/* Eyebrow Pill */}
              <div className="inline-flex items-center rounded-full bg-[#9c33ff] px-4 py-1.5 shadow-[0px_4px_16px_rgba(156,51,255,0.35)]">
                <span className="text-[13px] font-semibold text-white">How Does a Semester Work?</span>
              </div>

              {/* Heading */}
              <h2 className="flex flex-col text-[34px] font-medium leading-[1.12] tracking-[-1px] text-[#0b0b0b] sm:text-[46px] lg:text-[54px] lg:leading-[1.1]">
                <span>A Semester has a Beginning,</span>
                <span
                  className="bg-[linear-gradient(135deg,#ff8633_0%,#ff6800_100%)] bg-clip-text italic text-transparent font-normal"
                  style={{ fontFamily: "var(--font-dm-serif), Georgia, serif" }}
                >
                  a Structure and a Finish.
                </span>
              </h2>

              {/* Subtitle */}
              <p className="max-w-[580px] text-[15px] leading-7 tracking-[-0.15px] text-[#535353] sm:text-[17px]">
                Each semester is divided into 24 chapters.
              </p>
            </Reveal>

            <div className="flex flex-col gap-8 lg:gap-10">
              {/* ROW 1: 5 FEATURE CARDS */}
              <Reveal>
                <div className="flex flex-col gap-3">
                  {/* Header row */}
                  <div className="flex items-center justify-between px-1">
                    <span className="text-[16px] font-semibold text-[#0b0b0b]">Every chapter includes</span>
                    <span className="text-[13px] font-medium text-[#9c33ff]">Repeats for all 24 chapters</span>
                  </div>

                  {/* 5 Cards Grid */}
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 sm:gap-4">
                    {CHAPTER_FEATURES.map((feat, idx) => (
                      <div
                        key={idx}
                        className={`${idx === 4 ? "col-span-2 sm:col-span-1" : ""} flex flex-col items-center text-center rounded-[18px] border border-[#e5e7eb] bg-white p-5 shadow-[0_4px_12px_rgba(0,0,0,0.02)] transition-transform hover:-translate-y-1`}
                      >
                        <div className={`flex size-11 items-center justify-center rounded-full ${feat.bg} ${feat.text} ${feat.shadow} mb-3`}>
                          {feat.icon}
                        </div>
                        <h4 className="text-[14px] font-bold text-[#0b0b0b]">{feat.title}</h4>
                        <p className="mt-1 text-[12px] text-[#666]">{feat.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>

              {/* ROW 2: SEMESTER MATH & 24 CHAPTERS */}
              <Reveal className="overflow-hidden rounded-[24px] border border-[#e5e7eb] bg-white p-6 sm:p-8 lg:p-10 shadow-[0px_16px_36px_-12px_rgba(0,0,0,0.04)]">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                  {/* Left Column: Mascot & Equation */}
                  <div className="flex flex-col items-center text-center lg:items-start lg:text-left gap-5 lg:col-span-5">
                    <div className="w-[110px] sm:w-[130px]">
                      <img
                        src="/assets/bot/bot-mascot.png"
                        alt="Cheeku mascot"
                        className="h-auto w-full drop-shadow-[0_10px_15px_rgba(0,0,0,0.15)]"
                      />
                    </div>

                    <div className="inline-flex items-center gap-1.5 rounded-full bg-[#f3e8ff] border border-[#e9d5ff] px-3 py-1 text-[11px] font-bold text-[#9c33ff]">
                      <span>🎓</span>
                      <span>SEMESTER MATH</span>
                    </div>

                    <div>
                      <h3 className="text-[24px] sm:text-[28px] font-bold tracking-tight text-[#0b0b0b]">
                        1 Semester = 24 Chapters
                      </h3>
                      <p className="mt-1 text-[14px] text-[#666]">
                        The same academic structure continues through every semester.
                      </p>
                    </div>

                    {/* Equation blocks [8] + [8] + [8] */}
                    <div className="flex items-center gap-3 pt-2">
                      <div className="flex size-14 sm:size-16 items-center justify-center rounded-[16px] bg-[#0284c7] text-white shadow-[0_8px_16px_rgba(2,132,199,0.3)]">
                        <span className="font-serif text-[28px] sm:text-[32px] italic">8</span>
                      </div>
                      <span className="text-[22px] font-bold text-[#555]">+</span>
                      <div className="flex size-14 sm:size-16 items-center justify-center rounded-[16px] bg-[#0284c7] text-white shadow-[0_8px_16px_rgba(2,132,199,0.3)]">
                        <span className="font-serif text-[28px] sm:text-[32px] italic">8</span>
                      </div>
                      <span className="text-[22px] font-bold text-[#555]">+</span>
                      <div className="flex size-14 sm:size-16 items-center justify-center rounded-[16px] bg-[#0284c7] text-white shadow-[0_8px_16px_rgba(2,132,199,0.3)]">
                        <span className="font-serif text-[28px] sm:text-[32px] italic">8</span>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Orange Container with 3 Chapter Blocks */}
                  <div className="lg:col-span-7 rounded-[22px] border-[2.5px] border-[#ff6800] bg-[#ff6800] p-3 sm:p-4 flex flex-col gap-3 shadow-md">
                    {/* Block 1 */}
                    <div className="rounded-[16px] bg-white p-4 shadow-sm">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <span className="text-[15px] font-bold text-[#0b0b0b]">8 Chapters</span>
                          <span className="ml-2 text-[12px] text-[#777]">Chapters 1–8</span>
                        </div>
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#f3e8ff] px-2.5 py-1 text-[11px] font-semibold text-[#9c33ff]">
                          <span>📖</span>
                          <span>Mid Exam 1</span>
                        </span>
                      </div>
                      <div className="grid grid-cols-8 gap-1.5 sm:gap-2">
                        {CHAPTER_BLOCK_1.map((num) => (
                          <button
                            key={num}
                            type="button"
                            onClick={() => setSelectedChapter(num)}
                            className={`flex size-8 sm:size-9 items-center justify-center rounded-[8px] border text-[13px] font-semibold transition-all ${
                              selectedChapter === num
                                ? "border-[#ff6800] bg-[#ff6800] text-white shadow-sm"
                                : "border-[#e5e7eb] bg-[#fbfbfb] text-[#333] hover:border-[#ff6800] hover:text-[#ff6800]"
                            }`}
                          >
                            {num}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Block 2 */}
                    <div className="rounded-[16px] bg-white p-4 shadow-sm">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <span className="text-[15px] font-bold text-[#0b0b0b]">Next 8 Chapters</span>
                          <span className="ml-2 text-[12px] text-[#777]">Chapters 9–16</span>
                        </div>
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#f3e8ff] px-2.5 py-1 text-[11px] font-semibold text-[#9c33ff]">
                          <span>📖</span>
                          <span>Mid Exam 2</span>
                        </span>
                      </div>
                      <div className="grid grid-cols-8 gap-1.5 sm:gap-2">
                        {CHAPTER_BLOCK_2.map((num) => (
                          <button
                            key={num}
                            type="button"
                            onClick={() => setSelectedChapter(num)}
                            className={`flex size-8 sm:size-9 items-center justify-center rounded-[8px] border text-[13px] font-semibold transition-all ${
                              selectedChapter === num
                                ? "border-[#ff6800] bg-[#ff6800] text-white shadow-sm"
                                : "border-[#e5e7eb] bg-[#fbfbfb] text-[#333] hover:border-[#ff6800] hover:text-[#ff6800]"
                            }`}
                          >
                            {num}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Block 3 */}
                    <div className="rounded-[16px] bg-white p-4 shadow-sm">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <span className="text-[15px] font-bold text-[#0b0b0b]">Final 8 Chapters</span>
                          <span className="ml-2 text-[12px] text-[#777]">Chapters 17–24</span>
                        </div>
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#f3e8ff] px-2.5 py-1 text-[11px] font-semibold text-[#9c33ff]">
                          <span>📖</span>
                          <span>Mid Exam 3</span>
                        </span>
                      </div>
                      <div className="grid grid-cols-8 gap-1.5 sm:gap-2">
                        {CHAPTER_BLOCK_3.map((num) => (
                          <button
                            key={num}
                            type="button"
                            onClick={() => setSelectedChapter(num)}
                            className={`flex size-8 sm:size-9 items-center justify-center rounded-[8px] border text-[13px] font-semibold transition-all ${
                              selectedChapter === num
                                ? "border-[#ff6800] bg-[#ff6800] text-white shadow-sm"
                                : "border-[#e5e7eb] bg-[#fbfbfb] text-[#333] hover:border-[#ff6800] hover:text-[#ff6800]"
                            }`}
                          >
                            {num}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>

              {/* ROW 3: FINAL SEMESTER EXAMINATION FLOW */}
              <Reveal className="overflow-hidden rounded-[24px] border border-[#e5e7eb] bg-white p-6 sm:p-10 lg:p-12 shadow-[0px_16px_36px_-12px_rgba(0,0,0,0.04)]">
                <h3 className="text-center text-[18px] sm:text-[22px] font-semibold text-[#0b0b0b] mb-10">
                  After chapter 24 — the final semester examination
                </h3>

                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                  {/* Left Steps: 01 to 04 */}
                  <div className="flex flex-col gap-6 lg:col-span-4 order-2 lg:order-1">
                    {EXAM_STEPS_LEFT.map((step) => (
                      <div key={step.num} className="flex items-center justify-between sm:justify-end gap-3 text-right">
                        <span className="text-[14px] sm:text-[15px] font-medium text-[#111]">{step.label}</span>
                        <span className="text-[20px] font-bold text-[#ec1380] shrink-0">{step.num}</span>
                        <div className="hidden sm:flex items-center shrink-0">
                          <div className="h-0.5 w-6 bg-[#f472b6]" />
                          <div className="size-1.5 rounded-full bg-[#ec1380]" />
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Center: Cheeku Robot in Graduation Cap */}
                  <div className="flex justify-center lg:col-span-4 order-1 lg:order-2 my-4 lg:my-0">
                    <div className="w-[160px] sm:w-[200px]">
                      <img
                        src="/assets/bot/bot-mascot.png"
                        alt="Cheeku graduated mascot"
                        className="h-auto w-full drop-shadow-[0_20px_25px_rgba(0,0,0,0.2)]"
                      />
                    </div>
                  </div>

                  {/* Right Steps: 05 to 07 */}
                  <div className="flex flex-col gap-6 lg:col-span-4 order-3">
                    {EXAM_STEPS_RIGHT.map((step) => (
                      <div key={step.num} className="flex items-center gap-3">
                        <div className="hidden sm:flex items-center shrink-0">
                          <div className="size-1.5 rounded-full bg-[#ec1380]" />
                          <div className="h-0.5 w-8 bg-[#f472b6]" />
                        </div>
                        <span className="text-[20px] font-bold text-[#ec1380] shrink-0">{step.num}</span>
                        <span className="text-[14px] sm:text-[15px] font-medium text-[#111]">{step.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
