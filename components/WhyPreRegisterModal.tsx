"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import SectionEyebrow from "./SectionEyebrow";

/* Figma "Div" (node 5538:11567) — the founding-student benefits overlay that
   opens from the "Tap Me" button. Rendered through a portal on <body> and
   marked data-lenis-prevent so the Lenis smooth-scroll wrapper doesn't drive
   the page behind the open dialog. */

const CHESS =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Crect x='80' width='80' height='80' fill='%23f0f0f0'/%3E%3Crect y='80' width='80' height='80' fill='%23f0f0f0'/%3E%3C/svg%3E\")";

const PURPLE_BG =
  "linear-gradient(180deg,rgba(255,255,255,0.2) 0%,rgba(255,255,255,0) 100%),linear-gradient(90deg,#9c33ff,#9c33ff)";

/* The Figma frame's intrinsic size. Header block 242 + 56 gap + (780 image
   band + 80 button container) = 1158 at a 1280 width. Everything inside the
   stage is laid out in these exact pixels and the whole stage is then scaled
   to fit the dialog, so the design never reflows. */
const STAGE_W = 1280;
const STAGE_H = 1158;

type Benefit = {
  title: string;
  body: string;
  img: string;
};

const FOUNDING_TAG: Benefit = {
  title: "Founding student tag",
  body: "15+ exclusive benefits throughout your ChessCurve journey",
  img: "/assets/prereg/benefit-founding-tag.png",
};

const DISCOUNT: Benefit = {
  title: "60% launch discount",
  body: "Exclusive 60% launch discount across all semesters",
  img: "/assets/prereg/benefit-discount.png",
};

const WELCOME_KIT: Benefit = {
  title: "Founding welcome kit",
  body: "A special welcome gift to begin your ChessCurve journey",
  img: "/assets/prereg/benefit-welcome-kit.webp",
};

const PRIORITY: Benefit = {
  title: "Priority access",
  body: "First access to the ChessCurve Graduation Program",
  img: "/assets/prereg/benefit-priority.webp",
};

/* ── shared bits ─────────────────────────────────────────────────────────── */

// Figma "Title + Text" (5538:11583): 24px padding, 4px gap, 18/28 title,
// 16/24 body capped at 340px. Identical in all four cards.
function CardHead({ b }: { b: Benefit }) {
  return (
    <div className="flex w-full shrink-0 flex-col items-start gap-1 p-6">
      <p className="w-full text-[18px] font-medium leading-7 tracking-[-0.18px] text-[#0b0b0b]">{b.title}</p>
      <p className="w-full max-w-[340px] text-[16px] leading-6 text-[#535353]">{b.body}</p>
    </div>
  );
}

const CARD = "flex flex-col items-start overflow-hidden rounded-[16px] border border-[#e6e6e6] bg-white";

// Figma draws these as zero-height nodes with the 1px rule bleeding upward, so
// they must not contribute to the stage's height.
function Rule() {
  return (
    <div className="relative h-0 w-full shrink-0">
      <div className="absolute inset-x-0 -top-px h-px bg-[#e6e6e6]" />
    </div>
  );
}

function GrabButton({ onClose }: { onClose: () => void }) {
  return (
    <a
      href="#reserve"
      onClick={onClose}
      className="rounded-[10px] border border-white/[0.12] px-4 py-2 text-[16px] font-semibold leading-6 text-white shadow-[0px_1px_2px_0px_rgba(14,18,27,0.24),0px_0px_0px_1px_#9c33ff] transition-transform hover:scale-[1.03] active:scale-[0.98]"
      style={{ backgroundImage: PURPLE_BG }}
    >
      Grab the offer now
    </a>
  );
}

/* ── desktop: the Figma frame at 1:1, scaled to fit ──────────────────────── */

/**
 * Renders a fixed STAGE_W × STAGE_H box scaled by `min(w/W, h/H)` of whatever
 * space it's given.
 *
 * The design is 1280 × 1158 and can't be reflowed into a laptop-height dialog
 * without either scrolling or collapsing the artwork — both of which we've
 * ruled out. Scaling keeps every coordinate, image crop and font size exactly
 * as drawn; only the zoom level changes.
 */
function FitStage({ children }: { children: React.ReactNode }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const measure = () => {
      const { width, height } = el.getBoundingClientRect();
      setScale(Math.min(width / STAGE_W, height / STAGE_H));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={boxRef} className="relative h-full w-full overflow-hidden">
      <div
        className="absolute left-1/2 top-1/2 origin-center"
        style={{
          width: STAGE_W,
          height: STAGE_H,
          transform: `translate(-50%, -50%) scale(${scale})`,
          // don't flash the unscaled 1280px frame before the first measure
          visibility: scale ? "visible" : "hidden",
        }}
      >
        {children}
      </div>
    </div>
  );
}

