"use client";
import { useState } from "react";
import Reveal from "@/lib/Reveal";
import { Container, Heading } from "../ui";

const QUOTES = [
  {
    quote:
      '"Before ChessCurve, my son enjoyed chess. Today, he follows a structured learning path with clear goals, regular assessments, and visible improvement. The monthly mentor meetings keep us informed every step of the journey."',
    name: "Priya Shah",
    role: "Parent of Aarav • Grade 5",
  },
  {
    quote:
      '"The semester system made all the difference — she always knows what she\'s working towards next, instead of just showing up to another class."',
    name: "Kabir Malhotra",
    role: "Parent of Diya • Grade 6",
  },
  {
    quote:
      '"As a coach, the AI progress reports save me hours every week and let me actually focus on teaching, not admin."',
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
    <section className="bg-white py-4">
      <Container className="flex flex-col items-center text-center">
        <Reveal className="flex flex-col items-center gap-4 px-10 pt-16">
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white py-1.5 pl-1.5 pr-4 shadow-sm">
            <img src="/assets/testimonials/graduation-cap.png" alt="" className="h-6 w-6" />
            <span className="text-[15px] text-navy">Success stories</span>
          </span>
          <Heading>
            Trusted by parents. <em>Loved by students.</em>
          </Heading>
          <p className="max-w-[460px] text-lg leading-7 tracking-[-0.18px] text-ink-soft">
            <span className="font-medium text-purple">98% parent satisfaction.</span> Every success
            has a story. Every story begins at ChessCurve.
          </p>
        </Reveal>

        <div className="mt-14 w-full bg-paper-muted p-6">
          <Reveal
            delay={0.1}
            className="mx-auto flex w-full max-w-[1024px] flex-col overflow-hidden rounded-2xl border border-line bg-white text-left sm:flex-row"
          >
            <div className="shrink-0 self-stretch p-6">
              <div className="relative h-[280px] w-full overflow-hidden rounded-lg bg-paper-muted sm:h-[396px] sm:w-[320px]">
                <img
                  src="/assets/testimonials/parent-child-photo.png"
                  alt="ChessCurve parent and student"
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[150px] bg-gradient-to-b from-transparent to-black" />
                <button className="absolute bottom-4 left-4 flex items-center gap-2 text-sm text-white">
                  <img src="/assets/testimonials/play-icon.svg" alt="" className="h-6 w-6" />
                  Watch
                </button>
              </div>
            </div>

            <div className="relative flex flex-1 flex-col gap-5 p-6 sm:p-10">
              <span className="text-[12px] font-semibold uppercase tracking-[0.48px] text-purple">
                ❤️ Parent approved
              </span>
              <p className="font-serif text-2xl italic leading-7 tracking-[-0.24px] text-ink">
                {t.quote}
              </p>
              <img
                src="/assets/testimonials/quote-decorative.webp"
                alt=""
                className="pointer-events-none absolute bottom-4 right-4 h-[100px] w-[100px] opacity-50 sm:h-[140px] sm:w-[140px]"
              />
              <div className="relative z-10 flex flex-col gap-0.5">
                <p className="text-base font-medium text-navy">{t.name}</p>
                <p className="text-sm text-ink-soft">{t.role}</p>
              </div>
            </div>
          </Reveal>

          <div className="mt-4 flex items-center justify-center gap-3">
            <button
              aria-label="Previous testimonial"
              onClick={() => go(-1)}
              className="flex h-11 w-11 items-center justify-center rounded-[10px] border border-line-strong bg-white shadow-sm transition-colors hover:bg-paper-muted"
            >
              <img src="/assets/testimonials/chevron.svg" alt="" className="h-5 w-5 rotate-180" />
            </button>
            <button
              aria-label="Next testimonial"
              onClick={() => go(1)}
              className="flex h-11 w-11 items-center justify-center rounded-[10px] border border-line-strong bg-white shadow-sm transition-colors hover:bg-paper-muted"
            >
              <img src="/assets/testimonials/chevron.svg" alt="" className="h-5 w-5" />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
