"use client";
import { useState } from "react";
import Reveal from "@/lib/Reveal";
import { Container, Heading } from "../ui";

const QUOTES = [
  {
    quote:
      "Before ChessCurve, my son enjoyed chess. Today, he follows a structured learning path with clear goals, regular assessments, and visible improvement. The monthly mentor meetings keep me informed every step of the journey.",
    name: "Priya Shah",
    role: "Parent of Aarav, Grade 3",
  },
  {
    quote:
      "The semester system made all the difference — she always knows what she's working towards next, instead of just showing up to another class.",
    name: "Kabir Malhotra",
    role: "Parent of Diya, Grade 6",
  },
  {
    quote:
      "As a coach, the AI progress reports save me hours every week and let me actually focus on teaching, not admin.",
    name: "Coach Ritu Nair",
    role: "FIDE Coach, ChessCurve",
  },
];

export default function Testimonials() {
  const [i, setI] = useState(0);
  const t = QUOTES[i];

  function go(delta: number) {
    setI((v) => (v + delta + QUOTES.length) % QUOTES.length);
  }

  return (
    <section className="bg-paper-muted py-20">
      <Container className="flex flex-col items-center text-center">
        <Reveal className="flex flex-col items-center gap-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white py-1.5 pl-1.5 pr-4 shadow-sm">
            <img src="/assets/testimonials/graduation-cap.png" alt="" className="h-6 w-6" />
            <span className="text-[15px] text-navy">Success stories</span>
          </span>
          <Heading>
            Trusted by parents. <em>Loved by students.</em>
          </Heading>
          <p className="max-w-xl text-ink-soft">
            98% parent satisfaction. Every success has a story — every story begins at ChessCurve.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-10 flex w-full max-w-3xl flex-col items-center gap-0 overflow-hidden rounded-3xl border border-line bg-white shadow-sm sm:flex-row">
          <img
            src="/assets/testimonials/parent-child-photo.png"
            alt="ChessCurve parent and student"
            className="h-56 w-full object-cover sm:h-auto sm:w-[240px] sm:self-stretch"
          />
          <div className="flex flex-1 flex-col items-start gap-4 p-8 text-left">
            <img src="/assets/testimonials/quote-mark.svg" alt="" className="h-8 w-8 opacity-40" />
            <p className="balance text-lg italic leading-relaxed text-ink">{t.quote}</p>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-purple-soft to-mint text-sm font-bold text-ink">
                {t.name.split(" ").map((n) => n[0]).join("")}
              </div>
              <div>
                <p className="text-sm font-bold text-ink">{t.name}</p>
                <p className="text-xs text-ink-faint">{t.role}</p>
              </div>
            </div>

            <div className="flex w-full items-center justify-between pt-2">
              <div className="flex gap-2">
                {QUOTES.map((_, idx) => (
                  <button
                    key={idx}
                    aria-label={`Show testimonial ${idx + 1}`}
                    onClick={() => setI(idx)}
                    className={`h-2 w-2 rounded-full transition-colors ${idx === i ? "bg-orange" : "bg-line"}`}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                <button
                  aria-label="Previous testimonial"
                  onClick={() => go(-1)}
                  className="rounded-lg border border-line-strong p-2 transition-colors hover:bg-paper-muted"
                >
                  <img src="/assets/testimonials/chevron.svg" alt="" className="h-4 w-4 rotate-180" />
                </button>
                <button
                  aria-label="Next testimonial"
                  onClick={() => go(1)}
                  className="rounded-lg border border-line-strong p-2 transition-colors hover:bg-paper-muted"
                >
                  <img src="/assets/testimonials/chevron.svg" alt="" className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
