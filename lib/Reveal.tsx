"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  id?: string;
  as?: "div" | "section";
  /** Stagger direct children instead of animating the wrapper as one block. */
  stagger?: boolean;
  delay?: number;
  y?: number;
};

/**
 * Fades/slides content up as it enters the viewport. Used across every
 * section so a 20,000px page reads as considered rather than just long.
 */
export default function Reveal({
  children,
  className,
  id,
  as = "div",
  stagger = false,
  delay = 0,
  y = 28,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Test hook: `?noreveal` renders content in its final (visible) state so a
    // static full-page screenshot isn't blank below the fold. No effect on
    // normal loads, where the param is absent.
    if (typeof window !== "undefined" && new URLSearchParams(window.location.search).has("noreveal")) {
      return;
    }

    const targets = stagger ? Array.from(el.children) : el;
    gsap.set(targets, { opacity: 0, y });

    const ctx = gsap.context(() => {
      gsap.to(targets, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        delay,
        ease: "power3.out",
        stagger: stagger ? 0.12 : 0,
        // once the reveal has played, drop the inline transform/opacity so the
        // section isn't left on its own GPU layer — ~100 Reveals per page kept
        // promoted made scrolling stutter.
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [stagger, delay, y]);

  const Comp = as;
  return (
    <Comp ref={ref as never} id={id} className={className}>
      {children}
    </Comp>
  );
}
