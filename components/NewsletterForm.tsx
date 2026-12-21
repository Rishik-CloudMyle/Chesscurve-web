"use client";

import { useState } from "react";
import { notifySent } from "@/lib/sent";

const ORANGE =
  "linear-gradient(180deg,rgba(255,255,255,0.2) 0%,rgba(255,255,255,0) 100%),linear-gradient(90deg,#ff6800,#ff6800)";

/**
 * Footer newsletter signup.
 *
 * The markup was previously a bare <form> with no handler and an input with no
 * name — submitting it reloaded the page and the address went nowhere. It now
 * saves to /api/leads like the other two capture points.
 */
export default function NewsletterForm() {
  const [saving, setSaving] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (done) {
    return (
      <p className="rounded-[10px] border border-[#adedcb] bg-[#edfcf4] px-3 py-2.5 text-[14px] font-medium text-[#118a5b]">
        You&apos;re subscribed — thank you!
      </p>
    );
  }

  return (
    <form
      className="flex gap-2"
      onSubmit={async (e) => {
        e.preventDefault();
        if (saving) return;
        const email = String(new FormData(e.currentTarget).get("email") ?? "").trim();
        if (!email) return;
        setSaving(true);
        setError(null);
        try {
          const res = await fetch("/api/leads", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ source: "newsletter", email, page: window.location.pathname }),
          });
          if (!res.ok) {
                        // the proxy passes the API's validation message through
                        const detail = await res
                          .json()
                          .then((d) => (typeof d?.error === "string" ? d.error : null))
                          .catch(() => null);
                        throw new Error(detail ?? "");
                      }
          setDone(true);
          notifySent({ title: "You're subscribed!", text: "Thanks for joining — our team will be in touch within 1 day." });
        } catch (err) {
          setError(err instanceof Error && err.message ? err.message : "Could not subscribe. Please try again.");
        } finally {
          setSaving(false);
        }
      }}
    >
      <div className="flex flex-1 flex-col gap-1">
        <div className="flex items-center rounded-[10px] border border-[#e6e6e6] px-3 py-2">
          <input
            type="email"
            name="email"
            required
            placeholder="Your email address"
            className="w-full bg-transparent text-[14px] leading-5 tracking-[-0.14px] text-[#00063d] outline-none placeholder:text-[#80839e]"
          />
        </div>
        {error && (
          <span role="alert" className="text-[12px] font-medium text-[#ec1380]">
            {error}
          </span>
        )}
      </div>
      <button
        type="submit"
        disabled={saving}
        className="inline-flex h-[38px] shrink-0 items-center justify-center rounded-[10px] border border-white/[0.12] px-4 text-[15px] font-semibold leading-5 text-white shadow-[0px_1px_2px_0px_rgba(14,18,27,0.24),0px_0px_0px_1px_#f97316] transition-transform hover:scale-[1.02] active:scale-[0.99] disabled:opacity-70"
        style={{ backgroundImage: ORANGE }}
      >
        {saving ? "…" : "Subscribe"}
      </button>
    </form>
  );
}
