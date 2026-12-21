"use client";

import PageGrid from "../PageGrid";
import SectionEyebrow from "../SectionEyebrow";
import Reveal from "@/lib/Reveal";
import useSlider from "./useSlider";
import SliderArrows from "./SliderArrows";

/* "Our Students, Our Pride" — dark panel with a slider of student
   achievement cards. Names, ages, achievements and photos are PLACEHOLDERS
   from the client's mock-up until the real students' content arrives. */

const SERIF = { fontFamily: "var(--font-dm-serif), Georgia, serif" } as const;

const TROPHY = (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="white" aria-hidden>
    <path d="M7 3h10v2h3v3a4 4 0 0 1-4 4h-.35A5 5 0 0 1 13 14.9V17h3v2H8v-2h3v-2.1A5 5 0 0 1 8.35 12H8a4 4 0 0 1-4-4V5h3zm0 4H6v1a2 2 0 0 0 1 1.73zm10 0v2.73A2 2 0 0 0 18 8V7z" />
  </svg>
);

const TILE = {
  green: "linear-gradient(180deg,#34c77b 0%,#1e9e5c 100%)",
  purple: "linear-gradient(180deg,#b061ff 0%,#8a2be2 100%)",
};

const STUDENTS = [
  {
    name: "Arjun Mehta",
    age: 10,
    feat: "Winner of the State Elementary Chess Championship 2024",
    photo: "/assets/trust/kid-1.webp",
    tile: TILE.green,
  },
  {
    name: "Rohani Singh",
    age: 20,
    feat: "Champion of the National Junior Chess Tournament 2024",
    photo: "/assets/trust/kid-2.webp",
    tile: TILE.purple,
  },
  {
    name: "Arjun Mehta",
    age: 10,
    feat: "Winner of the State Elementary Chess Championship 2024",
    photo: "/assets/trust/kid-1.webp",
    tile: TILE.green,
  },
  {
    name: "Rohani Singh",
    age: 20,
    feat: "Champion of the National Junior Chess Tournament 2024",
    photo: "/assets/trust/kid-2.webp",
    tile: TILE.purple,
  },
];

export default function StudentsPride() {
  const s = useSlider();
  return (
    <section id="our-students" className="relative bg-[#fcfcfc]">
      <PageGrid chessboard={false} bottomRule mobileGutter />
      <div className="relative mx-auto w-full max-w-[1328px] px-2 lg:w-[87.8%] lg:px-6">
        <div className="p-2 lg:p-4">
          <div className="relative overflow-hidden bg-[#0b0b0b] text-white">
            <div
              aria-hidden
              className="absolute inset-0 [--tile:80px] sm:[--tile:160px]"
              style={{
                backgroundImage: 'url("/assets/comparison-table/dark-chessboard.png")',
                backgroundSize: "var(--tile) var(--tile)",
                backgroundPosition: "center top",
              }}
            />
            <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,11,11,0)_0%,rgba(11,11,11,0.5)_45%,#0b0b0b_70%)]" />

            <Reveal className="relative mx-auto flex max-w-[640px] flex-col items-center gap-4 px-4 pb-10 pt-12 text-center sm:pb-12 sm:pt-16">
              <SectionEyebrow tone="pink">Why ChessCurve Wins</SectionEyebrow>
              <h2 className="text-[32px] font-medium leading-[1.15] tracking-[-1px] text-white sm:text-[40px] lg:text-[48px] lg:leading-[54px] lg:tracking-[-1.44px]">
                Our Students
                <br />
                <span
                  className="-mr-[0.12em] inline-block bg-[linear-gradient(140deg,#ff8633_0%,#ff6800_100%)] bg-clip-text pr-[0.12em] italic text-transparent"
                  style={SERIF}
                >
                  Our Pride
                </span>
              </h2>
              <p className="max-w-[440px] text-[16px] leading-6 text-[#a3a3a3]">
                A faculty of titled trainers — FIDE-rated, tournament-tested, and hand-selected for their teaching craft.
              </p>
            </Reveal>

            <div className="relative border-y border-white/[0.08] py-3 sm:py-4">
              <div
                ref={s.ref}
                className="flex snap-x snap-mandatory scroll-px-3 gap-3 overflow-x-auto px-3 [scrollbar-width:none] sm:scroll-px-4 sm:gap-4 sm:px-4 [&::-webkit-scrollbar]:hidden"
              >
                {STUDENTS.map((st, i) => (
                  <article
                    key={i}
                    className="flex w-[88%] shrink-0 snap-start gap-3 rounded-[16px] border border-white/[0.1] bg-[#262626] p-1.5 sm:w-[440px] sm:gap-4"
                  >
                    <div className="w-[38%] shrink-0 overflow-hidden rounded-[12px] bg-[#d9d9d9] sm:w-[150px]">
                      <img decoding="async" src={st.photo} alt={st.name} className="aspect-[121/158] h-full w-full object-cover" />
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col py-2 pr-2 sm:py-3 sm:pr-3">
                      <div className="flex items-start justify-between gap-2">
                        <span
                          className="flex size-10 shrink-0 items-center justify-center rounded-[10px] shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]"
                          style={{ backgroundImage: st.tile }}
                        >
                          {TROPHY}
                        </span>
                        <span className="flex items-center gap-1.5 rounded-[6px] border border-white/[0.15] bg-white px-1.5 py-0.5 text-[10px] font-semibold text-[#0b0b0b]">
                          <img src="/assets/flags/in.svg" alt="" aria-hidden className="h-2.5 w-auto" />
                          INDIA
                        </span>
                      </div>
                      <h3 className="mt-3 text-[15px] font-medium leading-5 text-white sm:text-[16px]">{st.name}</h3>
                      <p className="text-[12px] text-[#9a9a9a]">Age {st.age}</p>
                      <div className="my-2.5 h-px bg-white/[0.1] sm:my-3" />
                      <p className="text-[13px] font-medium leading-5 text-[#ff8633] sm:text-[15px] sm:leading-6">{st.feat}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className="relative py-5">
              <SliderArrows {...s} dark label="student" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
