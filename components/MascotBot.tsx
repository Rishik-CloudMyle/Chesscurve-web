"use client";

import { useEffect, useState } from "react";
import { useLeadModal } from "./LeadModalProvider";

/* Cheeku — the floating helper mascot. Sits sticky in the bottom-right corner
   of every page. On a visitor's first arrival it rockets in 10s after load
   (once per session); after that it's shown immediately. Clicking it opens the
   "You're Becoming a Founder" lead-capture modal. */

const SEEN_KEY = "cc-mascot-seen";
const DELAY_MS = 10_000;

export default function MascotBot() {
  const [shown, setShown] = useState(false);
  const [entrance, setEntrance] = useState(false); // play the fly-in
  const { open: openLeadModal } = useLeadModal();

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN_KEY) === "1";
    } catch {
      /* storage unavailable — treat as first visit */
    }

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
            onClick={() => openLeadModal("mascot")}
            aria-label="Chat with Cheeku — reserve your place"
            className="block transition-transform hover:scale-105 active:scale-95"
          >
            {/* The float animation sits on the wrapper and the drop-shadow on
               the image. With both on one element the filter was re-rasterised
               every frame — and this is fixed-position on every route, so it
               never stops. Split, the image rasterises once and the wrapper's
               transform stays on the compositor. */}
            <span className="anim-mascot-float block">
              <img
                src="/assets/bot/bot-mascot.png"
                alt=""
                className="h-[76px] w-auto drop-shadow-[0_18px_22px_rgba(0,0,0,0.25)] sm:h-[104px] md:h-[124px]"
              />
            </span>
          </button>
        </div>
      </div>
    </>
  );
}
