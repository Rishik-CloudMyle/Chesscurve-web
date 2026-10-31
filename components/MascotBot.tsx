"use client";

import { useEffect, useState } from "react";
import CheekuChat from "./cheeku/CheekuChat";

/* Cheeku — the floating robot in the bottom-right corner of every page. On a
   visitor's first arrival it rockets in 5s after load (once per session);
   after that it's shown immediately. Tapping it opens the assistant
   (CheekuChat), which is laid out like the ElevenLabs widget. */

const SEEN_KEY = "cc-mascot-seen";
const DELAY_MS = 5_000;

export default function MascotBot() {
  const [shown, setShown] = useState(false);
  const [entrance, setEntrance] = useState(false); // play the fly-in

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

  return shown ? <CheekuChat entrance={entrance} /> : null;
}
