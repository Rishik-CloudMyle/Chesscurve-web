"use client";

import React from "react";
import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";
import { Container } from "../ui";
import LeadCTA from "../LeadCTA";

const SHEEN_ORANGE =
  "linear-gradient(180deg,rgba(255,255,255,0.2) 0%,rgba(255,255,255,0) 100%),linear-gradient(90deg,#ff6800,#ff6800)";

const ASSESSMENT_CARDS = [
  {
    id: "game-performance",
    icon: (
      <svg className="size-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M21 6H3c-1.1 0-2 .9-2 2v8c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-10 7H8v3H6v-3H3v-2h3V8h2v3h3v2zm4.5 2c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm4-3c-.83 0-1.5-.67-1.5-1.5S18.67 9 19.5 9s1.5.67 1.5 1.5-.67 1.5-1.5 1.5z" />
      </svg>
    ),
    iconBg: "bg-[#fff4eb]",
    iconColor: "text-[#ff6800]",
    title: "Game Performance",
    desc: "How the student makes decisions during actual games.",
    rotate: "",
  },
  {
    id: "accuracy",
    icon: (
      <svg className="size-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 14l-5-5 1.41-1.41L12 14.17l7.59-7.59L21 8l-9 9z" />
      </svg>
    ),
    iconBg: "bg-[#eff6ff]",
    iconColor: "text-[#1b38f5]",
    title: "Accuracy & Playing Patterns",
    desc: "Where the student's strengths, mistakes, and recurring patterns appear.",
    rotate: "sm:rotate-1",
  },
  {
    id: "puzzle-strength",
    icon: (
      <svg className="size-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19 12h-2V8a2 2 0 0 0-2-2h-4V4a2 2 0 0 0-4 0v2H3a2 2 0 0 0-2 2v4h2a2 2 0 0 1 0 4H1v4a2 2 0 0 0 2 2h4v-2a2 2 0 0 1 4 0v2h4a2 2 0 0 0 2-2v-4h2a2 2 0 0 0 0-4z" />
      </svg>
    ),
    iconBg: "bg-[#ecfdf5]",
    iconColor: "text-[#059669]",
    title: "Puzzle Strength",
    desc: "How effectively the student identifies and solves tactical positions.",
    rotate: "sm:-rotate-1",
  },
  {
    id: "coach-evaluation",
    icon: (
      <svg className="size-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
      </svg>
    ),
    iconBg: "bg-[#f3e8ff]",
    iconColor: "text-[#9c33ff]",
    title: "Coach Evaluation",
    desc: "An expert assessment of overall understanding and development needs.",
    rotate: "",
  },
];

export default function SmartStart() {
  return (
    <section className="relative bg-[#fcfcfc]">
      <PageGrid chessboard={false} bottomRule mobileGutter />

      {/* Same inset #f5f5f5 panel as Philosophy / About's Vision-Mission, with
         the pedestal pieces standing on its bottom corners. */}
      <Container className="relative" mobileGutter>
        <div className="p-2 lg:p-4">
          <div className="relative overflow-hidden bg-[#f5f5f5] px-2 py-12 lg:px-4 lg:py-20">
            <img
              src="/assets/about/vision-pieces-left.png"
              alt=""
              aria-hidden
              className="pointer-events-none absolute bottom-0 left-0 hidden lg:block lg:w-[160px]"
            />
            <img
              src="/assets/about/vision-pieces-right.png"
              alt=""
              aria-hidden
              className="pointer-events-none absolute bottom-0 right-0 hidden lg:block lg:w-[160px]"
            />
            {/* Section Header */}
            <Reveal className="mx-auto flex max-w-[760px] flex-col items-center gap-4 text-center px-4 mb-10 sm:mb-14">
              <div className="inline-flex items-center rounded-full bg-[#9c33ff] px-4 py-1.5 shadow-[0px_4px_16px_rgba(156,51,255,0.3)]">
                <span className="text-[13px] font-semibold text-white">Smart Start</span>
              </div>

              <h2 className="flex flex-col text-[34px] font-medium leading-[1.12] tracking-[-1px] text-[#0b0b0b] sm:text-[46px] lg:text-[54px] lg:leading-[1.1]">
                <span>Start at the Right Level.</span>
                <span
                  className="bg-[linear-gradient(135deg,#ff8633_0%,#ff6800_100%)] bg-clip-text italic text-transparent font-normal"
                  style={{ fontFamily: "var(--font-dm-serif), Georgia, serif" }}
                >
                  Not at the Beginning.
                </span>
              </h2>

              <p className="max-w-[620px] text-[15px] leading-7 tracking-[-0.15px] text-[#535353] sm:text-[17px]">
                Every student is different. That&apos;s why ChessCurve doesn&apos;t assume where a student should start.
              </p>
            </Reveal>

            {/* Purple Result Banner */}
            <Reveal className="mx-auto max-w-[820px] mb-12 px-4">
              <div className="rounded-[22px] bg-gradient-to-r from-[#8b5cf6] to-[#7c3aed] p-5 sm:p-6 text-center text-white shadow-[0_12px_28px_rgba(139,92,246,0.3)] border border-white/10">
                <p className="text-[11px] font-bold uppercase tracking-wider text-white/70 mb-1">Your Result</p>
                <p
                  className="text-[18px] sm:text-[22px] text-white tracking-wide"
                  style={{ fontFamily: "var(--font-dm-serif), Georgia, serif" }}
                >
                  Right Level &nbsp;→&nbsp; Right Curriculum &nbsp;→&nbsp; Right Training
                </p>
              </div>
            </Reveal>

            {/* 4 Assessment Cards */}
            <div className="mx-auto max-w-[1000px] px-4 pb-10">
              <p className="text-center text-[14px] font-semibold uppercase tracking-wider text-[#888] mb-6">
                We assess 4 key areas
              </p>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {ASSESSMENT_CARDS.map((card, idx) => (
                  <Reveal key={card.id} delay={idx * 0.08}>
                    <div className={`rounded-[20px] border-2 border-dashed border-[#d1d5db] bg-white p-6 shadow-sm transition-transform hover:-translate-y-1 ${card.rotate}`}>
                      <div className={`flex size-10 items-center justify-center rounded-full ${card.iconBg} ${card.iconColor} mb-4`}>
                        {card.icon}
                      </div>
                      <h3 className="text-[15px] font-bold text-[#0b0b0b] leading-tight">{card.title}</h3>
                      <p className="mt-2 text-[13px] leading-relaxed text-[#666]">{card.desc}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            {/* Bottom CTA */}
            <Reveal className="relative flex flex-col items-center gap-4 text-center mt-4">
              <p className="text-[15px] text-[#535353]">
                Our coaches will assess your child before they begin.
              </p>
              <LeadCTA
                plan="smart-start"
                className="rounded-[10px] border border-white/[0.12] px-7 py-3.5 text-center text-[15px] font-semibold leading-6 text-white shadow-[0px_1px_2px_0px_rgba(14,18,27,0.24),0px_0px_0px_1px_#f97316] transition-transform hover:scale-[1.02] active:scale-[0.99]"
                style={{ backgroundImage: SHEEN_ORANGE }}
              >
                Book a free assessment
              </LeadCTA>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
