"use client";

import Reveal from "@/lib/Reveal";
import { Container, Eyebrow, Heading } from "../ui";

const STUDENTS = [
  {
    name: "Arjun Mehta",
    age: 10,
    win: "Winner of the State Elementary Chess Championship 2024",
    photo: "/assets/student-pride/student-1.png",
    iconBg: "linear-gradient(90deg, #118a5b 0%, #118a5b 100%)",
  },
  {
    name: "Rohani Singh",
    age: 20,
    win: "Champion of the National Junior Chess Tournament 2024",
    photo: "/assets/student-pride/student-2.png",
    iconBg: "linear-gradient(90deg, #9c33ff 0%, #9c33ff 100%)",
  },
  {
    name: "Rohani Singh",
    age: 20,
    win: "Champion of the National Junior Chess Tournament 2024",
    photo: "/assets/student-pride/student-3.png",
    iconBg: "linear-gradient(90deg, #9c33ff 0%, #9c33ff 100%)",
  },
];

export default function StudentPride() {
  const scrollByCard = (dir: 1 | -1) => {
    const el = document.getElementById("student-pride-track");
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    const step = card ? card.offsetWidth + 24 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section className="relative overflow-hidden bg-[#0b0b0b] py-16 text-white">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[711px] w-full max-w-[1280px] -translate-x-1/2 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "url(/assets/student-pride/pattern-dark.png)",
            backgroundSize: "160px 160px",
            backgroundPosition: "top left",
          }}
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(to bottom, transparent 0%, #0b0b0b 45%, #0b0b0b 100%)" }}
        />
      </div>

      <Container className="relative flex flex-col items-center text-center">
        <Reveal className="flex max-w-[572px] flex-col items-center gap-5 px-6">
          <Eyebrow tone="dark">
            <img src="/assets/student-pride/graduation-cap.png" alt="" className="h-6 w-6" />
            Why Chesscurve Wins
          </Eyebrow>
          <Heading tone="dark">
            Our students <em>Our pride</em>
          </Heading>
          <p className="max-w-[460px] text-lg leading-7 tracking-[-0.18px] text-white/60">
            A faculty of titled trainers — FIDE-rated, tournament-tested, and hand-selected for
            their teaching craft.
          </p>
        </Reveal>

        <Reveal
          id="student-pride-track"
          stagger
          className="mt-14 flex w-full snap-x snap-mandatory gap-6 overflow-x-auto border-y border-white/10 px-1 py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {STUDENTS.map((s, i) => (
            <div
              key={`${s.name}-${i}`}
              data-card
              className="flex w-[300px] shrink-0 snap-start gap-0 rounded-2xl border border-white/20 bg-[#272727] p-1 text-left sm:w-[420px] md:w-[540px]"
            >
              <div className="h-[248px] w-[150px] shrink-0 overflow-hidden rounded-xl bg-[#272727] sm:w-[170px] md:w-[190px]">
                <img src={s.photo} alt={s.name} className="h-full w-full object-cover" />
              </div>
              <div className="relative flex flex-1 flex-col gap-5 p-4">
                <div className="flex flex-col items-start gap-4">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-[10px] border-[1.5px] border-white/10 shadow-[0_2.4px_0_0_rgba(255,255,255,0.1)]"
                    style={{ backgroundImage: s.iconBg }}
                  >
                    <img src="/assets/student-pride/trophy-icon.svg" alt="" className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-lg font-semibold tracking-tight text-white">{s.name}</p>
                    <p className="text-sm text-white/60">Age {s.age}</p>
                  </div>
                  <div className="absolute right-0 top-0 flex items-center gap-1.5 rounded-lg border border-white/20 bg-[#1a1a1a] px-1.5 py-1 shadow-sm">
                    <img
                      src="/assets/student-pride/flag-india.svg"
                      alt=""
                      className="h-[18px] w-6 rounded-sm"
                    />
                    <span className="text-xs font-semibold uppercase tracking-wide text-white">INDIA</span>
                  </div>
                </div>
                <div className="h-px w-full bg-white/10" />
                <p
                  className="bg-clip-text text-lg font-medium leading-relaxed tracking-[-0.18px] text-transparent"
                  style={{ backgroundImage: "linear-gradient(136deg, #ff8633 0%, #ff6800 100%)" }}
                >
                  {s.win}
                </p>
              </div>
            </div>
          ))}
        </Reveal>

        <div className="mt-4 flex items-center justify-center gap-3">
          <button
            type="button"
            aria-label="Previous student"
            onClick={() => scrollByCard(-1)}
            className="flex h-11 w-11 items-center justify-center rounded-[10px] border border-white/20 bg-white/10 shadow-[0_1px_2px_0_rgba(14,18,27,0.24)] transition-colors hover:bg-white/20"
          >
            <img src="/assets/student-pride/arrow-right.svg" alt="" className="h-6 w-6 rotate-180 invert" />
          </button>
          <button
            type="button"
            aria-label="Next student"
            onClick={() => scrollByCard(1)}
            className="flex h-11 w-11 items-center justify-center rounded-[10px] border border-white/20 bg-white/10 shadow-[0_1px_2px_0_rgba(14,18,27,0.24)] transition-colors hover:bg-white/20"
          >
            <img src="/assets/student-pride/arrow-right.svg" alt="" className="h-6 w-6 invert" />
          </button>
        </div>
      </Container>
    </section>
  );
}