function DesktopStage({ onClose }: { onClose: () => void }) {
  return (
    <div className="flex size-full flex-col items-center justify-center gap-14">
      {/* Content Box (5538:11568) */}
      <div className="flex w-full max-w-[768px] shrink-0 flex-col items-center gap-5 px-10 pt-16">
        <SectionEyebrow tone="purple">Founding student benefits</SectionEyebrow>
        <div className="flex w-full flex-col items-center gap-4 px-8 text-center">
          <p className="w-[572px] text-[48px] font-medium leading-[54px] tracking-[-1.44px] text-[#0b0b0b]">
            Why Pre-Register?
          </p>
          <p className="max-w-[460px] text-[18px] leading-7 tracking-[-0.18px] text-[#404040]">
            Early access. Exclusive benefits. A place in ChessCurve&rsquo;s first chapter.
          </p>
        </div>
      </div>

      {/* Div (5538:11575) */}
      <div className="flex w-full flex-col items-center">
        <Rule />

        {/* Image band (5538:11578) — 780px tall, checkerboard fading to #fafafa */}
        <div className="relative h-[780px] w-full shrink-0 overflow-hidden">
          <div
            className="absolute left-0 top-0 h-[620px] w-[1280px]"
            style={{ backgroundImage: CHESS, backgroundSize: "160px 160px", backgroundPosition: "left top" }}
          />
          <div className="absolute left-0 top-0 h-[780px] w-[1280px] bg-gradient-to-b from-[rgba(250,250,250,0)] to-[#fafafa]" />

          {/* Flex (5538:11581) */}
          <div className="absolute left-6 top-6 flex h-[732px] w-[1232px] items-start gap-6">
            {/* Founding student tag — full-height card */}
            <div className={`${CARD} h-full min-w-px flex-1`}>
              <CardHead b={FOUNDING_TAG} />
              <div className="relative h-[603px] w-full overflow-hidden">
                <img decoding="async"
                  src={FOUNDING_TAG.img}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover object-top"
                />
              </div>
            </div>

            {/* Middle column — two half-height cards */}
            <div className="flex h-full min-w-px flex-1 flex-col items-start justify-center gap-6">
              <div className={`${CARD} min-h-px w-full flex-1`}>
                <CardHead b={DISCOUNT} />
                <div className="relative min-h-px w-full flex-1 overflow-hidden">
                  <img decoding="async" src={DISCOUNT.img} alt="" className="absolute left-0 top-0 w-full" />
                </div>
              </div>
              <div className={`${CARD} min-h-px w-full flex-1`}>
                <CardHead b={WELCOME_KIT} />
                <div className="relative min-h-px w-full flex-1 overflow-hidden">
                  {/* image 2631 — 311 × 207, centred in the image area */}
                  <img decoding="async"
                    src={WELCOME_KIT.img}
                    alt=""
                    className="absolute left-1/2 top-1/2 h-[207px] w-[311px] -translate-x-1/2 -translate-y-1/2 object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Priority access — full-height card */}
            <div className={`${CARD} h-full min-w-px flex-1`}>
              <CardHead b={PRIORITY} />
              <div className="relative min-h-px w-full flex-1 overflow-hidden">
                <div
                  className="absolute left-1/2 top-1/2 h-[602px] w-[489px] -translate-x-1/2 -translate-y-1/2"
                  style={{ backgroundImage: CHESS, backgroundSize: "160px 160px", backgroundPosition: "left top" }}
                />
                {/* the radial wash that fades the checker out behind the podium */}
                <div
                  className="absolute left-0 top-0 h-[602px] w-[393px]"
                  style={{
                    background:
                      "radial-gradient(ellipse 196.5px 301px at 50% 50%, rgba(255,255,255,0) 0%, rgba(255,255,255,1) 100%)",
                  }}
                />
                {/* image 2628 — a 351 × 610 render shown from 17.72% down */}
                <div className="absolute left-1/2 top-[84px] h-[518px] w-[351px] -translate-x-1/2 overflow-hidden">
                  <img decoding="async"
                    src={PRIORITY.img}
                    alt=""
                    className="absolute left-0 top-[-17.72%] h-[117.72%] w-full"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <Rule />

        <div className="flex w-full shrink-0 items-center justify-center py-4">
          <GrabButton onClose={onClose} />
        </div>
      </div>
    </div>
  );
}

/* ── mobile: one card at a time ──────────────────────────────────────────── */

