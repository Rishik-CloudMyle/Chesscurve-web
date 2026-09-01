"use client";

import { useState } from "react";
import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";
import { Container } from "../ui";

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
    a: "Live classes, the AI digital classroom, semester curriculum books, monthly parent-mentor meetings, and access to tournaments and the graduation pathway.",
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

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faqs" className="relative bg-[#fcfcfc]">
      <PageGrid chessboard={false} bottomRule />
      <Container className="relative flex flex-col items-center pt-16 text-center">
        <Reveal className="flex max-w-[768px] flex-col items-center gap-5 px-10">
          <span className="inline-flex items-center gap-2 rounded-[120px] border border-[#e5e5e5] bg-white py-1.5 pl-1.5 pr-4 drop-shadow-[0px_48px_6.5px_rgba(0,0,0,0),0px_31px_6px_rgba(0,0,0,0.01),0px_17px_5px_rgba(0,0,0,0.03),0px_8px_4px_rgba(0,0,0,0.04),0px_2px_2px_rgba(0,0,0,0.05)]">
            <img src="/assets/faq/graduation-cap.png" alt="" className="size-6 object-contain" />
            <span className="text-[15px] leading-5 text-[#00063d]">FAQs</span>
          </span>
          <div className="flex flex-col items-center gap-4">
            <h2 className="flex flex-col whitespace-nowrap text-[48px] leading-[1.1]">
              <span className="font-medium tracking-[-1.44px] text-[#00063d]">Everything you</span>
              <span
                className="bg-[linear-gradient(100deg,#ff8633_5%,#ff6800_96%)] bg-clip-text italic tracking-[-0.96px] text-transparent"
                style={{ fontFamily: "var(--font-dm-serif), Georgia, serif" }}
              >
                need to know.
              </span>
            </h2>
            <p className="w-[622px] max-w-full text-[18px] leading-7 tracking-[-0.18px] text-[#4d5177]">
              Have a question that needs a human to answer? No problem.
            </p>
          </div>
        </Reveal>

        <Reveal
          delay={0.1}
          className="mt-14 flex w-full max-w-[798px] flex-col gap-4 bg-[#f5f5f5] p-6 text-left"
        >
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div
                key={f.q}
                className="overflow-hidden rounded-[16px] border border-[#e5e5e5] bg-white"
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className={`flex w-full justify-between gap-6 px-6 text-left ${
                    isOpen ? "items-start p-5" : "items-center py-4"
                  }`}
                  aria-expanded={isOpen}
                >
                  <span className="flex flex-1 flex-col gap-2">
                    <span className="text-[16px] font-medium leading-6 tracking-[-0.16px] text-[#00063d]">
                      {f.q}
                    </span>
                    {isOpen && (
                      <span className="text-[16px] font-normal leading-6 tracking-[-0.16px] text-[#4d5177]">
                        {f.a}
                      </span>
                    )}
                  </span>
                  <img
                    src={isOpen ? "/assets/faq/icon-minus.svg" : "/assets/faq/icon-plus.svg"}
                    alt=""
                    className="size-6 shrink-0"
                  />
                </button>
              </div>
            );
          })}
        </Reveal>
      </Container>
    </section>
  );
}
