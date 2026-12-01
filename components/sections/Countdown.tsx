"use client";

import { useEffect, useState } from "react";
import Reveal from "@/lib/Reveal";
import useInView from "@/lib/useInView";
import PageGrid from "../PageGrid";
import SectionEyebrow from "../SectionEyebrow";
import { Container } from "../ui";

/* Figma "Programs Sections" / countdown redesign (node 5436:2942):
   eyebrow + two-line headline with lock / "12" emoji, "TIME REMAINING",
   four flip-style cards (Days / Hours / Minutes / Seconds) and a slots line.
   Section fills the viewport height; content sits in a 90%-wide column. */

// Pre-registration closes at this instant. Adjust as the launch date firms up.
const DEADLINE = new Date("2026-12-11T23:59:59+05:30").getTime();

type UnitStyle = { label: string; num: string; tint: string; ring: string; grad: string };

function parts(msLeft: number) {
  const s = Math.max(0, Math.floor(msLeft / 1000));
  const p2 = (n: number) => String(n).padStart(2, "0");
  return [
    p2(Math.floor(s / 86400)),
    p2(Math.floor((s % 86400) / 3600)),
    p2(Math.floor((s % 3600) / 60)),
    p2(s % 60),
  ];
}

const UNITS: Omit<UnitStyle, "num">[] = [
  { label: "Days", tint: "#fff8ec", ring: "#ffdba5", grad: "#ff6800" },
  { label: "Hours", tint: "#edfcf4", ring: "#adedcb", grad: "#118a5b" },
  { label: "Minutes", tint: "#eef2ff", ring: "#bcceff", grad: "#1b38f5" },
  { label: "Seconds", tint: "#fef1f9", ring: "#ffcbec", grad: "#ec1380" },
];

/* base: flex-1 so four cards share the row (Figma mobile is 4 × 83.5px with an
   8px gap); fixed widths from sm up as before */
function Card({ unit, value }: { unit: Omit<UnitStyle, "num">; value: string }) {
  return (
    <div className="flex min-w-0 flex-1 flex-col rounded-[16px] border border-[#e6e6e6] bg-white p-1 shadow-[0px_18px_18px_rgba(0,0,0,0.04),0px_5px_10px_rgba(0,0,0,0.05)] sm:w-[164px] sm:flex-none sm:shrink-0 sm:rounded-[24px] xl:w-[230px]">
      {/* colored flip panel */}
      <div
        className="relative flex h-[68px] items-center justify-center overflow-hidden rounded-[12px] border drop-shadow-[0px_8px_4px_rgba(0,0,0,0.04),0px_2px_2px_rgba(0,0,0,0.05)] sm:h-[96px] sm:rounded-[20px] xl:h-[107px]"
        style={{ backgroundColor: unit.tint, borderColor: unit.ring }}
      >
        {/* bottom-half sheen */}
        <span
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 rounded-b-[12px] sm:rounded-b-[20px]"
          style={{ backgroundImage: `linear-gradient(to bottom, #ffffff00, ${unit.ring}b3)` }}
        />
        <span
          className="relative text-[30px] font-medium leading-[44px] tabular-nums tracking-[-0.9px] sm:text-[52px] sm:leading-[70px] sm:tracking-[-1.56px] xl:text-[64px] xl:tracking-[-1.92px]"
          style={{ color: unit.grad }}
        >
          {value}
        </span>
        {/* flip seam + hinge tabs */}
        <span className="absolute inset-x-2 top-1/2 h-px -translate-y-1/2" style={{ backgroundColor: unit.ring }} />
        <span
          className="absolute left-[-1px] top-1/2 h-6 w-2 -translate-y-1/2 rounded-r-[2px] border-y border-r bg-white"
          style={{ borderColor: unit.ring }}
        />
        <span
          className="absolute right-[-1px] top-1/2 h-6 w-2 -translate-y-1/2 rounded-l-[2px] border-y border-l bg-white"
          style={{ borderColor: unit.ring }}
        />
      </div>
      <p className="px-1 py-2 text-center text-[12px] font-medium text-[#0b0b0b] sm:px-2 sm:py-3 sm:text-[15px] xl:text-[16px]">
        {unit.label}
      </p>
    </div>
  );
}

