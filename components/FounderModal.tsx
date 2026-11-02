"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Logo from "./Logo";
import CountrySelect from "./CountrySelect";
import { COUNTRIES } from "@/lib/countries";
import { lockPageScroll } from "@/lib/scrollLock";

/* Figma "Banner Image" (node 5352:3591) — the "You're Becoming a Founder"
   lead-capture modal opened from the floating mascot — plus its success state
   (node 5357:1749). Portalled on <body>, data-lenis-prevent so the overlay
   scrolls on its own. */

const ORANGE =
  "linear-gradient(180deg,rgba(255,255,255,0.2) 0%,rgba(255,255,255,0) 100%),linear-gradient(90deg,#ff6800,#ff6800)";

const INPUT =
  "w-full rounded-[10px] border border-[#e6e6e6] bg-white px-3 py-3 text-[14px] text-[#0b0b0b] shadow-[0px_1px_1px_rgba(0,0,0,0.05)] outline-none placeholder:text-[#404040] focus:border-[#ff6800]";

/* success-card confetti — every piece pops in on its own --cf-delay stagger,
   then keeps drifting (see .anim-confetti in globals.css), so the card reads
   as a celebration burst rather than a static print. */
const CONFETTI_STREAMERS: [d: string, stroke: string, width: number, delay: number][] = [
  ["M28 18c14 10 4 26 18 34s26-2 22 14", "#E8A33D", 7, 0.05],
  ["M86 8c-6 16 10 20 6 34", "#F3C969", 5, 0.22],
  ["M120 52c10-8 24 0 22 12", "#E07B2A", 5, 0.34],
  ["M596 14c-16 8-6 24-20 32s-24-4-22 12", "#E8A33D", 7, 0.1],
  ["M548 40c8 12-8 18-2 30", "#F3C969", 5, 0.28],
  ["M628 84c-12-4-20 8-14 18", "#E07B2A", 5, 0.4],
  ["M30 236c16-4 18 14 34 12", "#E8A33D", 6, 0.16],
  ["M70 272c4-12 20-8 24-20", "#F3C969", 5, 0.31],
  ["M614 232c-14 6-8 20-24 22", "#E8A33D", 6, 0.19],
  ["M576 270c-2-12-18-10-20-22", "#E07B2A", 5, 0.37],
];
const CONFETTI_DOTS: [cx: number, cy: number, r: number, delay: number][] = [
  [160, 24, 4, 0.12],
  [500, 20, 4, 0.2],
  [52, 120, 3.5, 0.26],
  [612, 140, 3.5, 0.33],
  [150, 268, 3.5, 0.42],
  [510, 272, 4, 0.24],
];
const CONFETTI_SQUARES: [x: number, y: number, size: number, rot: number, delay: number][] = [
  [206, 40, 8, 24, 0.15],
  [446, 52, 8, -18, 0.29],
  [96, 186, 7, 40, 0.38],
  [560, 188, 7, -32, 0.21],
];

const cfDelay = (s: number) => ({ "--cf-delay": `${s}s` }) as React.CSSProperties;

