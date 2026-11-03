"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import SectionEyebrow from "./SectionEyebrow";
import LeadCTA from "./LeadCTA";
import { lockPageScroll } from "@/lib/scrollLock";

/* "Why Pre-Register?" — the founding-student benefits overlay that opens from
   the "Tap Me" button. Rendered through a portal on <body> and marked
   data-lenis-prevent so the Lenis smooth-scroll wrapper doesn't drive the page
   behind the open dialog.

   Client feedback: the four benefit cards sit in one horizontal row that
   slides card by card with the arrow buttons (or a swipe / trackpad scroll),
   at real text sizes — the earlier version scaled a 1280px Figma frame down
   to the dialog, which made every font too small to read — with the "60%
   launch discount" card back and a "Reserve my place" button that opens the
   sign-up form. */

const PURPLE_BG =
  "linear-gradient(180deg,rgba(255,255,255,0.2) 0%,rgba(255,255,255,0) 100%),linear-gradient(90deg,#9c33ff,#9c33ff)";

type Benefit = {
  title: string;
  body: string;
  img: string;
  /** how the artwork sits in the card's picture area */
  fit: string;
};

const BENEFITS: Benefit[] = [
  {
    title: "Founding student tag",
    body: "15+ exclusive benefits throughout your ChessCurve journey",
    img: "/assets/prereg/benefit-founding-tag-crop.webp", // the tag's artwork, without the lanyard
    fit: "object-contain p-3",
  },
  {
    title: "60% launch discount",
    body: "Exclusive 60% launch discount across all semesters",
    img: "/assets/prereg/benefit-discount.png",
    fit: "object-contain p-3",
  },
  {
    title: "Founding welcome kit",
    body: "A special welcome gift to begin your ChessCurve journey",
    img: "/assets/prereg/benefit-welcome-kit.webp",
    fit: "object-contain p-3",
  },
  {
    title: "Priority access",
    body: "First access to the ChessCurve Graduation Program",
    img: "/assets/prereg/benefit-priority-crop.webp", // trimmed to the podium
    fit: "object-contain p-3",
  },
];

