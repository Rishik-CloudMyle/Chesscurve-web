"use client";

import PageGrid from "../PageGrid";
import SectionEyebrow from "../SectionEyebrow";
import Reveal from "@/lib/Reveal";
import useSlider from "./useSlider";
import SliderArrows from "./SliderArrows";

/* "Meet the Faculty Behind Every Champion" — FIDE coach cards with a title
   badge (GM / IM / FM / FIDE Instructor). 4 across on desktop, a swipeable
   slider below that. Names, ratings and photos are PLACEHOLDERS from the
   client's mock-up until the real faculty content arrives. */

const SERIF = { fontFamily: "var(--font-dm-serif), Georgia, serif" } as const;

const COACHES = [
  { name: "Arjun Mehta", rating: 2350, title: "GM", badge: "#ff6800", photo: "/assets/trust/coach-1.webp" },
  { name: "Nisha Verma", rating: 2050, title: "IM", badge: "#9c33ff", photo: "/assets/trust/coach-2.webp" },
  { name: "Rohan Singh", rating: 2450, title: "FM", badge: "#ec1380", photo: "/assets/trust/coach-3.webp" },
  { name: "Dev Anand", rating: 3100, title: "FIDE Instructor", badge: "#1f4ff0", photo: "/assets/trust/coach-4.webp" },
];

export default function Faculty() {
  const s = useSlider();
  return (
    <section id="faculty" className="relative bg-[#fcfcfc]">
      <PageGrid chessboard={false} bottomRule mobileGutter />
      <div className="relative mx-auto w-full max-w-[1328px] px-2 lg:w-[87.8%] lg:px-6">
        <Reveal className="mx-auto flex max-w-[640px] flex-col items-center gap-4 px-2 pb-10 pt-12 text-center sm:pb-12 sm:pt-16">
          <SectionEyebrow tone="purple">Meet Our FIDE Coaches</SectionEyebrow>
          <h2 className="text-[32px] font-medium leading-[1.15] tracking-[-1px] text-[#0b0b0b] sm:text-[40px] lg:text-[48px] lg:leading-[54px] lg:tracking-[-1.44px]">
            Meet the Faculty
            <br />
            Behind{" "}
            <span
              className="-mr-[0.12em] inline-block bg-[linear-gradient(140deg,#ff8633_0%,#ff6800_100%)] bg-clip-text pr-[0.12em] italic text-transparent"
              style={SERIF}
            >
              Every Champion
            </span>
          </h2>
          <p className="max-w-[440px] text-[16px] leading-6 text-[#535353]">
            A faculty of titled trainers — FIDE-rated, tournament-tested, and hand-selected for their teaching craft.
          </p>
        </Reveal>
      </div>

      {/* full-width band between hairlines, cards inside the column */}
      <div className="relative border-y border-[#e6e6e6] bg-[#f7f7f7]">
        <div className="relative mx-auto w-full max-w-[1328px] px-2 py-3 lg:w-[87.8%] lg:px-6 lg:py-4">
          <div
            ref={s.ref}
            className="flex snap-x snap-mandatory gap-3 overflow-x-auto [scrollbar-width:none] lg:gap-4 [&::-webkit-scrollbar]:hidden"
          >
            {COACHES.map((c) => (
              <article
                key={c.name}
                className="w-[72%] shrink-0 snap-start rounded-[14px] border border-[#ececec] bg-white p-2 shadow-[0px_1px_2px_rgba(0,0,0,0.04)] sm:w-[calc((100%-24px)/3)] lg:w-[calc((100%-48px)/4)]"
              >
                <div className="relative aspect-[174/210] overflow-hidden rounded-[10px] bg-[#f3f3f3]">
                  <img decoding="async" src={c.photo} alt={c.name} className="h-full w-full object-cover" />
                  <span
                    className="absolute right-2 top-2 rounded-full px-2.5 py-1 text-[12px] font-medium leading-4 text-white shadow-[0px_1px_2px_rgba(0,0,0,0.2)]"
                    style={{ backgroundColor: c.badge }}
                  >
                    {c.title}
                  </span>
                </div>
                <div className="px-1.5 pb-1.5 pt-3">
                  <h3 className="text-[15px] font-medium leading-5 text-[#0b0b0b]">{c.name}</h3>
                  <p className="mt-0.5 text-[13px] leading-5 text-[#6b6b6b]">FIDE Rating · {c.rating}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
      {/* arrows only matter when the row overflows (below lg) */}
      <div className="relative py-5 lg:hidden">
        <SliderArrows {...s} label="coach" />
      </div>
      <div className="hidden h-12 lg:block" />
    </section>
  );
}
