"use client";

import { useEffect, useRef } from "react";

/* Cheeku's voice orb, in the style of the ElevenLabs website widget: a soft,
   matte sphere whose colours slowly drift into each other, with gentle
   shading and a fine grain — no gloss. Pure CSS (three blurred colour blobs
   drifting inside a circle), so it is cheap enough to run beside a voice call.

   `speed` scales the drift (faster while Cheeku talks or thinks) through the
   animations' playback rate — changing a running animation's duration would
   make the blobs jump — and `level`
   (0–1) swells it slightly with the voice, `dimmed` greys it (mic off). */

const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E\")";

export default function SoftOrb({
  speed = 1,
  level = 0,
  dimmed = false,
  small = false,
  className = "",
}: {
  speed?: number;
  level?: number;
  dimmed?: boolean;
  /** a ~48px orb: finer blur and shading so the colours stay readable */
  small?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const rate = Math.max(0.2, speed);
    for (const a of ref.current?.getAnimations({ subtree: true }) ?? []) {
      if (a.updatePlaybackRate) a.updatePlaybackRate(rate);
      else a.playbackRate = rate;
    }
  }, [speed]);
  return (
    <span
      ref={ref}
      aria-hidden
      className={`relative block overflow-hidden rounded-full bg-[#ffe3cc] transition-[transform,filter] duration-300 ease-out ${
        dimmed ? "grayscale-[0.9]" : ""
      } ${className}`}
      style={{ transform: `scale(${1 + Math.min(1, level) * 0.06})` }}
    >
      {/* drifting colour blobs */}
      <span
        className={`anim-cheeku-blob-a absolute left-[-20%] top-[-15%] size-[85%] rounded-full bg-[#ffcf5c] ${small ? "blur-[6px]" : "blur-[22px]"}`}
      />
      <span
        className={`anim-cheeku-blob-b absolute right-[-25%] top-[5%] size-[90%] rounded-full bg-[#ff7a1a] ${small ? "blur-[7px]" : "blur-[24px]"}`}
      />
      <span
        className={`anim-cheeku-blob-c absolute bottom-[-30%] left-[10%] size-[85%] rounded-full bg-[#c792ff] ${small ? "blur-[8px]" : "blur-[26px]"}`}
      />
      {/* matte shading: light from the top left, soft shadow bottom right */}
      <span className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.55)_0%,rgba(255,255,255,0)_55%)]" />
      <span
        className={`absolute inset-0 rounded-full ${
          small ? "shadow-[inset_-4px_-5px_12px_rgba(90,40,0,0.14)]" : "shadow-[inset_-14px_-18px_40px_rgba(90,40,0,0.12)]"
        }`}
      />
      {/* fine grain, like the ElevenLabs orb */}
      <span className="absolute inset-0 rounded-full opacity-[0.22] mix-blend-overlay" style={{ backgroundImage: GRAIN }} />
    </span>
  );
}
