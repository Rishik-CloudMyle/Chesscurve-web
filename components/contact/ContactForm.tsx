"use client";

import { useState } from "react";
import CountrySelect from "../CountrySelect";
import { COUNTRIES, type Country } from "@/lib/countries";
import { notifySent } from "@/lib/sent";

/* Contact Us form → /api/leads (source "contact_form"): the message reaches
   the sales team in TeleCRM, the contact also reaches the ChessCurve API. On
   success the site-wide "Message sent" celebration plays. */

const ROLES = ["Parent", "Student", "School / Academy", "Other"];
const AGES = ["4–6 years", "7–9 years", "10–12 years", "13–15 years", "16+ / Adult"];
const LEVELS = ["Complete beginner", "Knows the basics", "Plays tournaments", "FIDE-rated"];
const TOPICS = ["Book a demo", "Programs & curriculum", "Fees & plans", "Scholarship", "Technical support", "Schools & partnerships", "Other"];

const INPUT =
  "h-12 w-full rounded-[12px] border border-[#e2e2e2] bg-white px-4 text-[15px] text-[#0b0b0b] outline-none transition-[border-color,box-shadow] placeholder:text-[#a3a3a3] focus:border-[#ff6800] focus:shadow-[0_0_0_4px_rgba(255,104,0,0.12)]";
const LABEL = "mb-1.5 block text-[13px] font-medium text-[#3a3a3a]";

const INDIA = COUNTRIES.find((c) => c.iso === "IN") ?? COUNTRIES[0];

export default function ContactForm() {
  const [country, setCountry] = useState<Country>(INDIA);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const whatsapp = get("whatsapp").replace(/\D/g, "");
    if (whatsapp.length < 7) return setError("Please enter a valid WhatsApp number.");
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "contact_form",
          parentName: get("name"),
          email: get("email"),
          whatsapp,
          country: country.name,
          city: get("city"),
          childAge: get("age"),
          chessLevel: get("level"),
          enquiryType: get("topic"),
          message: get("message"),
          plan: `contact-${get("role").toLowerCase().replace(/[^a-z]+/g, "-")}`,
          page: "/contact",
        }),
      });
      if (!res.ok) throw new Error();
      form.reset();
      setDone(true);
      notifySent();
    } catch {
      setError("Couldn't send just now. Please try again, or WhatsApp us on +91 81060 68181.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2" noValidate={false}>
      <div>
        <label className={LABEL} htmlFor="c-name">Your name *</label>
        <input id="c-name" name="name" required autoComplete="name" placeholder="Full name" className={INPUT} />
      </div>
      <div>
        <label className={LABEL} htmlFor="c-role">I am a *</label>
        <select id="c-role" name="role" required defaultValue="" className={INPUT}>
          <option value="" disabled>Select</option>
          {ROLES.map((r) => <option key={r}>{r}</option>)}
        </select>
      </div>
      <div>
        <label className={LABEL} htmlFor="c-email">Email *</label>
        <input id="c-email" name="email" type="email" required autoComplete="email" placeholder="you@example.com" className={INPUT} />
      </div>
      <div>
        <label className={LABEL} htmlFor="c-wa">WhatsApp number *</label>
        <div className="flex gap-2">
          <CountrySelect
            value={country.iso}
            onChange={setCountry}
            display="dial"
            ariaLabel="Country code"
            className="h-12 shrink-0 rounded-[12px] border border-[#e2e2e2] bg-white px-3 text-[14px]"
          />
          <input id="c-wa" name="whatsapp" required inputMode="tel" autoComplete="tel-national" placeholder="10 digit number" className={INPUT} />
        </div>
      </div>
      <div>
        <label className={LABEL} htmlFor="c-city">City</label>
        <input id="c-city" name="city" autoComplete="address-level2" placeholder="e.g. Hyderabad" className={INPUT} />
      </div>
      <div>
        <label className={LABEL} htmlFor="c-age">Child&apos;s age</label>
        <select id="c-age" name="age" defaultValue="" className={INPUT}>
          <option value="">Prefer not to say</option>
          {AGES.map((a) => <option key={a}>{a}</option>)}
        </select>
      </div>
      <div>
        <label className={LABEL} htmlFor="c-level">Chess level</label>
        <select id="c-level" name="level" defaultValue="" className={INPUT}>
          <option value="">Not sure</option>
          {LEVELS.map((l) => <option key={l}>{l}</option>)}
        </select>
      </div>
      <div>
        <label className={LABEL} htmlFor="c-topic">How can we help? *</label>
        <select id="c-topic" name="topic" required defaultValue="" className={INPUT}>
          <option value="" disabled>Select a topic</option>
          {TOPICS.map((t) => <option key={t}>{t}</option>)}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label className={LABEL} htmlFor="c-msg">Message *</label>
        <textarea
          id="c-msg"
          name="message"
          required
          rows={4}
          maxLength={1500}
          placeholder="Tell us about your child and what you'd like to achieve"
          className={`${INPUT} h-auto resize-y py-3`}
        />
      </div>
      <label className="flex items-start gap-2.5 text-[13px] leading-5 text-[#535353] sm:col-span-2">
        <input type="checkbox" required className="mt-0.5 size-4 shrink-0 accent-[#ff6800]" />
        <span>
          I agree that ChessCurve may contact me about my enquiry, as described in the{" "}
          <a href="/privacy" className="font-medium text-[#ff6800] underline-offset-2 hover:underline">Privacy Policy</a>.
        </span>
      </label>
      {error && <p className="text-[14px] text-[#d93025] sm:col-span-2" role="alert">{error}</p>}
      {done && !error && (
        <p className="text-[14px] font-medium text-[#22a06b] sm:col-span-2" role="status">
          ✓ Message sent — our team will get back to you within 1 day.
        </p>
      )}
      <div className="flex flex-col items-start gap-2 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[12px] text-[#8a8a8a]">* Required. We use your details only to reply to you.</p>
        <button
          type="submit"
          disabled={busy}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-[12px] px-7 text-[15px] font-semibold text-white shadow-[0px_1px_2px_rgba(14,18,27,0.24),0px_0px_0px_1px_#f97316] transition-transform hover:scale-[1.02] active:scale-[0.99] disabled:opacity-70"
          style={{ backgroundImage: "linear-gradient(180deg,rgba(255,255,255,0.2) 0%,rgba(255,255,255,0) 100%),linear-gradient(90deg,#ff6800,#ff6800)" }}
        >
          {busy ? "Sending…" : "Send message"}
          {!busy && <span aria-hidden>→</span>}
        </button>
      </div>
    </form>
  );
}