export default function Countdown() {
  const [now, setNow] = useState<number | null>(null);
  const [sectionRef, inView] = useInView<HTMLElement>();

  useEffect(() => {
    // resyncs on the way back into view, so the clock is never stale on screen
    setNow(Date.now());
    if (!inView) return;
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [inView]);

  const values = now === null ? ["00", "00", "00", "00"] : parts(DEADLINE - now);

  return (
    <section ref={sectionRef} className="relative bg-[#fcfcfc]">
      <PageGrid chessboard={false} bottomRule mobileGutter />

      <Container className="relative" mobileGutter>
        <Reveal className="flex flex-col items-center gap-12 py-16 text-center sm:gap-14">
          <div className="flex max-w-[768px] flex-col items-center gap-5">
            <SectionEyebrow tone="purple">Pre-Registration</SectionEyebrow>

            <h2 className="text-[28px] font-medium leading-[1.15] tracking-[-1.2px] text-[#0b0b0b] sm:text-[38px] lg:text-[48px] lg:leading-[54px] lg:tracking-[-1.44px]">
              First 300 Members
              <br />
              Price
              {/* Figma (nodes 5538:8882 / 8883) draws these at 62px and 64px
                 against a 48px headline — 1.29em / 1.33em. They're absolutely
                 positioned there, so the fixed-height slot keeps them from
                 stretching the line box while the icon overhangs it. The mobile
                 headline is smaller, so the ratio is raised to hold the icons
                 at roughly the same optical size Figma mobile shows. */}
              <span className="relative mx-1.5 inline-block h-[1em] w-[1.6em] align-middle sm:w-[1.29em]">
                {/* animation on the wrapper, filter on the image — see MascotBot */}
                <span className="anim-emoji-lock absolute left-0 top-1/2 -mt-[0.8em] block size-[1.6em] sm:-mt-[0.645em] sm:size-[1.29em]">
                  <img decoding="async"
                    src="/assets/countdown/emoji-lock.png"
                    alt="locked"
                    className="size-full max-w-none"
                    style={{ filter: "drop-shadow(0px 5px 5px rgba(0,0,0,0.09))" }}
                  />
                </span>
              </span>
              for
              <span className="relative mx-1.5 inline-block h-[1em] w-[1.65em] align-middle sm:w-[1.33em]">
                <span className="anim-emoji-flip absolute left-0 top-1/2 -mt-[0.825em] block size-[1.65em] sm:-mt-[0.665em] sm:size-[1.33em]">
                  <img decoding="async"
                    src="/assets/countdown/emoji-12.png"
                    alt="12"
                    className="size-full max-w-none"
                    style={{ filter: "drop-shadow(0px 5px 5px rgba(0,0,0,0.09))" }}
                  />
                </span>
              </span>
              Months
            </h2>
          </div>

          <div className="flex w-full flex-col items-center gap-8">
            <p className="text-[20px] font-medium tracking-[-0.6px] text-[#0b0b0b] sm:text-[24px] sm:tracking-[-0.72px]">
              TIME REMAINING
            </p>

            {/* One row of four at every width. Figma mobile drops the ":"
               separators entirely and lets the cards share the 358px row. */}
            <div className="flex w-full items-start justify-center gap-2 sm:w-auto sm:flex-wrap sm:gap-x-3 sm:gap-y-5 xl:gap-x-6">
              {UNITS.map((u, i) => (
                <div key={u.label} className="flex min-w-0 flex-1 items-start sm:flex-none">
                  <Card unit={u} value={values[i]} />
                  {i < UNITS.length - 1 && (
                    <span className="hidden h-[108px] w-5 items-center justify-center text-[52px] font-medium leading-[70px] text-[#a3a3a3] sm:flex xl:h-[112px] xl:text-[64px]">
                      :
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          <p className="max-w-[300px] text-[13px] font-medium text-[#404040] sm:max-w-none sm:text-[14px]">
            Limited Founding Slots • Free to Pre-Register • No Payment Required
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
