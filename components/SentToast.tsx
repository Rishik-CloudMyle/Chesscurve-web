"use client";

import { useEffect, useRef, useState } from "react";
import { SENT_EVENT, type SentDetail } from "@/lib/sent";

/* Site-wide "Message sent" celebration: Cheeku flies in carrying an envelope,
   drops it into the card (which pops), confetti bursts, and the message reads
   "our team will get back to you within 1 day". Triggered by notifySent()
   from every form and from Cheeku's booking/message tools. Closes itself after
   a few seconds, or with ×. Announced to screen readers (role="status"). */

const SHOW_MS = 5_500;
const CONFETTI = ["#ff6800", "#9c33ff", "#ec1380", "#22a06b", "#ffb020", "#2f6bff"];

export default function SentToast() {
  const [msg, setMsg] = useState<(SentDetail & { key: number }) | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const on = (e: Event) => {
      const d = (e as CustomEvent<SentDetail>).detail ?? {};
      setMsg({ ...d, key: Date.now() });
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setMsg(null), SHOW_MS);
    };
    window.addEventListener(SENT_EVENT, on);
    return () => {
      window.removeEventListener(SENT_EVENT, on);
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  if (!msg) return null;
  return (
    <div className="pointer-events-none fixed inset-x-0 top-[132px] z-[120] flex justify-center px-3 sm:top-[150px]" role="status" aria-live="polite">
      <div key={msg.key} className="sent-card pointer-events-auto relative w-full max-w-[420px]">
        {/* confetti */}
        {Array.from({ length: 18 }).map((_, i) => (
          <span
            key={i}
            aria-hidden
            className="sent-confetti absolute left-1/2 top-1/2 h-2 w-1.5 rounded-[2px]"
            style={{
              background: CONFETTI[i % CONFETTI.length],
              ["--cx" as string]: `${Math.cos((i / 18) * Math.PI * 2) * (120 + (i % 3) * 40)}px`,
              ["--cy" as string]: `${Math.sin((i / 18) * Math.PI * 2) * (70 + (i % 4) * 22)}px`,
              ["--cr" as string]: `${(i * 47) % 360}deg`,
              animationDelay: `${0.75 + (i % 6) * 0.03}s`,
            }}
          />
        ))}
        <div className="relative flex items-center gap-4 overflow-hidden rounded-[20px] border border-[#ffe1cc] bg-white p-4 pr-10 shadow-[0_24px_60px_-18px_rgba(0,0,0,0.35)]">
          <span className="sent-glow pointer-events-none absolute -left-10 -top-10 size-40 rounded-full bg-[radial-gradient(circle,#fff1e6_0%,rgba(255,241,230,0)_70%)]" />
          {/* Cheeku flies in with the envelope */}
          <span className="sent-bot relative block size-[72px] shrink-0">
            <img src="/assets/bot/bot-mascot.webp" alt="" aria-hidden className="absolute inset-0 size-full object-contain" />
            <span className="sent-envelope absolute -right-1 bottom-1 flex size-7 items-center justify-center rounded-[8px] bg-[#ff6800] text-white shadow-md">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M4 6h16v12H4z" />
                <path d="m4 7 8 6 8-6" />
              </svg>
            </span>
          </span>
          <div className="relative min-w-0">
            <p className="flex items-center gap-1.5 text-[16px] font-semibold leading-6 text-[#0b0b0b]">
              <span className="sent-check flex size-5 items-center justify-center rounded-full bg-[#22a06b] text-white">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </span>
              {msg.title ?? "Message sent!"}
            </p>
            <p className="mt-0.5 text-[14px] leading-5 text-[#535353]">{msg.text ?? "Our team will get back to you within 1 day."}</p>
          </div>
          <button
            type="button"
            onClick={() => setMsg(null)}
            aria-label="Close"
            className="absolute right-2 top-2 flex size-7 items-center justify-center rounded-full text-[#8a8a8a] transition-colors hover:bg-[#f5f5f5] hover:text-[#0b0b0b]"
          >
            ×
          </button>
          {/* time-left bar */}
          <span className="sent-bar absolute bottom-0 left-0 h-[3px] w-full origin-left bg-[linear-gradient(90deg,#ff8633,#ff6800)]" style={{ animationDuration: `${SHOW_MS}ms` }} />
        </div>
      </div>
    </div>
  );
}
