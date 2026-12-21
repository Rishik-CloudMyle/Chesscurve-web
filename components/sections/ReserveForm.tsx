"use client";

import { useState } from "react";
import { notifySent } from "@/lib/sent";
import Reveal from "@/lib/Reveal";
import { COUNTRIES } from "@/lib/countries";
import CountrySelect from "../CountrySelect";
import PageGrid from "../PageGrid";
import SectionEyebrow from "../SectionEyebrow";

/* Figma "Pre-Register v2" / "Reserve your child's place" (node 5317:8868).
   Grey panel: centred eyebrow + two-tone 48px headline + supporting line, then
   a two-column row — the parent/student lead form on the left and the
   founding-student illustration on the right. */

const SHEEN_ORANGE =
  "linear-gradient(180deg,rgba(255,255,255,0.2) 0%,rgba(255,255,255,0) 100%),linear-gradient(90deg,#ff6800,#ff6800)";

const INPUT =
  "h-12 w-full rounded-[10px] border border-[#e6e6e6] bg-white px-3 text-[14px] text-[#0b0b0b] shadow-[0px_1px_2px_rgba(0,0,0,0.05)] outline-none placeholder:text-[#404040] focus:border-[#9c33ff]";

function Field({
  label,
  className = "",
  children,
}: {
  label: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <label className={`flex flex-col gap-2 ${className}`}>
      <span className="text-[14px] font-medium text-[#0b0b0b]">{label}</span>
      {children}
    </label>
  );
}

