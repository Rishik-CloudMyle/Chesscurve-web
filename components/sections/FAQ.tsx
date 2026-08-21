"use client";

import { useState } from "react";
import Reveal from "@/lib/Reveal";
import { Container, Eyebrow, Heading } from "../ui";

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
    <section id="faqs" className="bg-white py-20">
      <Container className="flex flex-col items-center text-center">
        <Reveal className="flex max-w-[768px] flex-col items-center gap-5">
          <Eyebrow>
            <img src="/assets/faq/graduation-cap.png" alt="" className="h-6 w-6" />
            FAQs
          </Eyebrow>
          <Heading>
            Everything you <em>need to know.</em>
          </Heading>
          <p className="max-w-[622px] text-lg leading-relaxed text-ink-soft">
            Have a question that needs a human to answer? No problem.
          </p>
        </Reveal>

        <Reveal
          delay={0.1}
          className="mt-10 flex w-full max-w-[846px] flex-col gap-3 rounded-2xl bg-paper-muted p-6 text-left"
        >
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="overflow-hidden rounded-2xl border border-line bg-white">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-6 px-6 py-4 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="text-base font-medium tracking-tight text-ink">{f.q}</span>
                  <img
                    src={isOpen ? "/assets/faq/icon-minus.svg" : "/assets/faq/icon-plus.svg"}
                    alt=""
                    className="h-6 w-6 shrink-0"
                  />
                </button>
                {isOpen && (
                  <p className="px-6 pb-5 text-base leading-relaxed text-ink-soft">{f.a}</p>
                )}
              </div>
            );
          })}
        </Reveal>
      </Container>
    </section>
  );
}
