"use client";

import { useEffect, useState } from "react";
import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";
import SectionEyebrow from "../SectionEyebrow";

/* Figma "Pre-Register v2" / countdown (node 5317:4988). Replaces the old
   dark Solution section. Eyebrow + 48px headline + "TIME REMAINING" + four
   flip-style cards (Days / Hours / Minutes / Seconds) and a founding-slots line. */

// Pre-registration closes at this instant. Adjust as the launch date firms up.
const DEADLINE = new Date("2026-09-30T23:59:59+05:30").getTime();

type Unit = { label: string; num: string; text: string; tint: string; ring: string };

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

const UNITS: Omit<Unit, "num">[] = [
  { label: "Days", text: "#ff6800", tint: "#fff8ec", ring: "#ffdba5" },
  { label: "Hours", text: "#118a5b", tint: "#edfcf4", ring: "#adedcb" },
  { label: "Minutes", text: "#1b38f5", tint: "#eef2ff", ring: "#bcceff" },
  { label: "Seconds", text: "#ec1380", tint: "#fef1f9", ring: "#ffcbec" },
];

function Card({ unit, value }: { unit: Omit<Unit, "num">; value: string }) {
  return (
    <div className="flex w-[74px] shrink-0 flex-col rounded-[18px] bg-white p-1 shadow-[0px_18px_18px_rgba(0,0,0,0.04),0px_5px_10px_rgba(0,0,0,0.05)] sm:w-[150px] sm:rounded-[24px] lg:w-[230px]">
      <div
        className="relative flex h-[72px] items-center justify-center overflow-hidden rounded-[15px] border sm:h-[96px] sm:rounded-[20px] lg:h-[107px]"
        style={{ backgroundColor: unit.tint, borderColor: unit.ring }}
      >
        <span
          className="font-medium tracking-[-1.2px] tabular-nums sm:tracking-[-1.92px]"
          style={{ color: unit.text, fontSize: "clamp(34px, 7vw, 64px)", lineHeight: 1 }}
        >
          {value}
        </span>
        {/* flip seam */}
        <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2" style={{ backgroundColor: unit.ring }} />
        <span
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2"
          style={{ backgroundImage: "linear-gradient(to bottom, rgba(255,255,255,0), rgba(255,255,255,0.55))" }}
        />
      </div>
      <p className="py-2 text-center text-[13px] font-medium text-[#0b0b0b] sm:py-3 sm:text-[16px]">
        {unit.label}
      </p>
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
    <section className="relative bg-[#fcfcfc]">
      <PageGrid chessboard={false} bottomRule />

      <div className="relative mx-auto w-full max-w-[1328px] px-6">
        <Reveal className="flex flex-col items-center gap-5 py-14 text-center sm:py-20">
          <SectionEyebrow tone="purple">Pre-Registration</SectionEyebrow>

          <h2 className="max-w-[572px] text-[28px] font-medium leading-[1.15] tracking-[-1.2px] text-[#00063d] sm:text-[38px] lg:text-[48px] lg:leading-[54px] lg:tracking-[-1.44px]">
            Founding 300 — Price Locked for 12 Months
          </h2>

          <p className="mt-2 text-[18px] font-medium tracking-[-0.72px] text-[#00063d] sm:text-[24px]">
            TIME REMAINING
          </p>

          <div className="mt-4 flex flex-wrap items-start justify-center gap-x-2 gap-y-4 sm:gap-x-3">
            {UNITS.map((u, i) => (
              <div key={u.label} className="flex items-start">
                <Card unit={u} value={values[i]} />
                {i < UNITS.length - 1 && (
                  <span className="hidden select-none px-1 text-[40px] font-medium leading-[72px] text-[#a3a3a3] sm:inline lg:text-[64px] lg:leading-[107px]">
                    :
                  </span>
                )}
              </div>
            ))}
          </div>

          <p className="mt-4 text-[13px] text-[#404040]/70 sm:text-[14px]">
            Limited Founding Slots • Free to Pre-Register • No Payment Required
          </p>
        </Reveal>
      </div>
    </section>
  );
}
