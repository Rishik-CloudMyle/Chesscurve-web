"use client";

import { useEffect, useState } from "react";
import useInView from "@/lib/useInView";

const WORDS = ["Graduation.", "Victory.", "Mastery.", "Greatness.", "Excellence."];
const HOLD_MS = 3400; // how long a fully-revealed word sits before the next cycle starts
const LETTER_STAGGER_MS = 45;
const LETTER_DURATION_MS = 550;

/**
 * Rotates the emphasis word through WORDS. Each incoming word reveals
 * letter-by-letter (staggered fade + rise) rather than swapping as a block —
 * the outgoing word does a quick, un-staggered fade so the eye isn't
 * tracking two animations at once. All words share one grid cell so the
 * line never reflows mid-transition; an invisible copy of the longest word
 * reserves the box width up front.
 */
export default function WordCycle() {
  const [index, setIndex] = useState(0);
  const [ref, inView] = useInView<HTMLSpanElement>();

  useEffect(() => {
    if (!inView) return;
    const id = setInterval(() => {
      setIndex((v) => (v + 1) % WORDS.length);
    }, HOLD_MS);
    return () => clearInterval(id);
  }, [inView]);

  const longest = WORDS.reduce((a, b) => (b.length > a.length ? b : a));
  const word = WORDS[index];

  return (
    <span ref={ref} className="relative inline-grid align-bottom text-left">
      <span aria-hidden className="invisible col-start-1 row-start-1 whitespace-nowrap">
        {longest}
      </span>
      <span
        key={index}
        aria-hidden
        className="col-start-1 row-start-1 whitespace-nowrap font-serif italic text-orange"
      >
        {word.split("").map((ch, i) => (
          <span
            key={i}
            className="inline-block opacity-0"
            style={{
              animation: `letter-in ${LETTER_DURATION_MS}ms cubic-bezier(.22,1,.36,1) forwards`,
              animationDelay: `${i * LETTER_STAGGER_MS}ms`,
            }}
          >
            {ch === " " ? " " : ch}
          </span>
        ))}
      </span>
      <span className="sr-only">{word}</span>
    </span>
  );
}
