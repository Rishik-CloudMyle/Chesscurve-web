"use client";

import { useEffect, useRef, useState } from "react";

/**
 * `[ref, inView]` — true while the element is on screen (or within `rootMargin`
 * of it).
 *
 * Used to park off-screen timers. Several sections above the fold run intervals
 * for the life of the page: the AI-classroom tab carousel animates a track
 * holding six full-size PNGs every 3s, the countdown re-renders its subtree
 * every second, and the hero cycles coaches and its headword. None of that is
 * visible once you're further down the page, but the work still lands on the
 * main thread while you scroll — which is why the page felt heavy from the
 * pricing section onward.
 *
 * `rootMargin` keeps the timer running slightly before the section arrives, so
 * nothing is caught mid-swap as it scrolls in.
 */
export default function useInView<T extends HTMLElement>(rootMargin = "200px") {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin });
    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin]);

  return [ref, inView] as const;
}
