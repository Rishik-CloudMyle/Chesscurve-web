"use client";

import { useState } from "react";
import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";
import SectionEyebrow from "../SectionEyebrow";
import { Container } from "../ui";
import { CHESSBOARD_FIGMA_LIGHT } from "@/lib/patterns";

const FAQS = [
  {
    q: "What makes ChessCurve different from other chess academies?",
    a: "ChessCurve combines a structured Graduation System, FIDE-rated coaches, AI-powered learning, and the world's most advanced digital classroom to provide a completely different learning experience.",
  },
  {
    q: "What age group is ChessCurve suitable for?",
    a: "ChessCurve is designed for students aged 4 and up, from complete beginners through to competitive, tournament-ready players.",
  },
  {
    q: "How does the Graduation & Post-Graduation Program work?",
    a: "Students progress through structured semesters, each with clear milestones, assessments, and a certificate — culminating in an official ChessCurve graduation ceremony.",
  },
  {
    q: "Are all coaches FIDE certified and experienced?",
    a: "Yes — every ChessCurve coach is FIDE-rated and hand-selected for both playing strength and teaching craft.",
  },
  {
    q: "How do you track my child's progress?",
    a: "A dedicated parent dashboard shows AI progress reports, homework, assessments, and semester milestones in real time.",
  },
  {
    q: "What's included in the membership?",
    a: "Live classes, the AI digital classroom, digital semester books, monthly parent-mentor meetings, and access to tournaments and the graduation pathway.",
  },
  {
    q: "Do you offer a free trial and refund?",
    a: "Yes — every plan includes a free trial class and a 14-day money-back guarantee.",
  },
  {
    q: "Can my child join if they already have a FIDE rating?",
    a: "Absolutely — we place rated players directly into the Advanced pathway based on their current rating and goals.",
  },
];

/* Defaults are the landing page's copy; /program passes its own heading and
   program-specific questions. */
export default function FAQ({
  eyebrow = "FAQs",
  titleTop = "Everything You",
  titleAccent = "Need to Know.",
  faqs = FAQS,
  mobileText15 = false,
  narrowDescription = false,
  gameZone = false,
  orangeAccent = false,
}: {
  eyebrow?: string;
  titleTop?: string;
  titleAccent?: string;
  faqs?: { q: string; a: string }[];
  /** /program: the mobile frame sets questions and answers at 15px */
  mobileText15?: boolean;
  /** /program and /technology: the heading box caps the description at 500px */
  narrowDescription?: boolean;
  /** /gamezone only: that frame's exact box metrics — 96px (mobile 64px) above
      the heading, a 32/30px eyebrow, 8px title→text gap and 38px title lines
      on phones, the accent in ink on phones, and 80px (Figma inside-stroke)
      question rows. Every other page keeps the defaults. */
  gameZone?: boolean;
  /** With gameZone: keep the orange accent on phones too (/why-chesscurve). */
  orangeAccent?: boolean;
}) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faqs" className="relative bg-[#fcfcfc]">
      <PageGrid chessboard={false} bottomRule mobileGutter />
      <Container className={`relative flex flex-col items-center text-center ${gameZone ? "pt-16 lg:pt-24" : "pt-12 sm:pt-16"}`} mobileGutter>
        <Reveal className="flex max-w-[768px] flex-col items-center gap-5 px-2 sm:px-10">
          <SectionEyebrow tone="purple" className={gameZone ? "!px-[11px] !py-[5px] max-lg:!py-1" : ""}>{eyebrow}</SectionEyebrow>
          <div className={`flex flex-col items-center ${gameZone ? "gap-2 lg:gap-4" : "gap-4"}`}>
            <h2 className={`flex flex-col text-[32px] leading-[1.15] sm:text-[40px] lg:text-[48px] lg:leading-[1.1] ${gameZone ? "max-sm:leading-[38px]" : ""}`}>
              <span className="font-medium tracking-[-0.03em] text-[#0b0b0b]">{titleTop}</span>
              <span
                className={`bg-[linear-gradient(100deg,#ff8633_5%,#ff6800_96%)] bg-clip-text italic tracking-[-0.96px] text-transparent ${gameZone && !orangeAccent ? "max-lg:bg-none max-lg:text-[#0b0b0b]" : ""}`}
                style={{ fontFamily: "var(--font-dm-serif), Georgia, serif" }}
              >
                {titleAccent}
              </span>
            </h2>
            <p className={`w-full ${narrowDescription ? "max-w-[500px]" : "max-w-[622px]"} text-[16px] leading-6 tracking-[-0.16px] text-[#404040] sm:text-[18px] sm:leading-7 sm:tracking-[-0.18px]`}>
              Premium coaching, advanced technology, and a structured graduation system — at a
              price every family can access.
            </p>
          </div>
        </Reveal>

        {/* Accordion row — Figma (node 5671:103729) fills the full row behind
           the centred FAQ column with the chess Pattern (160px tile, top-left
           anchored) under a top hairline; the #f5f5f5 column itself gets 1px
           #e6e6e6 left/right borders and 16px padding. */}
        <div className="relative mt-10 flex w-full flex-col items-center sm:mt-14">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundColor: "#ffffff",
              backgroundImage: CHESSBOARD_FIGMA_LIGHT,
              backgroundSize: "160px 160px",
              backgroundPosition: "left top",
            }}
          />
          <span aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[#e6e6e6]" />
          {/* the band runs to the section's bottom edge, so its opaque plane
             also swallows PageGrid's bottomRule — re-own that too */}
          <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-px bg-[#e6e6e6]" />
          {/* left/right margin rails — the opaque pattern base above paints
             over the section's PageGrid rails, so the band re-draws them on
             top (same fix as ChessBoardBand). */}
          <span aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-px bg-[#e6e6e6]" />
          <span aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-px bg-[#e6e6e6]" />

        <Reveal
          delay={0.1}
          className="relative flex w-full max-w-[798px] flex-col gap-4 border-x border-[#e6e6e6] bg-[#f5f5f5] p-3 text-left sm:p-4"
        >
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div
                key={f.q}
                className="overflow-hidden rounded-[16px] border border-[#e6e6e6] bg-white"
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className={`flex w-full justify-between gap-3 px-4 text-left sm:gap-6 sm:px-6 ${gameZone ? "py-[15px]" : "py-4"} ${
                    isOpen ? "items-start" : "items-center"
                  }`}
                  aria-expanded={isOpen}
                >
                  <span className="flex flex-1 flex-col gap-2">
                    <span className={`text-[16px] font-medium leading-6 text-[#0b0b0b] ${mobileText15 ? "max-lg:text-[15px]" : ""}`}>
                      {f.q}
                    </span>
                    {isOpen && (
                      <span className={`text-[16px] font-normal leading-6 text-[#535353] ${mobileText15 ? "max-lg:text-[15px]" : ""}`}>
                        {f.a}
                      </span>
                    )}
                  </span>
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden
                    className={`${gameZone ? "" : "mt-0.5"} shrink-0 text-[#0b0b0b]`}
                  >
                    <path d="M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    {!isOpen && (
                      <path d="M12 5v14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    )}
                  </svg>
                </button>
              </div>
            );
          })}
        </Reveal>
        </div>
      </Container>
    </section>
  );
}