function Arrow({ dir, disabled, onClick }: { dir: "prev" | "next"; disabled: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={dir === "prev" ? "Previous benefit" : "Next benefit"}
      className="flex size-9 shrink-0 items-center justify-center rounded-full border border-[#e6e6e6] bg-white text-[#0b0b0b] shadow-[0_4px_12px_-6px_rgba(0,0,0,0.3)] transition-[opacity,transform] hover:scale-105 active:scale-95 disabled:pointer-events-none disabled:opacity-35"
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d={dir === "prev" ? "M15 6l-6 6 6 6" : "M9 6l6 6-6 6"}
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}

const GAP = 14; // px between cards

/** cards in view: 3 on desktop, 2 on tablets, 1 on phones */
function usePerView() {
  const [n, setN] = useState(1);
  useEffect(() => {
    const lg = window.matchMedia("(min-width: 1024px)");
    const sm = window.matchMedia("(min-width: 640px)");
    const update = () => setN(lg.matches ? 3 : sm.matches ? 2 : 1);
    update();
    lg.addEventListener("change", update);
    sm.addEventListener("change", update);
    return () => {
      lg.removeEventListener("change", update);
      sm.removeEventListener("change", update);
    };
  }, []);
  return n;
}

/**
 * The four cards in a row that slides one card per arrow press (or swipe).
 *
 * Cards are sized to exactly 1/n of the visible width, so whole cards always
 * fill the view — none is left half cut off at the edge — and the row moves by
 * one card + gap on an eased transform, so the transition is a clean slide.
 * The arrows step from the current position (the old version jumped to a card
 * index the row couldn't scroll to, so "previous" seemed dead).
 */
function BenefitSlider({ open }: { open: boolean }) {
  const perView = usePerView();
  const last = Math.max(0, BENEFITS.length - perView); // furthest position
  const [pos, setPos] = useState(0);
  const viewRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const swipe = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const el = viewRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setWidth(el.clientWidth));
    ro.observe(el);
    setWidth(el.clientWidth);
    return () => ro.disconnect();
  }, []);

  // back to the first card each time the overlay opens; stay in range on resize
  useEffect(() => {
    if (open) setPos(0);
  }, [open]);
  useEffect(() => setPos((p) => Math.min(p, last)), [last]);

  const go = useCallback((p: number) => setPos(Math.max(0, Math.min(last, p))), [last]);
  const step = (width + GAP) / perView; // one card + one gap

  return (
    <div className="flex w-full flex-col items-center gap-4">
      <div className="flex w-full items-center gap-3">
        <div className="hidden sm:block">
          <Arrow dir="prev" disabled={pos === 0} onClick={() => go(pos - 1)} />
        </div>
        <div
          ref={viewRef}
          className="min-w-0 flex-1 overflow-hidden rounded-[18px]"
          onPointerDown={(e) => (swipe.current = { x: e.clientX, y: e.clientY })}
          onPointerUp={(e) => {
            const s = swipe.current;
            swipe.current = null;
            if (!s) return;
            const dx = e.clientX - s.x;
            if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(e.clientY - s.y)) go(pos + (dx < 0 ? 1 : -1));
          }}
          onPointerCancel={() => (swipe.current = null)}
          style={{ touchAction: "pan-y" }}
        >
          <div
            className="flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
            style={{ gap: GAP, transform: `translate3d(${-pos * step}px, 0, 0)` }}
          >
            {BENEFITS.map((b, i) => (
              <article
                key={b.title}
                aria-hidden={i < pos || i >= pos + perView}
                className="flex shrink-0 select-none flex-col overflow-hidden rounded-[18px] border border-[#e6e6e6] bg-white"
                style={{ width: `calc((100% - ${(perView - 1) * GAP}px) / ${perView})` }}
              >
                <div className="flex min-h-[84px] flex-col gap-1 px-4 pb-2.5 pt-3.5">
                  <h3 className="text-[16px] font-semibold leading-[22px] tracking-[-0.16px] text-[#0b0b0b]">{b.title}</h3>
                  <p className="text-[13.5px] leading-5 text-[#404040]">{b.body}</p>
                </div>
                {/* picture height follows the screen height, so the pop-up always fits */}
                <div className="relative h-[clamp(110px,22dvh,180px)] w-full overflow-hidden bg-[#fafafa]">
                  <img
                    decoding="async"
                    draggable={false}
                    src={b.img}
                    alt=""
                    className={`absolute inset-0 h-full w-full ${b.fit}`}
                  />
                </div>
              </article>
            ))}
          </div>
        </div>
        <div className="hidden sm:block">
          <Arrow dir="next" disabled={pos === last} onClick={() => go(pos + 1)} />
        </div>
      </div>

      {/* dots (one per position); on phones the arrows sit beside them */}
      <div className="flex items-center gap-4">
        <div className="sm:hidden">
          <Arrow dir="prev" disabled={pos === 0} onClick={() => go(pos - 1)} />
        </div>
        <div className="flex items-center gap-2" role="tablist" aria-label="Benefits">
          {Array.from({ length: last + 1 }, (_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={i === pos}
              aria-label={`Show ${BENEFITS[i].title}`}
              onClick={() => go(i)}
              className={`h-2 rounded-full transition-all duration-300 ${i === pos ? "w-6 bg-[#9c33ff]" : "w-2 bg-[#d4d4d4]"}`}
            />
          ))}
        </div>
        <div className="sm:hidden">
          <Arrow dir="next" disabled={pos === last} onClick={() => go(pos + 1)} />
        </div>
      </div>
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

    const unlock = lockPageScroll();

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("keydown", onKey);
      unlock();
      setVisible(false);
    };
  }, [open, onClose]);

  if (!mounted || !open) return null;

  return createPortal(
    /* A dialog over a translucent scrim; clicking the scrim closes it. */
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Why Pre-Register?"
      data-lenis-prevent
      onClick={onClose}
      className={`fixed inset-0 z-[100] flex items-center justify-center overscroll-contain bg-[#1a1a1a]/70 p-3 transition-opacity duration-300 sm:p-6 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full max-w-[760px] overflow-hidden rounded-[22px] bg-[#fafafa] shadow-[0_40px_120px_-24px_rgba(0,0,0,0.5)] transition-transform duration-300 ${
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

        <div className="flex flex-col items-center gap-[clamp(12px,2dvh,18px)] px-4 pb-5 pt-9 sm:px-6">
          <div className="flex flex-col items-center gap-2 text-center">
            <SectionEyebrow tone="purple">Founding student benefits</SectionEyebrow>
            <h2 className="text-[26px] font-medium leading-[1.15] tracking-[-0.9px] text-[#0b0b0b] sm:text-[30px]">
              Why Pre-Register?
            </h2>
            <p className="max-w-[440px] text-[14.5px] leading-[22px] text-[#404040] sm:text-[15px]">
              Early access. Exclusive benefits. A place in ChessCurve&rsquo;s first chapter.
            </p>
          </div>

          <BenefitSlider open={open} />

          <LeadCTA
            plan="why-preregister"
            onClick={onClose}
            className="rounded-[10px] border border-white/[0.12] px-6 py-2.5 text-[16px] font-semibold leading-6 text-white shadow-[0px_1px_2px_0px_rgba(14,18,27,0.24),0px_0px_0px_1px_#9c33ff] transition-transform hover:scale-[1.03] active:scale-[0.98]"
            style={{ backgroundImage: PURPLE_BG }}
          >
            Reserve my place
          </LeadCTA>
        </div>
      </div>
    </div>,
    document.body,
  );
}
