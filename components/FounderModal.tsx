"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { notifySent } from "@/lib/sent";
import { createPortal } from "react-dom";
import Logo from "./Logo";
import CountrySelect from "./CountrySelect";
import { COUNTRIES, type Country } from "@/lib/countries";
import { formBridge, FORM_FIELDS, OPTIONAL_FIELDS, type FormField, type SubmitResult } from "@/lib/formBridge";
import { lockPageScroll } from "@/lib/scrollLock";

/* The sign-up / "Book Your Demo" pop-up — client design "Welcome to New
   world of Chess": child's name, age and city; parent's name, email, WhatsApp
   (with country code), an optional second number and country; the child's
   chess level as four cards; then Continue. The boy-on-books illustration sits
   on the right (desktop). Same behaviour as before: opens from every
   reserve/book button, posts to /api/leads as "founder_modal", shows the
   confetti success card. Portalled on <body>, data-lenis-prevent so the
   overlay scrolls on its own. */

const LABEL = "text-[15px] font-semibold text-[#16133a] max-sm:text-[13px]";

const INPUT =
  "h-11 w-full rounded-[10px] border border-[#d6d6d6] bg-white px-3 text-[14px] max-sm:h-10 max-sm:px-2.5 max-sm:text-[13px] text-[#0b0b0b] outline-none placeholder:text-[#6b6b6b] focus:border-[#ff6800]";

const AGES = [...Array.from({ length: 14 }, (_, i) => `${i + 4} years`), "18+ years"];

const CITIES = [
  "Hyderabad", "Bengaluru", "Chennai", "Mumbai", "Delhi", "Pune", "Kolkata", "Ahmedabad",
  "Visakhapatnam", "Vijayawada", "Warangal", "Guntur", "Tirupati", "Coimbatore", "Kochi",
  "Thiruvananthapuram", "Mysuru", "Noida", "Gurugram", "Jaipur", "Lucknow", "Chandigarh",
  "Indore", "Bhopal", "Nagpur", "Surat", "Patna", "Bhubaneswar", "Dubai", "Singapore",
  "London", "New York", "Toronto", "Sydney",
];

const LEVELS = [
  { name: "Beginner", color: "#22a45d" },
  { name: "Intermediate", color: "#2563eb" },
  { name: "Advanced", color: "#7c3aed" },
  { name: "Expert", color: "#ff6800" },
];

const ICON = {
  user: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
  calendar: "M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z",
  pin: "M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  mail: "M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM3.5 6l8.5 7 8.5-7",
};

function FieldIcon({ d }: { d: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className="pointer-events-none absolute left-3.5 top-1/2 size-5 -translate-y-1/2 text-[#3f3f46] max-sm:left-2.5 max-sm:size-4"
    >
      <path d={d} />
    </svg>
  );
}

function Chevron() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#27272a] max-sm:right-2">
      <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className="size-5 shrink-0 text-[#27272a]">
      <path
        d="M3.5 20.5l1.3-4.2A8.5 8.5 0 1 1 8 19.6l-4.5.9z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M9 8.3c.2-.5.5-.5.8-.5h.5c.2 0 .4 0 .5.4l.7 1.6c.1.3 0 .5-.1.7l-.4.5c-.1.2-.2.3 0 .6.4.7 1.4 1.8 2.6 2.3.3.1.4.1.6-.1l.6-.7c.2-.2.4-.2.6-.1l1.6.8c.3.1.4.3.4.5 0 .5-.2 1.2-.8 1.5-.6.3-1.5.4-2.9-.2-1.8-.8-3.2-2.4-3.9-3.6-.6-1.1-.6-2.1-.4-2.7z"
        fill="currentColor"
      />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden className="size-5 shrink-0 text-[#3f3f46]">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
    </svg>
  );
}

/** signal-strength bars, one colour per level */
function Bars({ color }: { color: string }) {
  return (
    <svg width="30" height="24" viewBox="0 0 30 24" aria-hidden className="max-sm:h-4 max-sm:w-5">
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={2 + i * 7} y={18 - i * 5} width="5" height={6 + i * 5} rx="1.2" fill={color} />
      ))}
    </svg>
  );
}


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

