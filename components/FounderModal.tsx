"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Logo from "./Logo";

/* Figma "Banner Image" (node 5352:3591) — the "You're Becoming a Founder"
   lead-capture modal opened from the floating mascot — plus its success state
   (node 5357:1749). Portalled on <body>, data-lenis-prevent so the overlay
   scrolls on its own. */

const COUNTRIES = [
  "India", "United States", "United Kingdom", "Canada", "Australia", "United Arab Emirates",
  "Singapore", "Germany", "France", "Spain", "Other",
];

const ORANGE =
  "linear-gradient(180deg,rgba(255,255,255,0.2) 0%,rgba(255,255,255,0) 100%),linear-gradient(90deg,#ff6800,#ff6800)";

const INPUT =
  "w-full rounded-[10px] border border-[#e6e6e6] bg-white px-3 py-3 text-[14px] text-[#0b0b0b] shadow-[0px_1px_1px_rgba(0,0,0,0.05)] outline-none placeholder:text-[#404040] focus:border-[#ff6800]";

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

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open) return;
    setSent(false);
    setError(null);
    setSaving(false);
    const raf = requestAnimationFrame(() => setVisible(true));
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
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
      className={`fixed inset-0 z-[110] flex justify-center overflow-y-auto overscroll-contain bg-[#1a1a1a]/90 transition-opacity duration-300 ${
        sent ? "items-center p-4" : "items-start p-0 sm:items-center sm:p-4"
      } ${visible ? "opacity-100" : "opacity-0"}`}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative overflow-y-auto overflow-x-hidden bg-white shadow-[0_40px_120px_-24px_rgba(0,0,0,0.5)] transition-transform duration-300 ${
          sent
            ? "my-auto w-full max-w-[440px] rounded-[24px]"
            : "min-h-[100dvh] w-full rounded-none sm:my-auto sm:min-h-0 sm:max-h-[92vh] sm:max-w-[900px] sm:rounded-[24px]"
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
          <div className="flex flex-col items-center gap-4 px-6 py-14 text-center sm:px-12">
            <span className="relative flex size-[84px] items-center justify-center rounded-full bg-[#22c55e] shadow-[0_16px_32px_-8px_rgba(34,197,94,0.5)]">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                <path d="M5 13l4 4L19 7" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <h3 className="text-[24px] font-semibold leading-tight tracking-[-0.6px] text-navy sm:text-[26px]">
              Welcome to <span className="block text-[#ff6800] sm:inline">ChessCurve</span>
            </h3>
            <p className="max-w-[360px] text-[14px] leading-6 text-ink-soft sm:text-[15px]">
              You&apos;re on the list! 🎉 Our team will connect with you shortly.
            </p>
          </div>
        ) : (
          <div className="flex min-h-[100dvh] flex-col sm:min-h-0 md:flex-row md:items-stretch">
            {/* form */}
            <div className="flex flex-col gap-6 p-6 pt-16 sm:gap-7 sm:p-9 md:w-[440px] md:shrink-0">
              <Logo className="h-9 w-[160px]" />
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
                      <input
                        className={INPUT}
                        inputMode="numeric"
                        pattern="[0-9]{10}"
                        placeholder="10 digit number"
                        required
                        value={form.whatsapp}
                        onChange={(e) => setForm((f) => ({ ...f, whatsapp: e.target.value }))}
                      />
                    </label>
                    <label className="flex flex-1 flex-col gap-2">
                      <span className="text-[14px] font-medium text-[#0b0b0b]">Country*</span>
                      <select
                        className={`${INPUT} appearance-none`}
                        required
                        value={form.country}
                        onChange={(e) => setForm((f) => ({ ...f, country: e.target.value }))}
                      >
                        <option value="" disabled>
                          Select country
                        </option>
                        {COUNTRIES.map((c) => (
                          <option key={c}>{c}</option>
                        ))}
                      </select>
                    </label>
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

            {/* illustration — a strip below the form on mobile, a side column on md+ */}
            <div className="relative min-h-[200px] flex-1 overflow-hidden bg-[#faf7ff] md:min-h-[420px]">
              <img
                src="/assets/bot/founder-boy.png"
                alt=""
                aria-hidden
                className="absolute bottom-0 left-1/2 w-[86%] max-w-[340px] -translate-x-1/2 object-contain md:left-auto md:right-0 md:w-[92%] md:max-w-[420px] md:translate-x-0"
              />
            </div>
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}
