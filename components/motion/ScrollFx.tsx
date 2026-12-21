"use client";

import { useEffect, useRef } from "react";

/* Site-wide scroll feedback: a thin orange progress bar along the very top of
   the window, and a soft shadow on the pinned header once the page scrolls. */
export default function ScrollFx() {
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
      document.querySelector("header")?.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-[130] h-[3px]">
      <div ref={bar} className="h-full origin-left bg-[linear-gradient(90deg,#9c33ff,#ec1380,#ff6800)] shadow-[0_0_8px_rgba(255,104,0,0.6)]" style={{ transform: "scaleX(0)" }} />
    </div>
  );
}