const EMPTY = { childName: "", childAge: "", city: "", parentName: "", email: "", whatsapp: "", altWhatsapp: "", country: "India", chessLevel: "" };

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
  // The whole card always fits on one screen — no scrolling (client request).
  // Its natural height is measured and, where the screen is shorter, the card
  // is scaled down evenly to fit.
  const cardRef = useRef<HTMLDivElement>(null);
  const [fit, setFit] = useState(1);
  const [sent, setSent] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY);
  // ISO code of the picked country (India by default) — the API receives its name
  const [iso, setIso] = useState("IN");
  // Indian mobiles are 10 digits; elsewhere national numbers run 6–14
  const india = iso === "IN";
  const set =
    (key: keyof typeof EMPTY) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));
  // the WhatsApp code and the Country field are one choice
  const pickCountry = (c: Country) => {
    setIso(c.iso);
    setForm((f) => ({ ...f, country: c.name }));
  };

  useEffect(() => setMounted(true), []);

  /* ---- Cheeku can fill this form, one confirmed field at a time ---- */
  const formRef = useRef(form);
  formRef.current = form;
  const isoRef = useRef(iso);
  isoRef.current = iso;
  const savingRef = useRef(false);
  const sentRef = useRef(false);
  sentRef.current = sent;
  /** fields Cheeku has filled or the visitor skipped, this opening */
  const touchedRef = useRef(new Set<FormField>());
  const nextField = () => FORM_FIELDS.find((k) => !touchedRef.current.has(k)) ?? null;
  const remaining = (f: typeof EMPTY) =>
    FORM_FIELDS.filter((k) => !OPTIONAL_FIELDS.includes(k) && !String(f[k as keyof typeof EMPTY] ?? "").trim());

  /** the same save the Continue button does; returns the outcome */
  const doSubmit = async (): Promise<SubmitResult> => {
    if (savingRef.current) return { ok: false, error: "already sending" };
    savingRef.current = true;
    setSaving(true);
    setError(null);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "founder_modal",
          ...formRef.current,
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
      notifySent();
      return { ok: true };
    } catch (err) {
      // Keep the visitor's input on screen so they can retry.
      const msg = err instanceof Error && err.message ? err.message : "Something went wrong. Please try again.";
      setError(msg);
      return { ok: false, error: msg };
    } finally {
      savingRef.current = false;
      setSaving(false);
    }
  };

  useEffect(() => {
    if (!open) return;
    touchedRef.current = new Set();
    const flash = (field: FormField) => {
      const el = document.querySelector<HTMLElement>(`[data-cc-field="${field}"]`);
      if (!el) return;
      el.classList.remove("cc-filled");
      void el.offsetWidth;
      el.classList.add("cc-filled");
      setTimeout(() => el.classList.remove("cc-filled"), 1600);
    };
    return formBridge.attach({
      values: () => ({ ...formRef.current }) as Record<FormField, string>,
      fill: (field, raw) => {
        if (sentRef.current) return { ok: false as const, error: "the form was already submitted", remaining: [], next: null };
        const v = String(raw ?? "").trim();
        const next = { ...formRef.current };
        let value = v;
        const fail = (error: string) => ({ ok: false as const, error, remaining: remaining(formRef.current), next: nextField() });
        if (!FORM_FIELDS.includes(field)) return fail("unknown field");
        if (!v) return fail("empty value");
        if (/^(skip|skip it|none|no|n\/a)$/i.test(v)) {
          if (!OPTIONAL_FIELDS.includes(field)) return fail("this field is required and can't be skipped");
          touchedRef.current.add(field);
          const cleared = { ...formRef.current, [field]: "" };
          formRef.current = cleared;
          setForm(cleared);
          return { ok: true as const, value: "", remaining: remaining(cleared), next: nextField() };
        }
        if (field === "childAge") {
          const n = parseInt(v.replace(/[^\d]/g, ""), 10);
          if (!n) return fail("say the age in years, e.g. 8");
          if (n < 4) return fail("students must be at least 4 years old");
          value = n >= 18 ? "18+ years" : `${n} years`;
        } else if (field === "chessLevel") {
          const lvl = LEVELS.find((l) => l.name.toLowerCase() === v.toLowerCase());
          if (!lvl) return fail("level must be Beginner, Intermediate, Advanced or Expert");
          value = lvl.name;
        } else if (field === "country") {
          const q = v.toLowerCase();
          const c = COUNTRIES.find((x) => x.name.toLowerCase() === q) ?? COUNTRIES.find((x) => x.name.toLowerCase().startsWith(q));
          if (!c) return fail(`couldn't find the country "${v}" in the list`);
          value = c.name;
          setIso(c.iso);
          isoRef.current = c.iso;
        } else if (field === "whatsapp" || field === "altWhatsapp") {
          value = v.replace(/[^\d]/g, "");
          const india = isoRef.current === "IN";
          if (india ? value.length !== 10 : value.length < 6 || value.length > 14)
            return fail(india ? "an Indian number has 10 digits (without +91)" : "the number should be 6–14 digits, without the country code");
        } else if (field === "email") {
          value = v.replace(/\s+/g, "").toLowerCase();
          if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value)) return fail("that doesn't look like a valid email address");
        }
        (next as Record<string, string>)[field] = value;
        formRef.current = next;
        setForm(next);
        touchedRef.current.add(field);
        requestAnimationFrame(() => flash(field));
        return { ok: true as const, value, remaining: remaining(next), next: nextField() };
      },
      submit: async () => {
        if (sentRef.current) return { ok: true };
        const left = remaining(formRef.current);
        if (left.length) return { ok: false, error: "some required fields are still empty", remaining: left };
        return doSubmit();
      },
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- reads refs; re-attach per opening
  }, [open]);

  useEffect(() => {
    if (!open) return;
    setSent(false);
    setError(null);
    setSaving(false);
    // every opening starts empty — the last visitor's name and number used to
    // still be in the fields (client feedback)
    setForm(EMPTY);
    setIso("IN");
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

  useLayoutEffect(() => {
    const el = cardRef.current;
    if (!open || !el) return;
    const measure = () => {
      // offsetHeight ignores `scale`; the desktop 90% page zoom is applied on top
      const zoom = parseFloat(getComputedStyle(el).zoom) || 1;
      const natural = el.offsetHeight * zoom;
      setFit(Math.min(1, (window.innerHeight - 24) / natural));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [open, mounted, sent]);

  if (!mounted || !open) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Reserve your child's place"
      data-lenis-prevent
      onClick={onClose}
      className={`fixed inset-0 z-[110] flex items-center justify-center overflow-hidden overscroll-contain bg-[#1a1a1a]/90 p-3 transition-opacity duration-300 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* Figma "Model box" (5538:13867): a floating rounded CARD on mobile
         too (358 wide, 16px margins, 24px radius) — not a full-screen sheet. */}
      <div
        ref={cardRef}
        onClick={(e) => e.stopPropagation()}
        style={{ scale: fit < 1 ? String(fit) : undefined }}
        className={`page-zoom relative shrink-0 overflow-hidden rounded-[28px] shadow-[0_40px_120px_-24px_rgba(0,0,0,0.5)] transition-transform duration-300 ${
          sent ? "w-full max-w-[660px] bg-white" : "w-full max-w-[460px] bg-[#fdf8f5] md:max-w-[1100px]"
        } ${visible ? "translate-y-0" : "translate-y-3"}`}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 z-10 flex size-11 items-center justify-center rounded-[10px] text-[#16133a] transition-colors hover:bg-black/5 md:right-6 md:top-6"
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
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
          <div className="flex flex-col md:flex-row md:items-stretch">
            {/* form column */}
            <div className="flex min-w-0 flex-col px-5 py-5 sm:p-8 md:w-[58%] md:shrink-0 md:py-7 md:pl-10 md:pr-6">
              <Logo className="w-[150px] max-sm:w-[130px] md:w-[168px]" />
              <h3 className="mt-6 text-[26px] font-extrabold leading-[1.15] tracking-[-0.8px] text-[#16133a] sm:text-[32px] md:mt-5 md:text-[34px] max-sm:mt-3 max-sm:text-[22px]">
                Welcome to <span className="text-[#ff6800]">New world of Chess</span>
              </h3>

              <form
                // no browser autofill of the previous visitor's details
                autoComplete="off"
                className="mt-4 flex flex-col gap-3 max-sm:mt-3 max-sm:gap-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  void doSubmit();
                }}
              >
                <label className="flex flex-col gap-1.5">
                  <span className={LABEL}>Child&apos;s Name*</span>
                  <span className="relative">
                    <FieldIcon d={ICON.user} />
                    <input
                      className={`${INPUT} pl-11 max-sm:pl-8`}
                      placeholder="Enter child's full name"
                      required
                      value={form.childName}
                      data-cc-field="childName"
                      onChange={set("childName")}
                    />
                  </span>
                </label>

                <div className="grid grid-cols-2 gap-3 max-sm:gap-2 sm:gap-6">
                  <label className="flex min-w-0 flex-col gap-1.5">
                    <span className={LABEL}>Age*</span>
                    <span className="relative">
                      <FieldIcon d={ICON.calendar} />
                      <select
                        className={`${INPUT} appearance-none pl-11 max-sm:pl-8 pr-9 max-sm:pr-6 ${form.childAge ? "" : "text-[#6b6b6b]"}`}
                        required
                        value={form.childAge}
                      data-cc-field="childAge"
                        onChange={set("childAge")}
                      >
                        <option value="" disabled>
                          Select age
                        </option>
                        {AGES.map((a) => (
                          <option key={a} value={a} className="text-[#0b0b0b]">
                            {a}
                          </option>
                        ))}
                      </select>
                      <Chevron />
                    </span>
                  </label>
                  <label className="flex min-w-0 flex-col gap-1.5">
                    <span className={LABEL}>City*</span>
                    <span className="relative">
                      <FieldIcon d={ICON.pin} />
                      {/* common cities to pick from; any city can be typed */}
                      <input
                        className={`${INPUT} pl-11 max-sm:pl-8 pr-9 max-sm:pr-6`}
                        list="founder-cities"
                        placeholder="Select city"
                        required
                        value={form.city}
                      data-cc-field="city"
                        onChange={set("city")}
                      />
                      <datalist id="founder-cities">
                        {CITIES.map((c) => (
                          <option key={c} value={c} />
                        ))}
                      </datalist>
                      <Chevron />
                    </span>
                  </label>
                </div>

                <p className="mt-1 text-[20px] font-bold tracking-[-0.3px] text-[#16133a] max-sm:mt-0.5 max-sm:text-[16px]">How to reach you?</p>

                <div className="-mt-1 grid grid-cols-2 gap-3 max-sm:gap-2 sm:gap-6">
                  <label className="flex min-w-0 flex-col gap-1.5">
                    <span className={LABEL}>Parent&apos;s Name*</span>
                    <span className="relative">
                      <FieldIcon d={ICON.user} />
                      <input
                        className={`${INPUT} pl-11 max-sm:pl-8`}
                        placeholder="Enter parent's name"
                        required
                        value={form.parentName}
                      data-cc-field="parentName"
                        onChange={set("parentName")}
                      />
                    </span>
                  </label>
                  <label className="flex min-w-0 flex-col gap-1.5">
                    <span className={LABEL}>Email Address*</span>
                    <span className="relative">
                      <FieldIcon d={ICON.mail} />
                      <input
                        className={`${INPUT} pl-11 max-sm:pl-8`}
                        type="email"
                        placeholder="Enter email address"
                        required
                        value={form.email}
                      data-cc-field="email"
                        onChange={set("email")}
                      />
                    </span>
                  </label>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-6">
                  {/* a div, not a label: the code picker's trigger is a button */}
                  <div className="flex min-w-0 flex-col gap-1.5">
                    <span className={LABEL}>WhatsApp Number*</span>
                    <div className="flex h-11 items-stretch rounded-[10px] max-sm:h-10 border border-[#d6d6d6] bg-white focus-within:border-[#ff6800]">
                      <div className="w-[142px] shrink-0">
                        <CountrySelect
                          className="h-11 w-full rounded-l-[10px] border-0 bg-transparent pl-3 text-[15px] text-[#0b0b0b] outline-none max-sm:h-10"
                          display="dial"
                          ariaLabel="Country code"
                          leading={<WhatsAppIcon />}
                          value={iso}
                          onChange={pickCountry}
                        />
                      </div>
                      <input
                        className="min-w-0 flex-1 rounded-r-[10px] bg-transparent pl-1 pr-3 text-[14px] text-[#0b0b0b] outline-none placeholder:text-[#6b6b6b]"
                        inputMode="numeric"
                        aria-label="WhatsApp number"
                        pattern={india ? "[0-9]{10}" : "[0-9]{6,14}"}
                        title={india ? "Enter a 10 digit mobile number" : "Enter the number without the country code"}
                        placeholder={india ? "10 digit number" : "WhatsApp number"}
                        required
                        value={form.whatsapp}
                      data-cc-field="whatsapp"
                        onChange={set("whatsapp")}
                      />
                    </div>
                  </div>
                  <label className="flex min-w-0 flex-col gap-1.5">
                    <span className={`${LABEL} flex items-center gap-1.5`}>
                      <span aria-hidden className="flex size-[18px] items-center justify-center rounded-full bg-[#ff8a1f] text-white">
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none">
                          <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" />
                        </svg>
                      </span>
                      Add Another Number
                    </span>
                    <input
                      className={INPUT}
                      inputMode="numeric"
                      aria-label="Another number (optional)"
                      pattern="[0-9+ ]{6,16}"
                      title="Another phone number (optional)"
                      value={form.altWhatsapp}
                      data-cc-field="altWhatsapp"
                      onChange={set("altWhatsapp")}
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 sm:gap-6">
                  <div className="flex min-w-0 flex-col gap-1.5">
                    <span className={LABEL}>Country*</span>
                    <CountrySelect
                      className={`${INPUT} font-medium`}
                      display="name"
                      ariaLabel="Country"
                      leading={<GlobeIcon />}
                      required
                      value={iso}
                      onChange={pickCountry}
                    />
                  </div>
                </div>

                <fieldset>
                  <legend className={`${LABEL} mb-2.5 max-sm:mb-1.5`}>How would you describe your child&apos;s chess-playing level?*</legend>
                  <div className="grid grid-cols-4 gap-3 max-sm:gap-1.5">
                    {LEVELS.map((l) => (
                      <label
                        key={l.name}
                        className={`relative flex cursor-pointer flex-col items-center gap-1 rounded-[12px] border px-2 py-2.5 transition-colors max-sm:rounded-[10px] max-sm:px-0.5 max-sm:pb-1.5 max-sm:pt-4 ${
                          form.chessLevel === l.name ? "border-[#ff6800] bg-[#fff6ef]" : "border-[#d6d6d6] bg-white hover:border-[#bdbdbd]"
                        }`}
                      >
                        <input
                          type="radio"
                          name="chessLevel"
                          value={l.name}
                          required
                          checked={form.chessLevel === l.name}
                          onChange={set("chessLevel")}
                          className="absolute left-3 top-3 size-[18px] cursor-pointer accent-[#ff6800] max-sm:left-1.5 max-sm:top-1.5 max-sm:size-3.5"
                        />
                        <Bars color={l.color} />
                        <span className="text-[15px] font-medium text-[#0b0b0b] max-sm:text-[11px]">{l.name}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                {error && (
                  <p role="alert" className="text-[14px] font-medium text-[#ec1380]">
                    {error}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={saving}
                  className="mt-1 flex h-[52px] w-full items-center justify-center gap-3 rounded-[12px] text-[20px] max-sm:h-11 max-sm:text-[17px] font-bold text-white shadow-[0_8px_20px_-8px_rgba(255,104,0,0.7)] transition-transform hover:scale-[1.01] active:scale-[0.99] disabled:opacity-70"
                  style={{ backgroundImage: "linear-gradient(180deg,#ff8a1f 0%,#ff6800 100%)" }}
                >
                  {saving ? "Submitting…" : "Continue"}
                  {!saving && (
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
                      <path d="M4 12h15M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </button>
              </form>
            </div>

            {/* illustration — the boy climbing the ChessCurve books */}
            <div className="relative hidden min-w-0 flex-1 items-center justify-center p-6 md:flex">
              <img
                decoding="async"
                src="/assets/prereg/reserve-boy-tight.webp"
                alt=""
                aria-hidden
                className="h-auto max-h-full w-full max-w-[460px] object-contain"
              />
            </div>
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}
