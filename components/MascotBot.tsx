"use client";

import { useEffect, useState } from "react";
import FounderModal from "./FounderModal";

/* Cheeku — the floating helper mascot. Sits sticky in the bottom-right corner
   of every page. On a visitor's first arrival it rockets in 10s after load
   (once per session); after that it's shown immediately. Clicking it opens the
   "You're Becoming a Founder" lead-capture modal. A small × parks it for the
   rest of the session. */

const SEEN_KEY = "cc-mascot-seen";
const PARKED_KEY = "cc-mascot-parked";
const DELAY_MS = 10_000;

export default function MascotBot() {
  const [shown, setShown] = useState(false);
  const [entrance, setEntrance] = useState(false); // play the fly-in
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    let parked = false;
    let seen = false;
    try {
      parked = sessionStorage.getItem(PARKED_KEY) === "1";
      seen = sessionStorage.getItem(SEEN_KEY) === "1";
    } catch {
      /* storage unavailable — treat as first visit */
    }
    if (parked) return;

    if (seen) {
      setShown(true);
      return;
    }

    const t = setTimeout(() => {
      try {
        sessionStorage.setItem(SEEN_KEY, "1");
      } catch {}
      setEntrance(true);
      setShown(true);
    }, DELAY_MS);
    return () => clearTimeout(t);
  }, []);

  function park() {
    try {
      sessionStorage.setItem(PARKED_KEY, "1");
    } catch {}
    setShown(false);
  }

  if (!shown) return null;

  return (
    <>
      <div
        className={`fixed bottom-3 right-3 z-[90] flex items-end gap-2 sm:bottom-4 sm:right-4 ${
          entrance ? "anim-mascot-fly-in" : ""
        }`}
      >
        {/* speech bubble */}
        <span
          className={`mb-6 hidden select-none rounded-2xl rounded-br-sm bg-white px-3 py-1.5 text-[13px] font-semibold text-navy shadow-[0_8px_24px_-8px_rgba(0,0,0,0.25)] sm:block ${
            entrance ? "anim-mascot-bubble" : ""
          }`}
          style={entrance ? { animationDelay: "0.7s" } : undefined}
        >
          Hello 👋
        </span>

        <div className="relative">
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            aria-label="Chat with Cheeku — reserve your place"
            className="block transition-transform hover:scale-105 active:scale-95"
          >
            <img
              src="/assets/bot/bot-mascot.png"
              alt=""
              className="anim-mascot-float h-[76px] w-auto drop-shadow-[0_18px_22px_rgba(0,0,0,0.25)] sm:h-[104px] md:h-[124px]"
            />
          </button>

          <button
            type="button"
            onClick={park}
            aria-label="Hide Cheeku"
            className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full border border-[#e6e6e6] bg-white text-[#535353] shadow-sm transition-colors hover:bg-[#fafafa]"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>

      <FounderModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
