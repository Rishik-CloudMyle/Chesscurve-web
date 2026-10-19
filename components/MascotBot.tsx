"use client";

import { useEffect, useState } from "react";
import CheekuChat from "./cheeku/CheekuChat";

/* Cheeku — the floating helper mascot. Sits sticky in the bottom-right corner
   of every page. On a visitor's first arrival it rockets in 5s after load
   (once per session) as the assistant's invitation; after that it's shown
   immediately. Clicking it opens the Cheeku chat (voice + text), which starts
   with Sign up / Sign in; the mascot steps aside while the chat is open. */

const SEEN_KEY = "cc-mascot-seen";
const DELAY_MS = 5_000;

export default function MascotBot() {
  const [shown, setShown] = useState(false);
  const [entrance, setEntrance] = useState(false); // play the fly-in
  const [chatOpen, setChatOpen] = useState(false);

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

  return (
    <>
      {shown && !chatOpen && (
        <div
          className={`fixed bottom-3 right-3 z-[90] flex items-end gap-2 sm:bottom-4 sm:right-4 ${
            entrance ? "anim-mascot-fly-in" : ""
          }`}
        >
          {/* The separate white "Hello 👋" bubble is gone — the Figma artwork
             (layer "image 2629") has the greeting baked into it, so keeping the
             DOM one showed two bubbles side by side. */}

          <div className="relative">
            <button
              type="button"
              onClick={() => setChatOpen(true)}
              aria-label="Chat with Cheeku"
              aria-haspopup="dialog"
              className="block transition-transform hover:scale-105 active:scale-95"
            >
              {/* The float animation sits on the wrapper and the drop-shadow on
                 the image. With both on one element the filter was re-rasterised
                 every frame — and this is fixed-position on every route, so it
                 never stops. Split, the image rasterises once and the wrapper's
                 transform stays on the compositor. */}
              <span className="anim-mascot-float block">
                <img decoding="async"
                  src="/assets/bot/bot-mascot.webp"
                  alt=""
                  className="h-[76px] w-auto drop-shadow-[0_18px_22px_rgba(0,0,0,0.25)] sm:h-[104px] md:h-[124px]"
                />
              </span>
            </button>
          </div>
        </div>
      )}

      <CheekuChat open={chatOpen} onClose={() => setChatOpen(false)} />
    </>
  );
}