function Select({
  placeholder,
  options,
  name,
}: {
  placeholder: string;
  options: string[];
  name: string;
}) {
  return (
    <div className="relative">
      <select name={name} defaultValue="" className={`${INPUT} appearance-none pr-9`}>
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden
        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#404040]"
      >
        <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

export default function ReserveForm() {
  const [sent, setSent] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // ISO code of the picked country (India by default); the API gets its name
  const [iso, setIso] = useState("IN");
  const country = COUNTRIES.find((c) => c.iso === iso);
  const dial = country?.dial;
  // Indian mobiles are 10 digits; elsewhere national numbers run 6–14
  const india = iso === "IN";

  return (
    // Desktop-only per the Figma note ("not required for Mobile version").
    // The id stays on the section so an anchor still resolves at lg; the CTAs
    // that point here fall back to #final-cta on small screens.
    <section id="reserve" className="relative hidden bg-[#fcfcfc] lg:block">
      <PageGrid chessboard={false} bottomRule />

      <div className="relative mx-auto w-full max-w-[1328px] lg:w-[87.8%] px-6">
        <div className="p-4">
          <Reveal className="flex flex-col items-center gap-12 bg-[#f5f5f5] p-6 sm:gap-14 sm:p-10 lg:p-16">
            {/* header */}
            <div className="flex max-w-[768px] flex-col items-center gap-5 px-2 text-center sm:px-10">
              <SectionEyebrow tone="purple">Pre-registration</SectionEyebrow>
              <h2 className="text-[30px] font-medium leading-[1.15] tracking-[-1.2px] text-[#0b0b0b] sm:text-[40px] lg:text-[48px] lg:leading-[54px] lg:tracking-[-1.44px]">
                Reserve your{" "}
                {/* pr extends the padding box past the italic "e"'s overhang —
                   bg-clip-text only paints where the background is, so the
                   flourish was rendering transparent (looked cut off); the
                   negative margin keeps the layout width unchanged. */}
                <span
                  className="-mr-[0.12em] inline-block bg-[linear-gradient(153deg,#ff8633_0%,#ff6800_100%)] bg-clip-text pr-[0.12em] italic text-transparent"
                  style={{ fontFamily: "var(--font-dm-serif), Georgia, serif" }}
                >
                  place
                </span>
              </h2>
              <p className="max-w-[460px] text-[16px] leading-7 tracking-[-0.18px] text-[#535353] sm:text-[18px]">
                Takes about a minute. Our mentors use these details to prepare your early
                evaluation.
              </p>
            </div>

            {/* form + illustration */}
            <div className="flex w-full flex-col items-center gap-10 lg:flex-row lg:items-center lg:gap-6">
              {/* Figma (5538:9996): two EQUAL 548px columns with a 24px gap in
                 the 1120 row — the old max-w-[798px] let the form eat the
                 image column's share and squeezed the illustration against it. */}
              <form
                // no browser autofill of the previous visitor's details
                autoComplete="off"
                className="flex w-full min-w-0 flex-1 flex-col items-center gap-8"
                onSubmit={async (e) => {
                  e.preventDefault();
                  if (saving) return;
                  // Fields are uncontrolled, so read them straight off the form
                  // rather than mirroring nine inputs into state.
                  const formEl = e.currentTarget;
                  const fd = new FormData(formEl);
                  setSaving(true);
                  setError(null);
                  try {
                    const res = await fetch("/api/leads", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({
                        source: "reserve_form",
                        ...Object.fromEntries(fd.entries()),
                        country: country?.name,
                        page: window.location.pathname,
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
                    formEl.reset(); // nothing left behind for the next visitor
                    setSent(true);
                    notifySent();
                  } catch (err) {
                    setError(err instanceof Error && err.message ? err.message : "Something went wrong. Please try again.");
                  } finally {
                    setSaving(false);
                  }
                }}
              >
                {sent ? (
                  <p className="w-full rounded-[12px] border border-[#adedcb] bg-[#edfcf4] px-5 py-4 text-center text-[15px] font-medium text-[#118a5b]">
                    Thanks! Your place is reserved — our team will reach out on WhatsApp shortly.
                  </p>
                ) : (
                  <>
                    <div className="flex w-full flex-col gap-5">
                      <p className="text-[12px] font-semibold uppercase tracking-[0.48px] text-[#ec1380]">
                        Parent details
                      </p>
                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <Field label="Parent Name">
                          <input name="parentName" className={INPUT} placeholder="Enter your name" required />
                        </Field>
                        <Field label="Email Address">
                          <input name="email" className={INPUT} type="email" placeholder="your@email.com" required />
                        </Field>
                        {/* a div, not a label: the picker's trigger is a button, and
                           a wrapping label would forward clicks on its text to it twice */}
                        <div className="flex min-w-0 flex-col gap-2">
                          <span className="text-[14px] font-medium text-[#0b0b0b]">Country</span>
                          <CountrySelect className={INPUT} required value={iso} onChange={(c) => setIso(c.iso)} />
                        </div>
                        <Field label="WhatsApp Number">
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
                              name="whatsapp"
                              pattern={india ? "[0-9]{10}" : "[0-9]{6,14}"}
                              title={india ? "Enter a 10 digit mobile number" : "Enter the number without the country code"}
                              placeholder={india ? "10 digit number" : "WhatsApp number"}
                              required
                            />
                          </div>
                        </Field>
                      </div>
                    </div>

                    <div className="flex w-full flex-col gap-5">
                      <p className="text-[12px] font-semibold uppercase tracking-[0.48px] text-[#ec1380]">
                        Student details
                      </p>
                      <div className="grid grid-cols-1 gap-x-5 gap-y-4 sm:grid-cols-2">
                        <Field label="Child's Name">
                          <input name="childName" className={INPUT} placeholder="Child's full name" required />
                        </Field>
                        <Field label="Child's Age">
                          <input name="childAge" className={INPUT} inputMode="numeric" placeholder="e.g. 9 years" required />
                        </Field>
                        <Field label="Current Chess Level">
                          <Select
                            name="chessLevel"
                            placeholder="Select level"
                            options={["Beginner", "Intermediate", "Advanced", "Competitive"]}
                          />
                        </Field>
                        <Field label="Current FIDE Rating (Optional)">
                          <input name="fideRating" className={INPUT} inputMode="numeric" placeholder="Leave blank if unrated" />
                          <span className="text-[12px] text-[#737373]">
                            Only if your child has an official FIDE rating.
                          </span>
                        </Field>
                        <Field label="Preferred Language">
                          <Select
                            name="preferredLanguage"
                            placeholder="Select language"
                            options={["English", "Hindi", "Telugu", "Tamil", "Kannada", "Malayalam"]}
                          />
                        </Field>
                        <Field label="Select Semester">
                          <Select
                            name="semester"
                            placeholder="Select semester"
                            options={["1-2", "3-4", "5-6"]}
                          />
                        </Field>
                      </div>
                    </div>

                    {error && (
                      <p role="alert" className="text-[14px] font-medium text-[#ec1380]">
                        {error}
                      </p>
                    )}
                    {/* Figma (node 5538:10092) pins the button to the form
                       column's left edge on desktop, 176 × 48 via px-16 +
                       inner p-4 → 20px/12px effective padding. */}
                    <button
                      type="submit"
                      disabled={saving}
                      className="mt-2 self-center rounded-[10px] border border-white/[0.12] px-5 py-3 text-[16px] font-semibold leading-6 text-white shadow-[0px_1px_2px_0px_rgba(14,18,27,0.24),0px_0px_0px_1px_#f97316] transition-transform hover:scale-[1.02] active:scale-[0.99] disabled:opacity-70 lg:self-start"
                      style={{ backgroundImage: SHEEN_ORANGE }}
                    >
                      {saving ? "Reserving…" : "Reserve my place"}
                    </button>
                  </>
                )}
              </form>

              <div className="flex w-full flex-1 justify-center">
                {/* tight-trimmed asset: the original PNG carried 32% transparent
                   padding on its left, which pushed the visible art ~128px
                   away from the form and shrank it — the untrimmed box matched
                   Figma's geometry but not its visual. */}
                <img decoding="async"
                  src="/assets/prereg/reserve-boy-tight.webp"
                  alt=""
                  aria-hidden
                  className="w-[280px] max-w-full object-contain sm:w-[360px] lg:w-[396px]"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
