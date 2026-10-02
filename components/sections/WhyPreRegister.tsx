"use client";

import { useState } from "react";
import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";
import SectionEyebrow from "../SectionEyebrow";
import WhyPreRegisterModal from "../WhyPreRegisterModal";

/* Figma "Pre-Register v2" / "Why Pre-Register?" (node 5341:1153). Eyebrow +
   48px headline + supporting line, then a full-bleed chessboard band (fading
   to #fafafa) holding the surprise gift-box art and a CTA that opens the
   founding-student benefits overlay (node 5343:1287). */

import { CHESSBOARD_FIGMA_LIGHT as CHESS } from "@/lib/patterns";

const SHEEN_ORANGE =
  "linear-gradient(180deg,rgba(255,255,255,0.2) 0%,rgba(255,255,255,0) 100%),linear-gradient(90deg,#ff6800,#ff6800)";

export default function WhyPreRegister() {
  const [open, setOpen] = useState(false);

  return (
    <section className="relative overflow-hidden bg-[#fcfcfc]">
      <PageGrid chessboard={false} bottomRule mobileGutter />
      <div className="relative mx-auto flex w-full max-w-[1328px] flex-col items-center px-2 lg:w-[87.8%] lg:px-6">
        <Reveal className="flex max-w-[768px] flex-col items-center gap-5 px-4 pt-16 text-center sm:px-10">
          <SectionEyebrow tone="purple">Founding student benefits</SectionEyebrow>
          <h2 className="text-[30px] font-medium leading-[1.15] tracking-[-1.2px] text-[#0b0b0b] sm:text-[40px] lg:text-[48px] lg:leading-[54px] lg:tracking-[-1.44px]">
            Why Pre-Register?
          </h2>
          <p className="max-w-[460px] text-[16px] leading-7 tracking-[-0.18px] text-[#404040] sm:text-[18px]">
            Early access. Exclusive benefits. A place in ChessCurve&apos;s first chapter.
          </p>
        </Reveal>

        {/* art band — Figma "Div" (node 5538:8947): framed by its own #e6e6e6
           hairlines at the content-column width, not full-bleed. Borders on
           all four sides of the element itself — the opaque #fafafa plane
           inside covers PageGrid's rails, so the band re-owns its left/right
           margin borders too. */}
        <div className="relative mt-10 w-full border border-line">
          {/* Figma (5538:8951): the standard Light Background pattern — #fafafa
             squares on white at the component's FIXED 160px tile (same at
             every width), fading to solid #fafafa at the band's bottom. The
             old local tile was #f0f0f0 (visibly darker boxes) and halved on
             mobile. */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundColor: "#ffffff",
              backgroundImage: `linear-gradient(to bottom, rgba(250,250,250,0) 0%, #fafafa 100%), ${CHESS}`,
              backgroundSize: "auto, 160px 160px",
              backgroundPosition: "left top",
            }}
          />
          <Reveal className="relative flex w-full flex-col items-center px-6 py-14 sm:py-20">
            {/* float on the wrapper, 40px-blur shadow on the image — on one
               element the blur was re-rasterised every frame */}
            <span className="anim-prereg-float block w-[78%] max-w-[460px]">
              <img decoding="async"
                src="/assets/prereg/gift-box.webp"
                alt="Your surprise is here"
                className="w-full object-contain drop-shadow-[0_30px_40px_rgba(0,0,0,0.12)]"
              />
            </span>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-haspopup="dialog"
              className="anim-tap-me mt-2 w-[120px] rounded-[10px] border-4 border-white shadow-[0px_24px_12px_rgba(0,0,0,0.09),0px_6px_6.5px_rgba(0,0,0,0.1)] transition-transform hover:scale-[1.04] active:scale-[0.98]"
            >
              <span
                className="flex w-full items-center justify-center rounded-[10px] border border-white/[0.12] px-4 py-2 text-[16px] font-semibold leading-6 text-white shadow-[0px_1px_2px_0px_rgba(14,18,27,0.24),0px_0px_0px_1px_#f97316]"
                style={{ backgroundImage: SHEEN_ORANGE }}
              >
                Tap Me
              </span>
            </button>
          </Reveal>
        </div>
      </div>

      <WhyPreRegisterModal open={open} onClose={() => setOpen(false)} />
    </section>
  );
}
