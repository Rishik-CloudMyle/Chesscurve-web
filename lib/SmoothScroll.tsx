"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Drives page scroll through Lenis and keeps GSAP's ScrollTrigger in sync with
 * it, so every scroll-driven animation on the page reads from one smoothed
 * scroll position. Tuned lighter than before: a lerp-based follow (no per-frame
 * pow() easing), native momentum on touch, and disabled for reduced motion.
 */
export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      lerp: 0.11,
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 1,
      anchors: { offset: -138 }, // clear the sticky navbar on #hash jumps
    });

    lenis.on("scroll", ScrollTrigger.update);
    // Cheeku's "show on site" scrolls through the same smooth scroller
    window.__lenis = lenis;

    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    // Landing on `/#id` (e.g. a section link followed from /program): Lenis'
    // `anchors` only intercepts in-page clicks, so scroll to the target here
    // once, with the same 92px sticky-navbar offset.
    let hashTimer: ReturnType<typeof setTimeout> | undefined;
    if (window.location.hash.length > 1) {
      hashTimer = setTimeout(() => {
        const el = document.querySelector(window.location.hash);
        if (el) lenis.scrollTo(el as HTMLElement, { offset: -138, immediate: false });
      }, 120);
    }

    // The reserve form is desktop-only, so on phones every `#reserve` CTA would
    // be a dead link (browsers won't scroll to a `display:none` target). Six
    // components link there, so redirect once here instead of duplicating a
    // breakpoint-specific href in each of them.
    const onAnchorClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement | null)?.closest?.('a[href$="#reserve"]');
      if (!link) return;
      const target = document.getElementById("reserve");
      // offsetParent is null when the element (or an ancestor) is display:none
      if (target && target.offsetParent !== null) return;
      const fallback = document.getElementById("final-cta");
      if (!fallback) return;
      e.preventDefault();
      lenis.scrollTo(fallback, { offset: -138, immediate: false });
    };
    document.addEventListener("click", onAnchorClick);

    return () => {
      document.removeEventListener("click", onAnchorClick);
      if (hashTimer) clearTimeout(hashTimer);
      gsap.ticker.remove(raf);
      if (window.__lenis === lenis) delete window.__lenis;
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