const ROTATION = [FOUNDING_TAG, DISCOUNT, WELCOME_KIT, PRIORITY];
const CARD_MS = 2000;

/**
 * Mobile benefits rotator: one card on screen at a time, cross-fading on a 3s
 * timer, filling whatever height the header and CTA leave over.
 *
 * Press and hold anywhere on the card to pause — the timer resets on release,
 * so you always get a full interval to finish reading rather than the tail of
 * one. Also pauses while the tab is hidden, so a backgrounded tab doesn't leave
 * the reader somewhere unexpected on return.
 */
function BenefitRotator({ open }: { open: boolean }) {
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
      className="relative flex min-h-0 w-full flex-1 flex-col py-4"
      onPointerDown={hold}
      onPointerUp={release}
      onPointerCancel={release}
      onPointerLeave={release}
      // holding shouldn't start a text selection or the iOS callout
      style={{ WebkitUserSelect: "none", userSelect: "none", WebkitTouchCallout: "none" }}
    >
      {/* Every card is absolutely positioned inside this box, so switching can't
         change the dialog's height and nothing below it shifts. */}
      <div className="relative min-h-0 flex-1">
        {ROTATION.map((b, i) => (
          <div
            key={b.title}
            aria-hidden={i !== index}
            className="absolute inset-0 transition-opacity duration-[350ms] ease-out motion-reduce:transition-none"
            style={{ opacity: i === index ? 1 : 0, pointerEvents: i === index ? "auto" : "none" }}
          >
            <div className={`${CARD} h-full min-h-0 w-full`}>
              <CardHead b={b} />
              <div className="relative min-h-[120px] w-full flex-1 overflow-hidden">
                <img decoding="async" src={b.img} alt="" className="absolute inset-0 h-full w-full object-contain" />
              </div>
            </div>
          </div>
        ))}
      </div>
      <p className="shrink-0 pt-2 text-center text-[13px] text-[#535353]">
        {held ? "Paused — release to continue" : "Touch and hold to pause"}
      </p>
    </div>
  );
}

/* ── dialog ──────────────────────────────────────────────────────────────── */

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
       be an opaque #fafafa `inset-0`, which hid the page entirely. Clicking the
       scrim closes it. */
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Why Pre-Register?"
      data-lenis-prevent
      onClick={onClose}
      className={`fixed inset-0 z-[100] flex items-center justify-center overscroll-contain bg-[#1a1a1a]/70 transition-opacity duration-300 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* Never more than 90% of the viewport in either direction. From lg the
         width is additionally clamped to the height × the frame's aspect ratio,
         so the panel hugs the design instead of leaving dead margins on a wide
         screen — `dvh`/`dvw` so Safari's collapsing toolbars are accounted for. */}
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative h-[90dvh] w-[90dvw] overflow-hidden rounded-[24px] bg-[#fafafa] shadow-[0_40px_120px_-24px_rgba(0,0,0,0.5)] transition-transform duration-300 lg:h-auto lg:w-[min(90dvw,calc(90dvh*1280/1158))] lg:aspect-[1280/1158] ${
          visible ? "translate-y-0" : "translate-y-2"
        }`}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-2 top-2 z-10 flex size-11 items-center justify-center rounded-[10px] text-[#00063d] transition-colors hover:bg-black/5 sm:right-3 sm:top-3"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>

        {/* Mobile: a single auto-advancing card — the 1280px frame has nothing
           sensible to scale down to at phone width. */}
        <div className="flex h-full w-full flex-col items-center px-5 pt-12 lg:hidden">
          <div className="flex shrink-0 flex-col items-center gap-2 px-2 text-center">
            <SectionEyebrow tone="purple">Founding student benefits</SectionEyebrow>
            <h2 className="text-[30px] font-medium leading-[1.15] tracking-[-1.2px] text-[#0b0b0b] sm:text-[40px]">
              Why Pre-Register?
            </h2>
            <p className="max-w-[460px] text-[16px] leading-7 tracking-[-0.18px] text-[#404040] sm:text-[18px]">
              Early access. Exclusive benefits. A place in ChessCurve&rsquo;s first chapter.
            </p>
          </div>
          <div className="mt-4 w-full shrink-0 border-t border-[#e6e6e6]" />
          <BenefitRotator open={open} />
          <div className="w-full shrink-0 border-t border-[#e6e6e6]" />
          <div className="flex w-full shrink-0 items-center justify-center py-3">
            <GrabButton onClose={onClose} />
          </div>
        </div>

        <div className="hidden h-full w-full lg:block">
          <FitStage>
            <DesktopStage onClose={onClose} />
          </FitStage>
        </div>
      </div>
    </div>,
    document.body,
  );
}
