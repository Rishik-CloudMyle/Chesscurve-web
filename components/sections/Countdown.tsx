"use client";

import { useEffect, useState } from "react";
import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";
import SectionEyebrow from "../SectionEyebrow";

/* Figma "Programs Sections" / countdown redesign (node 5436:2942):
   eyebrow + two-line headline with lock / "12" emoji, "TIME REMAINING",
   four flip-style cards (Days / Hours / Minutes / Seconds) and a slots line.
   Section fills the viewport height; content sits in a 90%-wide column. */

// Pre-registration closes at this instant. Adjust as the launch date firms up.
const DEADLINE = new Date("2026-09-30T23:59:59+05:30").getTime();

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

function Card({ unit, value }: { unit: Omit<UnitStyle, "num">; value: string }) {
  return (
    <div className="flex w-[150px] shrink-0 flex-col rounded-[24px] border border-[#e6e6e6] bg-white p-1 shadow-[0px_18px_18px_rgba(0,0,0,0.04),0px_5px_10px_rgba(0,0,0,0.05)] lg:w-[230px]">
      {/* colored flip panel */}
      <div
        className="relative flex h-[88px] items-center justify-center overflow-hidden rounded-[20px] border drop-shadow-[0px_8px_4px_rgba(0,0,0,0.04),0px_2px_2px_rgba(0,0,0,0.05)] lg:h-[107px]"
        style={{ backgroundColor: unit.tint, borderColor: unit.ring }}
      >
        {/* bottom-half sheen */}
        <span
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 rounded-b-[20px]"
          style={{ backgroundImage: `linear-gradient(to bottom, #ffffff00, ${unit.ring}b3)` }}
        />
        <span
          className="relative font-medium tabular-nums tracking-[-1.2px] lg:tracking-[-1.92px]"
          style={{ color: unit.grad, fontSize: "clamp(44px, 4.4vw, 64px)", lineHeight: "70px" }}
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
      <p className="px-2 py-3 text-center text-[15px] font-medium text-[#0b0b0b] lg:text-[16px]">{unit.label}</p>
    </div>
  );
}

export default function Countdown() {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const values = now === null ? ["00", "00", "00", "00"] : parts(DEADLINE - now);

  return (
    <section className="relative flex min-h-screen items-center bg-[#fcfcfc]">
      <PageGrid chessboard={false} bottomRule />

      <div className="relative mx-auto w-[90%] max-w-[1328px] px-4 sm:px-6">
        <Reveal className="flex flex-col items-center gap-12 py-16 text-center sm:gap-14">
          <div className="flex max-w-[768px] flex-col items-center gap-5">
            <SectionEyebrow tone="purple">Pre-Registration</SectionEyebrow>

            <h2 className="text-[28px] font-medium leading-[1.15] tracking-[-1.2px] text-[#0b0b0b] sm:text-[38px] lg:text-[48px] lg:leading-[54px] lg:tracking-[-1.44px]">
              First 300 Members
              <br />
              Price
              <img
                src="/assets/countdown/emoji-lock.png"
                alt="locked"
                className="anim-emoji-lock mx-1.5 inline-block h-[0.82em] w-auto align-middle drop-shadow-[0px_5px_5px_rgba(0,0,0,0.09)]"
              />
              for
              <img
                src="/assets/countdown/emoji-12.png"
                alt="12"
                className="anim-emoji-flip mx-1.5 inline-block h-[0.82em] w-auto align-middle drop-shadow-[0px_5px_5px_rgba(0,0,0,0.09)]"
              />
              Months
            </h2>
          </div>

          <div className="flex w-full flex-col items-center gap-8">
            <p className="text-[20px] font-medium tracking-[-0.6px] text-[#0b0b0b] sm:text-[24px] sm:tracking-[-0.72px]">
              TIME REMAINING
            </p>

            <div className="flex flex-wrap items-start justify-center gap-x-3 gap-y-5 lg:gap-x-6">
              {UNITS.map((u, i) => (
                <div key={u.label} className="flex items-start">
                  <Card unit={u} value={values[i]} />
                  {i < UNITS.length - 1 && (
                    <span className="flex h-[100px] w-5 items-center justify-center text-[44px] font-medium leading-[70px] text-[#a3a3a3] lg:h-[112px] lg:text-[64px]">
                      :
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          <p className="text-[13px] font-medium text-[#404040]/70 sm:text-[14px]">
            Limited Founding Slots • Free to Pre-Register • No Payment Required
          </p>
        </Reveal>
      </div>
    </section>
  );
}
