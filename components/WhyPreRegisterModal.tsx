"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import SectionEyebrow from "./SectionEyebrow";

/* Figma "Feature section on click" (node 5343:1287) — the founding-student
   benefits overlay that opens when the "Tap Me" button is pressed. Rendered
   through a portal on <body> and marked data-lenis-prevent so the Lenis
   smooth-scroll wrapper doesn't swallow the overlay's own scrolling. */

const CHESS =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Crect x='80' width='80' height='80' fill='%23f0f0f0'/%3E%3Crect y='80' width='80' height='80' fill='%23f0f0f0'/%3E%3C/svg%3E\")";

type Benefit = {
  title: string;
  body: string;
  img: string;
  imgClass?: string;
};

const FOUNDING_TAG: Benefit = {
  title: "Founding student tag",
  body: "15+ exclusive benefits throughout your ChessCurve journey",
  img: "/assets/prereg/benefit-founding-tag.png",
  imgClass: "object-contain",
};

const PRIORITY: Benefit = {
  title: "Priority access",
  body: "First access to the ChessCurve Graduation Program",
  img: "/assets/prereg/benefit-priority.png",
  imgClass: "object-contain",
};

const DISCOUNT: Benefit = {
  title: "60% launch discount",
  body: "Exclusive 60% launch discount across all semesters",
  img: "/assets/prereg/benefit-discount.png",
  imgClass: "object-contain",
};

const WELCOME_KIT: Benefit = {
  title: "Founding welcome kit",
  body: "A special welcome gift to begin your ChessCurve journey",
  img: "/assets/prereg/benefit-welcome-kit.png",
  imgClass: "object-contain",
};

function BenefitCard({
  b,
  className = "",
  imageMinH = "min-h-[240px]",
}: {
  b: Benefit;
  className?: string;
  imageMinH?: string;
}) {
  return (
    <div className={`flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white ${className}`}>
      <div className="flex flex-col gap-1 p-6">
        <h3 className="text-[18px] font-medium leading-7 tracking-[-0.18px] text-navy">{b.title}</h3>
        <p className="max-w-[340px] text-[16px] leading-6 text-ink-soft">{b.body}</p>
      </div>
      <div className={`relative w-full flex-1 ${imageMinH}`}>
        <img src={b.img} alt="" className={`absolute inset-0 h-full w-full ${b.imgClass ?? "object-cover"}`} />
      </div>
    </div>
  );
}

const ROTATION = [FOUNDING_TAG, DISCOUNT, WELCOME_KIT, PRIORITY];
const CARD_MS = 3000;

/**
 * Mobile benefits rotator: one card on screen at a time, cross-fading on a 3s
 * timer, in a fixed-height box so the overlay's height never changes.
 *
 * Press and hold anywhere on the card to pause — the timer resets on release,
 * so you always get a full interval to finish reading rather than the tail of
 * one. Also pauses while the tab is hidden, so a backgrounded tab doesn't leave
 * the reader somewhere unexpected on return.
 */
