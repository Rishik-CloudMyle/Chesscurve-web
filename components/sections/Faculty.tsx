"use client";

import { useRef } from "react";
import Reveal from "@/lib/Reveal";
import { Container, Heading } from "../ui";

// Photo width/height/top are copied exactly from Figma per coach — each
// portrait is individually sized and positioned there (not a generic center
// crop), so we reproduce that instead of relying on object-cover to guess.
const COACHES = [
  { name: "Arjun Mehta", rating: "2350", tag: "GM", accent: "#f97316", fade: "#ffede0", photo: "/assets/faculty/coach-arjun-mehta.png", photoW: 302, photoH: 411, photoTop: -9 },
  { name: "Nisha Verma", rating: "2050", tag: "IM", accent: "#9c33ff", fade: "#ecd7ff", photo: "/assets/faculty/coach-nisha-verma.png", photoW: 235, photoH: 352, photoTop: 0 },
  { name: "Rohan Singh", rating: "2450", tag: "FM", accent: "#ec1380", fade: "#fcdaeb", photo: "/assets/faculty/coach-rohan-singh.png", photoW: 311, photoH: 544, photoTop: 4 },
  { name: "Dev Anand", rating: "3100", tag: "FIDE Instructor", accent: "#335cff", fade: "#ddecf9", photo: "/assets/faculty/coach-dev-anand.png", photoW: 281, photoH: 421, photoTop: 0 },
];

export default function Faculty() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollByCard = (dir: 1 | -1) => {
    trackRef.current?.scrollBy({ left: dir * 318, behavior: "smooth" });
  };

  return (
    <section id="coaches" className="bg-white px-6 py-4">
      <Container className="border-y border-line py-16">
        <Reveal className="flex flex-col items-center gap-4 px-10 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white py-1.5 pl-1.5 pr-4 shadow-sm">
            <img src="/assets/faculty/eyebrow-graduation-cap.png" alt="" className="h-6 w-6" />
            <span className="text-[15px] text-navy">Meet our FIDE coaches</span>
          </span>
          <Heading className="!leading-[1.1] !tracking-[-1.44px]">
            Meet the faculty <em>behind every champion.</em>
          </Heading>
          <p className="max-w-xl text-lg leading-[28px] tracking-[-0.18px] text-ink-soft">
            A faculty of titled trainers — FIDE-rated, tournament-tested, and hand-selected for
            their teaching craft.
          </p>
        </Reveal>

        <div className="mt-14 border-y border-line">
          <div ref={trackRef} className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth py-4 [scrollbar-width:none]">
            {COACHES.map((c) => (
              <div
                key={c.name}
                className="flex w-[294px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-[#e5e6ec] bg-white p-1"
              >
                <div className="relative h-[344px] overflow-hidden rounded-xl">
                  <div
                    className="absolute inset-0"
                    style={{
                      backgroundImage: `repeating-linear-gradient(45deg, ${c.accent}1a 0px, ${c.accent}1a 10px, transparent 10px, transparent 20px), linear-gradient(to bottom, ${c.fade}, transparent 66%)`,
                    }}
                  />
                  <img
                    src={c.photo}
                    alt={c.name}
                    className="absolute left-1/2 -translate-x-1/2 object-cover"
                    style={{ width: c.photoW, height: c.photoH, top: c.photoTop }}
                  />
                  <span
                    className="absolute right-2 top-2 whitespace-nowrap rounded-full border border-white/[0.12] px-3 py-1.5 text-[15px] font-medium text-white shadow-[0_1px_2px_rgba(14,18,27,0.24)]"
                    style={{
                      backgroundImage: `linear-gradient(180deg, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0) 100%), linear-gradient(90deg, ${c.accent}, ${c.accent})`,
                    }}
                  >
                    {c.tag}
                  </span>
                </div>
                <div className="flex flex-col gap-0.5 p-3 text-center">
                  <p className="text-base font-medium tracking-[-0.48px] text-navy">{c.name}</p>
                  <p className="text-sm tracking-[-0.14px] text-ink-soft">FIDE Rating · {c.rating}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-center gap-3 pt-4">
          <button
            aria-label="Previous coach"
            onClick={() => scrollByCard(-1)}
            className="rounded-[10px] border border-[#cccdd8] bg-gradient-to-b from-white/20 to-transparent bg-white p-3 shadow-[0_1px_2px_rgba(14,18,27,0.24)] transition-colors hover:bg-paper-muted"
          >
            <img src="/assets/faculty/arrow-left.svg" alt="" className="h-6 w-6" />
          </button>
          <button
            aria-label="Next coach"
            onClick={() => scrollByCard(1)}
            className="rounded-[10px] border border-[#cccdd8] bg-gradient-to-b from-white/20 to-transparent bg-white p-3 shadow-[0_1px_2px_rgba(14,18,27,0.24)] transition-colors hover:bg-paper-muted"
          >
            <img src="/assets/faculty/arrow-right.svg" alt="" className="h-6 w-6" />
          </button>
        </div>
      </Container>
    </section>
  );
}
