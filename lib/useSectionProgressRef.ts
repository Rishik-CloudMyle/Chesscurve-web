"use client";

import { useEffect, useRef, type RefObject } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Same idea as useSectionProgress, but writes into a ref instead of state —
 * for feeding react-three-fiber's useFrame loop directly without forcing a
 * React re-render on every scroll tick (ScrollTrigger's scrub fires a lot).
 */
export function useSectionProgressRef<T extends HTMLElement>(
  options?: { start?: string; end?: string; pin?: boolean }
): [RefObject<T | null>, RefObject<number>] {
  const elRef = useRef<T | null>(null);
  const progressRef = useRef(0);

  useEffect(() => {
    const el = elRef.current;
    if (!el) return;

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: options?.start ?? "top top",
      end: options?.end ?? "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        progressRef.current = self.progress;
      },
    });

    return () => trigger.kill();
  }, [options?.start, options?.end]);

  return [elRef, progressRef];
}