export default function FounderModal({
  open,
  onClose,
  plan,
}: {
  open: boolean;
  onClose: () => void;
  /** which CTA opened this, stored alongside the lead */
  plan?: string | null;
}) {
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [sent, setSent] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({ parentName: "", whatsapp: "", country: "" });
  // ISO code of the picked country — the API still receives its name in `country`
  const [iso, setIso] = useState("");
  const dial = COUNTRIES.find((c) => c.iso === iso)?.dial;
  // Indian mobiles are 10 digits; elsewhere national numbers run 6–14
  const india = iso === "" || iso === "IN";

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open) return;
    setSent(false);
    setError(null);
    setSaving(false);
    // every opening starts empty — the last visitor's name and number used to
    // still be in the fields (client feedback)
    setForm({ parentName: "", whatsapp: "", country: "" });
    setIso("");
    const raf = requestAnimationFrame(() => setVisible(true));
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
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
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Reserve your child's place"
      data-lenis-prevent
      onClick={onClose}
      className={`fixed inset-0 z-[110] flex items-center justify-center overflow-y-auto overscroll-contain bg-[#1a1a1a]/90 p-4 transition-opacity duration-300 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* Figma "Model box" (5538:13867): a floating rounded CARD on mobile
         too (358 wide, 16px margins, 24px radius) — not a full-screen sheet. */}
      <div
        onClick={(e) => e.stopPropagation()}
        className={`page-zoom relative my-auto overflow-y-auto overflow-x-hidden rounded-[24px] bg-white shadow-[0_40px_120px_-24px_rgba(0,0,0,0.5)] transition-transform duration-300 ${
          sent
            ? "w-full max-w-[660px]"
            : "max-h-[92dvh] w-full max-w-[358px] md:h-[660px] md:max-w-[940px]"
        } ${visible ? "translate-y-0" : "translate-y-3"}`}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 z-10 flex size-11 items-center justify-center rounded-[10px] text-navy transition-colors hover:bg-black/5"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>

        {sent ? (
          <div className="relative flex flex-col items-center gap-4 overflow-hidden px-6 py-14 text-center sm:px-12">
            {/* confetti streamers per the Figma success card — gold/orange
               ribbons and dots bursting in from the edges, then drifting */}
            <svg
              viewBox="0 0 660 300"
              aria-hidden
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              <g fill="none" strokeLinecap="round">
                {CONFETTI_STREAMERS.map(([d, stroke, width, delay], i) => (
                  <path key={i} d={d} stroke={stroke} strokeWidth={width} className="anim-confetti" style={cfDelay(delay)} />
                ))}
              </g>
              <g fill="#F3C969">
                {CONFETTI_DOTS.map(([cx, cy, r, delay], i) => (
                  <circle key={i} cx={cx} cy={cy} r={r} className="anim-confetti" style={cfDelay(delay)} />
                ))}
              </g>
              <g fill="#E07B2A">
                {/* rotation stays on a wrapper <g> — the CSS animation owns the
                   rect's own transform, and would override an attribute rotate */}
                {CONFETTI_SQUARES.map(([x, y, size, rot, delay], i) => (
                  <g key={i} transform={`rotate(${rot} ${x + size / 2} ${y + size / 2})`}>
                    <rect x={x} y={y} width={size} height={size} rx={2} className="anim-confetti" style={cfDelay(delay)} />
                  </g>
                ))}
              </g>
            </svg>
            <span className="anim-check-pop relative flex size-[84px] items-center justify-center rounded-full bg-[#22c55e] shadow-[0_16px_32px_-8px_rgba(34,197,94,0.5)]">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                <path d="M5 13l4 4L19 7" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <h3 className="relative text-[24px] font-semibold leading-tight tracking-[-0.6px] text-navy sm:text-[26px]">
              Welcome to <span className="block text-[#ff6800] sm:inline">ChessCurve</span>
            </h3>
            <p className="relative max-w-[480px] text-[14px] leading-6 text-ink-soft sm:text-[15px]">
              You&apos;re on the list! 🎉 Our team will connect with you shortly.
            </p>
          </div>
        ) : (
          <div className="flex flex-col md:h-full md:flex-row md:items-stretch">
            {/* form — Figma "Model inner" (5538:11687): 454px column, 40px
               padding, 175×40 logo with 56px below it */}
            <div className="flex flex-col gap-6 p-6 sm:gap-7 sm:p-9 md:w-[454px] md:shrink-0 md:gap-14 md:p-10">
              <Logo className="w-[160px] md:w-[175px]" />
              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <h3 className="flex flex-col text-[26px] font-medium leading-[1.15] tracking-[-0.96px] text-[#0b0b0b] sm:text-[32px] sm:leading-9">
                    <span>You&apos;re not just registering.</span>
                    <span
                      className="bg-[linear-gradient(133deg,#ff8633_0%,#ff6800_100%)] bg-clip-text italic text-transparent"
                      style={{ fontFamily: "var(--font-dm-serif), Georgia, serif" }}
                    >
                      You&apos;re Becoming a Founder.
                    </span>
                  </h3>
                  <p className="text-[16px] leading-6 text-[#535353]">
                    Reserve your child&apos;s place in the first ChessCurve journey.
                  </p>
                </div>

                <form
                  // no browser autofill of the previous visitor's details
                  autoComplete="off"
                  className="flex flex-col gap-5"
                  onSubmit={async (e) => {
                    e.preventDefault();
                    if (saving) return;
                    setSaving(true);
                    setError(null);
                    try {
                      const res = await fetch("/api/leads", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                          source: "founder_modal",
                          ...form,
                          plan: plan ?? undefined,
                          page: typeof window !== "undefined" ? window.location.pathname : undefined,
                        }),
                      });
                      if (!res.ok) {
                        // the proxy passes the API's validation message through
                        const detail = await res
                          .json()
                          .then((d) => (typeof d?.error === "string" ? d.error : null))
                          .catch(() => null);
                        throw new Error(detail ?? "");
                      }
                      setSent(true);
                    } catch (err) {
                      // Keep the visitor's input on screen so they can retry.
                      setError(err instanceof Error && err.message ? err.message : "Something went wrong. Please try again.");
                    } finally {
                      setSaving(false);
                    }
                  }}
                >
                  <label className="flex flex-col gap-2">
                    <span className="text-[14px] font-medium text-[#0b0b0b]">Parent Name*</span>
                    <input
                      className={INPUT}
                      placeholder="Enter your name"
                      required
                      value={form.parentName}
                      onChange={(e) => setForm((f) => ({ ...f, parentName: e.target.value }))}
                    />
                  </label>
                  <div className="flex flex-col gap-5 sm:flex-row sm:gap-4">
                    <label className="flex flex-1 flex-col gap-2">
                      <span className="text-[14px] font-medium text-[#0b0b0b]">WhatsApp Number*</span>
                      <div className="relative">
                        {dial && (
                          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[14px] tabular-nums text-[#535353]">
                            {dial}
                          </span>
                        )}
                        <input
                          className={INPUT}
                          // clear the calling-code prefix: ~8px per character plus a gap
                          style={dial ? { paddingLeft: 12 + dial.length * 8 + 6 } : undefined}
                          inputMode="numeric"
                          pattern={india ? "[0-9]{10}" : "[0-9]{6,14}"}
                          title={india ? "Enter a 10 digit mobile number" : "Enter the number without the country code"}
                          placeholder={india ? "10 digit number" : "WhatsApp number"}
                          required
                          value={form.whatsapp}
                          onChange={(e) => setForm((f) => ({ ...f, whatsapp: e.target.value }))}
                        />
                      </div>
                    </label>
                    {/* a div, not a label: the picker's trigger is a button, and
                       a wrapping label would forward clicks on its text to it twice */}
                    <div className="flex min-w-0 flex-1 flex-col gap-2">
                      <span className="text-[14px] font-medium text-[#0b0b0b]">Country*</span>
                      <CountrySelect
                        className={INPUT}
                        required
                        value={iso}
                        onChange={(c) => {
                          setIso(c.iso);
                          setForm((f) => ({ ...f, country: c.name }));
                        }}
                      />
                    </div>
                  </div>
                  {error && (
                    <p role="alert" className="text-[14px] font-medium text-[#ec1380]">
                      {error}
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={saving}
                    className="mt-1 flex w-full items-center justify-center rounded-[10px] border border-white/[0.12] px-4 py-3 text-[16px] font-semibold leading-6 text-white shadow-[0px_1px_2px_0px_rgba(14,18,27,0.24),0px_0px_0px_1px_#f97316] transition-transform hover:scale-[1.01] active:scale-[0.99] disabled:opacity-70"
                    style={{ backgroundImage: ORANGE }}
                  >
                    {saving ? "Reserving…" : "Reserve my place"}
                  </button>
                </form>
              </div>
            </div>

            {/* illustration — mobile: Figma "image 2635", the full-scene banner
               strip bleeding to the card's edges (358 × 167); desktop: Figma
               "image 2624" (5538:11728) — the 472×593 scene anchored to the
               card's BOTTOM, overhanging its 486px column 18px to the left
               (the old centred 420px cut-out floated small in the middle). */}
            <div className="relative flex-1 md:overflow-hidden">
              <img decoding="async"
                src="/assets/bot/founder-banner.webp"
                alt=""
                aria-hidden
                className="block aspect-[358/167] w-full object-cover md:hidden"
              />
              <img decoding="async"
                src="/assets/bot/founder-boy-tall.webp"
                alt=""
                aria-hidden
                className="hidden max-w-none md:absolute md:bottom-0 md:left-[-18px] md:block md:w-[472px]"
              />
            </div>
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}
