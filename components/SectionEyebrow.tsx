import type { ReactNode } from "react";

/**
 * Figma "Pre-Register v2" section eyebrow — the `Button` component
 * (nodes 5327:10389 / 5317:5093). A solid brand-colour pill with a top white
 * sheen, a white 15px Geist-Medium label, NO icon, and the soft 5-stop float
 * shadow. Replaces the old white `bg-white` + graduation-cap pill.
 *
 * tone "pink"   → #ec1380 fill, #ce0866 border  (Struggle / pain-point sections)
 * tone "purple" → #9c33ff fill, #7e22ce border  (everything else)
 * tone "orange" → #ff6800 fill, #d95800 border  (footer "Our Promise", "WE BELIEVE")
 * tone "blue"   → #1425e1 fill, #101cb4 border  (About "Meet Leaders")
 *
 * Purple/blue borders are the darker same-hue companions (user call,
 * 2026-09-11 — matching pink's dark-rim pattern) rather than the component's
 * white stroke.
 */

type Tone = "pink" | "purple" | "orange" | "blue";

const TONE: Record<Tone, { fill: string; border: string }> = {
  pink: { fill: "#ec1380", border: "#ce0866" },
  purple: { fill: "#9c33ff", border: "#7e22ce" },
  orange: { fill: "#ff6800", border: "#d95800" },
  blue: { fill: "#1425e1", border: "#101cb4" },
};

/* Figma exports a 5-layer stack whose first layer is fully transparent
   (rgba(0,0,0,0)) — a blur pass that paints nothing. Dropped, along with the
   0.01-alpha layer, since this component renders at 21 sites. Also a box-shadow
   rather than a drop-shadow filter: same look on a rounded pill, without making
   every eyebrow its own filter/stacking context. */
const SHADOW =
  "shadow-[0px_18px_11px_rgba(0,0,0,0.03),0px_8px_8px_rgba(0,0,0,0.04),0px_2px_4px_rgba(0,0,0,0.05)]";

export default function SectionEyebrow({
  children,
  tone = "purple",
  className = "",
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  const t = TONE[tone];
  return (
    <span
      className={`eyebrow-shine relative inline-flex items-center justify-center overflow-hidden rounded-[999px] border px-3 py-1.5 text-center text-[15px] font-medium leading-5 text-white ${SHADOW} ${className}`}
      style={{
        borderColor: t.border,
        backgroundImage: `linear-gradient(180deg, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0) 100%), linear-gradient(90deg, ${t.fill}, ${t.fill})`,
      }}
    >
      {children}
    </span>
  );
}
