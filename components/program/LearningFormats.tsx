"use client";

import React from "react";
import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";
import { Container } from "../ui";
import LeadCTA from "../LeadCTA";

const SHEEN_ORANGE =
  "linear-gradient(180deg,rgba(255,255,255,0.2) 0%,rgba(255,255,255,0) 100%),linear-gradient(90deg,#ff6800,#ff6800)";

const FORMATS = [
  {
    id: "one-on-one",
    title: "1-on-1 Coaching",
    desc: "Personalized attention. Focused development.",
    topGradient: "from-[#c7d7fe] to-[#dbeafe]",
    blobColor: "bg-[#818cf8]",
    accentColor: "text-[#3b82f6]",
    checkBg: "bg-[#eff6ff]",
    iconBg: "bg-white",
    iconFg: "text-[#3b82f6]",
    icon: (
      <svg className="size-7" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
      </svg>
    ),
    checklist: [
      "Dedicated FIDE-rated coach",
      "Customised training plan",
      "Flexible scheduling",
      "Individual performance tracking",
    ],
    bestFor: "Students seeking highly personalised development.",
    bestForColor: "text-[#3b82f6]",
  },
  {
    id: "buddy",
    title: "Buddy Classes",
    desc: "Learn together. Compete together. Grow together.",
    topGradient: "from-[#fbcfe8] to-[#fce7f3]",
    blobColor: "bg-[#f472b6]",
    accentColor: "text-[#ec4899]",
    checkBg: "bg-[#fdf2f8]",
    iconBg: "bg-white",
    iconFg: "text-[#ec4899]",
    icon: (
      <svg className="size-7" viewBox="0 0 24 24" fill="currentColor">
        <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
      </svg>
    ),
    checklist: [
      "Two students of a similar level",
      "Individual attention from the coach",
      "Healthy competition",
      "More affordable than 1-on-1",
    ],
    bestFor: "Students who enjoy learning with a partner.",
    bestForColor: "text-[#ec4899]",
  },
  {
    id: "group",
    title: "Group Classes",
    desc: "Interactive learning in a small, focused group.",
    topGradient: "from-[#fed7aa] to-[#ffedd5]",
    blobColor: "bg-[#fb923c]",
    accentColor: "text-[#f97316]",
    checkBg: "bg-[#fff7ed]",
    iconBg: "bg-white",
    iconFg: "text-[#f97316]",
    icon: (
      <svg className="size-7" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 12.75c1.63 0 3.07.39 4.24.9 1.08.48 1.76 1.56 1.76 2.73V18H6v-1.61c0-1.18.68-2.26 1.76-2.74 1.17-.52 2.61-.9 4.24-.9zM4 13c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm1.13 1.1c-.37-.06-.74-.1-1.13-.1-.99 0-1.93.21-2.78.58C.48 14.9 0 15.62 0 16.43V18h4.5v-1.61c0-.83.23-1.61.63-2.29zM20 13c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm4 3.43c0-.81-.48-1.53-1.22-1.85A6.95 6.95 0 0020 14c-.39 0-.76.04-1.13.1.4.68.63 1.46.63 2.29V18H24v-1.57zM12 6c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3z" />
      </svg>
    ),
    checklist: [
      "4–6 students",
      "Very Small Groups",
      "Structured curriculum",
      "Puzzles, games & discussions",
      "Tournaments and activities",
    ],
    bestFor: "Beginners and intermediate players.",
    bestForColor: "text-[#f97316]",
  },
];

export default function LearningFormats() {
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
                <span className="text-[13px] font-semibold text-white">Choose Your Learning Format</span>
              </div>

              <h2 className="flex flex-col text-[34px] font-medium leading-[1.12] tracking-[-1px] text-[#0b0b0b] sm:text-[46px] lg:text-[54px] lg:leading-[1.1]">
                <span>Same Curriculum.</span>
                <span
                  className="bg-[linear-gradient(135deg,#ff8633_0%,#ff6800_100%)] bg-clip-text italic text-transparent font-normal"
                  style={{ fontFamily: "var(--font-dm-serif), Georgia, serif" }}
                >
                  Three Ways to Learn it.
                </span>
              </h2>

              <p className="max-w-[620px] text-[15px] leading-7 tracking-[-0.15px] text-[#535353] sm:text-[17px]">
                Every format follows the identical semester structure — only the classroom changes.
              </p>
            </Reveal>

            {/* 3 Formats Cards Grid */}
            <div className="mx-auto grid w-full max-w-[1140px] grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {FORMATS.map((format, idx) => (
                <Reveal key={format.id} delay={idx * 0.1}>
                  <div className="flex flex-col overflow-hidden rounded-[24px] border border-[#e5e7eb] bg-white shadow-[0px_16px_36px_-12px_rgba(0,0,0,0.06)] transition-transform hover:-translate-y-1 h-full">
                    {/* Top Colored Panel */}
                    <div className={`relative h-32 w-full bg-gradient-to-br ${format.topGradient} p-6 flex items-center overflow-hidden`}>
                      {/* Organic Blob */}
                      <div className={`pointer-events-none absolute -right-8 -bottom-8 size-32 rounded-full ${format.blobColor} opacity-70 blur-[2px]`} />

                      {/* White Circle Icon */}
                      <div className={`relative z-10 flex size-14 items-center justify-center rounded-full ${format.iconBg} shadow-md ${format.iconFg}`}>
                        {format.icon}
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <h3 className="text-[20px] font-bold text-[#0b0b0b]">{format.title}</h3>
                        <p className="mt-1 text-[13px] leading-relaxed text-[#666]">{format.desc}</p>

                        {/* Checklist */}
                        <div className="mt-5 flex flex-col gap-2.5">
                          {format.checklist.map((item, cIdx) => (
                            <div key={cIdx} className="flex items-center gap-2.5">
                              <span className={`flex size-5 shrink-0 items-center justify-center rounded-full ${format.checkBg} ${format.accentColor}`}>
                                <svg className="size-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                                  <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </span>
                              <span className="text-[13.5px] font-medium text-[#222]">{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Footer */}
                      <div className="mt-6 border-t border-[#f0f0f0] pt-4">
                        <span className={`text-[10.5px] font-bold tracking-wider uppercase ${format.bestForColor}`}>
                          BEST FOR:
                        </span>
                        <p className="mt-0.5 text-[13px] font-medium text-[#333]">
                          {format.bestFor}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* Bottom CTA */}
            <Reveal className="mt-12 flex flex-col items-center gap-4 text-center">
              <p className="text-[15px] text-[#535353] sm:text-[16px]">
                Not sure which format suits you? Let us help.
              </p>
              <LeadCTA
                plan="learning-formats"
                className="rounded-[10px] border border-white/[0.12] px-7 py-3.5 text-center text-[15px] font-semibold leading-6 text-white shadow-[0px_1px_2px_0px_rgba(14,18,27,0.24),0px_0px_0px_1px_#f97316] transition-transform hover:scale-[1.02] active:scale-[0.99]"
                style={{ backgroundImage: SHEEN_ORANGE }}
              >
                Start your free sessions
              </LeadCTA>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
