"use client";
import { useState } from "react";
import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";
import { Container } from "../ui";

const SHEEN_WHITE =
  "linear-gradient(180deg,rgba(255,255,255,0.2) 0%,rgba(255,255,255,0) 100%),linear-gradient(90deg,#fff,#fff)";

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
    <section className="relative bg-[#fcfcfc]">
      <PageGrid chessboard={false} />
      <Container className="relative flex flex-col items-center text-center">
        <Reveal className="flex max-w-[540px] flex-col items-center gap-5 px-10 pt-16">
          <span className="inline-flex items-center gap-2 rounded-[120px] border border-[#e5e5e5] bg-white py-1.5 pl-1.5 pr-4 drop-shadow-[0px_48px_6.5px_rgba(0,0,0,0),0px_31px_6px_rgba(0,0,0,0.01),0px_17px_5px_rgba(0,0,0,0.03),0px_8px_4px_rgba(0,0,0,0.04),0px_2px_2px_rgba(0,0,0,0.05)]">
            <img src="/assets/testimonials/graduation-cap.png" alt="" className="size-6 object-contain" />
            <span className="text-[15px] leading-5 text-[#00063d]">Success stories</span>
          </span>
          <div className="flex flex-col items-center gap-4">
            <h2 className="flex flex-col whitespace-nowrap text-[48px] leading-[1.1]">
              <span className="font-medium tracking-[-1.44px] text-[#00063d]">Trusted by parents.</span>
              <span
                className="bg-[linear-gradient(104deg,#ff8633_5%,#ff6800_96%)] bg-clip-text italic tracking-[-0.96px] text-transparent"
                style={{ fontFamily: "var(--font-dm-serif), Georgia, serif" }}
              >
                Loved by students.
              </span>
            </h2>
            <p className="text-[18px] leading-7 tracking-[-0.18px] text-[#4d5177]">
              98% parent satisfaction. Every success has a story. Every story begins at ChessCurve.
            </p>
          </div>
        </Reveal>

        <div className="relative mt-14 w-full border-y border-[#e5e5e5] bg-[#f5f5f5] px-2 py-6">
          <Reveal
            delay={0.1}
            className="mx-auto flex w-full max-w-[1024px] flex-col overflow-hidden rounded-[16px] border border-[#e5e6ec] bg-white text-left sm:flex-row"
          >
            <div className="shrink-0 self-stretch p-6 sm:w-[355px]">
              <div
                className="relative h-[280px] w-full overflow-hidden rounded-[8px] sm:h-[396px]"
                style={{ backgroundColor: "#ecd7ff" }}
              >
                <img
                  src="/assets/testimonials/parent-child-photo.png"
                  alt="ChessCurve parent and student"
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[150px] bg-gradient-to-b from-transparent to-black" />
                <button className="absolute bottom-4 left-4 flex items-center gap-2 text-[14px] leading-5 tracking-[-0.42px] text-white">
                  <img src="/assets/testimonials/play-icon.svg" alt="" className="size-6" />
                  Watch
                </button>
              </div>
            </div>

            <div className="relative flex flex-1 flex-col gap-6 p-6 sm:p-10">
              <div className="flex flex-1 flex-col gap-5">
                <span className="text-[12px] font-semibold leading-4 text-[#9c33ff]">
                  ❤️ PARENT APPROVED
                </span>
                <p
                  className="text-[24px] italic leading-[1.3] tracking-[-0.24px] text-[#00063d]"
                  style={{ fontFamily: "var(--font-dm-serif), Georgia, serif" }}
                >
                  {t.quote}
                </p>
              </div>
              <img
                src="/assets/testimonials/quote-decorative.webp"
                alt=""
                className="pointer-events-none absolute bottom-4 right-4 h-[110px] w-[110px] opacity-50 sm:h-[162px] sm:w-[162px]"
              />
              <div className="relative z-10 flex flex-col gap-0.5">
                <p className="text-[16px] font-medium leading-6 tracking-[-0.48px] text-[#00063d]">{t.name}</p>
                <p className="text-[14px] leading-5 tracking-[-0.14px] text-[#666a8b]">{t.role}</p>
              </div>
            </div>
          </Reveal>

          <div className="mt-4 flex items-center justify-center gap-3">
            <button
              type="button"
              aria-label="Previous testimonial"
              onClick={() => go(-1)}
              className="flex items-center justify-center rounded-[10px] border border-[#cccdd8] p-3 shadow-[0px_1px_2px_0px_rgba(14,18,27,0.24)] transition-colors hover:bg-[#fafafa]"
              style={{ backgroundImage: SHEEN_WHITE }}
            >
              <img src="/assets/testimonials/chevron.svg" alt="" className="size-6 rotate-180" />
            </button>
            <button
              type="button"
              aria-label="Next testimonial"
              onClick={() => go(1)}
              className="flex items-center justify-center rounded-[10px] border border-[#cccdd8] p-3 shadow-[0px_1px_2px_0px_rgba(14,18,27,0.24)] transition-colors hover:bg-[#fafafa]"
              style={{ backgroundImage: SHEEN_WHITE }}
            >
              <img src="/assets/testimonials/chevron.svg" alt="" className="size-6" />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