function BenefitRotator({ open, className = "" }: { open: boolean; className?: string }) {
  const [index, setIndex] = useState(0);
  const [held, setHeld] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // restart from the first benefit each time the overlay is opened
  useEffect(() => {
    if (open) setIndex(0);
  }, [open]);

  useEffect(() => {
    if (!open || held || reduced) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % ROTATION.length), CARD_MS);
    return () => clearInterval(id);
    // `index` is a dep so releasing a hold restarts the full interval
  }, [open, held, reduced, index]);

  useEffect(() => {
    const onVisibility = () => setHeld(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  const hold = () => setHeld(true);
  const release = () => setHeld(false);

  return (
    <div
      className={`relative py-6 ${className}`}
      onPointerDown={hold}
      onPointerUp={release}
      onPointerCancel={release}
      onPointerLeave={release}
      // holding shouldn't start a text selection or the iOS callout
      style={{ WebkitUserSelect: "none", userSelect: "none", WebkitTouchCallout: "none" }}
    >
      {/* Fixed height: every card is absolutely positioned, so switching can't
         change the overlay's height and nothing below it shifts. */}
      <div className="relative h-[440px] sm:h-[520px]">
        {ROTATION.map((b, i) => (
          <div
            key={b.title}
            aria-hidden={i !== index}
            className="absolute inset-0 transition-opacity duration-500 ease-out motion-reduce:transition-none"
            style={{ opacity: i === index ? 1 : 0, pointerEvents: i === index ? "auto" : "none" }}
          >
            <BenefitCard b={b} imageMinH="min-h-0" />
          </div>
        ))}
      </div>
      <p className="pt-3 text-center text-[13px] text-ink-soft">
        {held ? "Paused — release to continue" : "Touch and hold to pause"}
      </p>
    </div>
  );
}

export default function WhyPreRegisterModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open) return;

    const raf = requestAnimationFrame(() => setVisible(true));
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      setVisible(false);
    };
  }, [open, onClose]);

  if (!mounted || !open) return null;

  return createPortal(
    /* A dialog over a translucent scrim, not a full-bleed sheet — this used to
       be an opaque #fafafa `inset-0`, which hid the page entirely. The panel is
       centred with its own scroll, and clicking the scrim closes it. */
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Why Pre-Register?"
      data-lenis-prevent
      onClick={onClose}
      className={`fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto overscroll-contain bg-[#1a1a1a]/70 p-0 transition-opacity duration-300 sm:items-center sm:p-6 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative my-0 flex min-h-[100dvh] w-full flex-col items-center overflow-y-auto overscroll-contain bg-[#fafafa] pb-16 transition-transform duration-300 sm:my-auto sm:min-h-0 sm:max-h-[92vh] sm:max-w-[1160px] sm:rounded-[24px] sm:shadow-[0_40px_120px_-24px_rgba(0,0,0,0.5)] ${
          visible ? "translate-y-0" : "translate-y-2"
        }`}
      >
        {/* sticky, not absolute — the panel scrolls on desktop, and an absolute
           close button would scroll out of reach. */}
        <div className="sticky top-0 z-20 flex w-full justify-end bg-[#fafafa] px-2 pt-2 sm:px-4 sm:pt-4">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex size-12 items-center justify-center rounded-[10px] text-navy transition-colors hover:bg-black/5"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div className="flex w-full flex-col items-center px-6">
        <div className="flex max-w-[768px] flex-col items-center gap-5 px-4 text-center sm:px-10">
          <SectionEyebrow tone="purple">Founding student benefits</SectionEyebrow>
          <h2 className="text-[30px] font-medium leading-[1.15] tracking-[-1.2px] text-navy sm:text-[40px] lg:text-[48px] lg:leading-[54px] lg:tracking-[-1.44px]">
            Why Pre-Register?
          </h2>
          <p className="max-w-[460px] text-[16px] leading-7 tracking-[-0.18px] text-[#404040] sm:text-[18px]">
            <span className="font-medium text-navy">Early access.</span> Exclusive benefits. A place in ChessCurve&apos;s
            first chapter.
          </p>
        </div>

        <div className="mt-14 w-full border-t border-[#e6e6e6]" />

        <div className="relative w-full">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage: `linear-gradient(to bottom, rgba(250,250,250,0) 0%, #fafafa 90%), ${CHESS}`,
              backgroundSize: "auto, 160px 160px",
            }}
          />
          {/* Mobile: one card at a time, auto-advancing. Stacking all four made
             this overlay ~2037px tall (Figma node 5538:13938) and forced a long
             scroll. Desktop keeps the grid — all four already fit there. */}
          <BenefitRotator open={open} className="lg:hidden" />

          <div className="relative hidden gap-6 py-6 lg:grid lg:min-h-[720px] lg:grid-cols-3 lg:grid-rows-[repeat(2,minmax(0,1fr))]">
            <BenefitCard b={FOUNDING_TAG} className="lg:row-span-2" imageMinH="min-h-[420px] lg:min-h-0" />
            <BenefitCard b={DISCOUNT} imageMinH="min-h-[200px]" />
            <BenefitCard b={WELCOME_KIT} imageMinH="min-h-[200px]" />
            <BenefitCard
              b={PRIORITY}
              className="lg:col-start-3 lg:row-span-2 lg:row-start-1"
              imageMinH="min-h-[420px] lg:min-h-0"
            />
          </div>
        </div>

        <div className="w-full border-t border-[#e6e6e6]" />

        <div className="flex w-full items-center justify-center py-4">
          <a
            href="#reserve"
            onClick={onClose}
            className="rounded-[10px] border border-white/[0.12] px-4 py-2 text-[16px] font-semibold leading-6 text-white shadow-[0px_1px_2px_0px_rgba(14,18,27,0.24),0px_0px_0px_1px_#9c33ff] transition-transform hover:scale-[1.03] active:scale-[0.98]"
            style={{
              backgroundImage:
                "linear-gradient(180deg,rgba(255,255,255,0.2) 0%,rgba(255,255,255,0) 100%),linear-gradient(90deg,#9c33ff,#9c33ff)",
            }}
          >
            Grab the offer now
          </a>
        </div>

          <div className="w-full border-t border-[#e6e6e6]" />
        </div>
      </div>
    </div>,
    document.body,
  );
}
