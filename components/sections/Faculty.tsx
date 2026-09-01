"use client";

import { useRef } from "react";
import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";

/* Figma "Journey section" / Faculty (node 1269:602), 1512 × 906.
   Eyebrow + 48px headline + 18px description, then a horizontally scrolling
   slider of 294px coach cards framed by full-width hairlines, and prev / next
   arrow buttons. Per-coach photo width/height/top are taken straight from the
   Figma image layers. */

const COACHES = [
  { name: "Arjun Mehta", rating: "2350", tag: "GM", accent: "#ff6800", fade: "#ffede0", photo: "/assets/faculty/coach-arjun-mehta.png", photoW: 302, photoH: 411, photoTop: -9 },
  { name: "Nisha Verma", rating: "2050", tag: "IM", accent: "#9c33ff", fade: "#ecd7ff", photo: "/assets/faculty/coach-nisha-verma.png", photoW: 235, photoH: 352, photoTop: 0 },
  { name: "Rohan Singh", rating: "2450", tag: "FM", accent: "#ec1380", fade: "#fcdaeb", photo: "/assets/faculty/coach-rohan-singh.png", photoW: 311, photoH: 544, photoTop: 4 },
  { name: "Dev Anand", rating: "3100", tag: "FIDE Instructor", accent: "#335cff", fade: "#ddecf9", photo: "/assets/faculty/coach-dev-anand.png", photoW: 281, photoH: 421, photoTop: 0 },
];

// ~40.66px chessboard shown at half strength inside each card image (Figma "Pattern").
const CHECKER =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='81.31' height='81.31'%3E%3Crect x='40.66' width='40.66' height='40.66' fill='white' fill-opacity='0.45'/%3E%3Crect y='40.66' width='40.66' height='40.66' fill='white' fill-opacity='0.45'/%3E%3C/svg%3E\")";

export default function Faculty() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollByCard = (dir: 1 | -1) => {
    trackRef.current?.scrollBy({ left: dir * 318, behavior: "smooth" });
  };

  return (
    <section id="coaches" className="relative bg-[#fcfcfc]">
      <PageGrid chessboard={false} bottomRule />

      <div className="relative mx-auto w-full max-w-[1328px] px-6">
        <div className="flex flex-col items-center gap-14 pb-4 pt-20">
          {/* content box — Figma "Content Box" 1269:606 */}
          <Reveal className="flex w-full max-w-[540px] flex-col items-center gap-5 px-10 text-center">
            <span className="inline-flex items-center gap-2 rounded-[120px] border border-[#e5e5e5] bg-white py-1.5 pl-1.5 pr-4 drop-shadow-[0px_48px_6.5px_rgba(0,0,0,0),0px_31px_6px_rgba(0,0,0,0.01),0px_17px_5px_rgba(0,0,0,0.03),0px_8px_4px_rgba(0,0,0,0.04),0px_2px_2px_rgba(0,0,0,0.05)]">
              <img src="/assets/faculty/eyebrow-graduation-cap.png" alt="" className="size-6 object-contain" />
              <span className="text-[15px] leading-5 text-[#00063d]">Meet our FIDE coaches</span>
            </span>

            <div className="flex flex-col items-center gap-4">
              <h2 className="flex flex-col whitespace-nowrap text-[48px] leading-[1.1]">
                <span className="font-medium tracking-[-1.44px] text-[#00063d]">Meet the faculty</span>
                <span
                  className="bg-[linear-gradient(107.32deg,#ff8633_5%,#ff6800_96%)] bg-clip-text italic tracking-[-0.96px] text-transparent"
                  style={{ fontFamily: "var(--font-dm-serif), Georgia, serif" }}
                >
                  behind every champion.
                </span>
              </h2>
              <p className="text-[18px] leading-7 tracking-[-0.18px] text-[#4d5177]">
                A faculty of titled trainers — FIDE-rated, tournament-tested, and hand-selected for
                their teaching craft.
              </p>
            </div>
          </Reveal>

          {/* slider + arrows — Figma "Div" 1269:615 */}
          <div className="w-full">
            <div className="relative border-y border-[#e5e5e5]">
              <div
                ref={trackRef}
                className="flex gap-6 overflow-x-auto scroll-smooth py-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {COACHES.map((c) => (
                  <div
                    key={c.name}
                    className="flex w-[294px] shrink-0 flex-col overflow-hidden rounded-[16px] border border-[#e5e6ec] bg-white p-1"
                  >
                    <div
                      className="relative h-[344px] overflow-hidden rounded-[12px]"
                      style={{ backgroundColor: c.fade }}
                    >
                      <div
                        aria-hidden
                        className="absolute inset-0"
                        style={{ backgroundImage: CHECKER, backgroundSize: "81.31px 81.31px" }}
                      />
                      <div
                        aria-hidden
                        className="absolute inset-x-0 top-0 h-[226px]"
                        style={{ backgroundImage: `linear-gradient(to bottom, ${c.fade}, rgba(255,255,255,0))` }}
                      />
                      <img
                        src={c.photo}
                        alt={c.name}
                        className="absolute left-1/2 max-w-none -translate-x-1/2 object-cover"
                        style={{ width: c.photoW, height: c.photoH, top: c.photoTop }}
                      />
                      <span
                        className="absolute right-2 top-2 inline-flex items-center whitespace-nowrap rounded-[120px] border border-white/[0.12] px-3 py-1.5 text-[15px] font-medium leading-5 text-white shadow-[0px_1px_2px_0px_rgba(14,18,27,0.24)]"
                        style={{
                          backgroundImage: `linear-gradient(180deg,rgba(255,255,255,0.2) 0%,rgba(255,255,255,0) 100%),linear-gradient(90deg,${c.accent},${c.accent})`,
                        }}
                      >
                        {c.tag}
                      </span>
                    </div>
                    <div className="flex flex-col gap-0.5 p-3 text-left">
                      <p className="text-[16px] font-medium leading-6 tracking-[-0.48px] text-[#00063d]">
                        {c.name}
                      </p>
                      <p className="text-[14px] leading-5 tracking-[-0.14px] text-[#4d5177]">
                        FIDE Rating · {c.rating}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-center gap-3 pt-4">
              <button
                type="button"
                aria-label="Previous coach"
                onClick={() => scrollByCard(-1)}
                className="rounded-[10px] border border-[#cccdd8] bg-[linear-gradient(180deg,rgba(255,255,255,0.2)_0%,rgba(255,255,255,0)_100%),linear-gradient(90deg,#fff,#fff)] p-3 shadow-[0px_1px_2px_0px_rgba(14,18,27,0.24)] transition-colors hover:bg-[#fafafa]"
              >
                <img src="/assets/faculty/arrow-left.svg" alt="" className="size-6" />
              </button>
              <button
                type="button"
                aria-label="Next coach"
                onClick={() => scrollByCard(1)}
                className="rounded-[10px] border border-[#cccdd8] bg-[linear-gradient(180deg,rgba(255,255,255,0.2)_0%,rgba(255,255,255,0)_100%),linear-gradient(90deg,#fff,#fff)] p-3 shadow-[0px_1px_2px_0px_rgba(14,18,27,0.24)] transition-colors hover:bg-[#fafafa]"
              >
                <img src="/assets/faculty/arrow-right.svg" alt="" className="size-6" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
