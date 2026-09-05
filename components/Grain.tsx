import { GRAIN } from "@/lib/patterns";

/**
 * Overlays the grain tile on a blob, clipped to that blob's silhouette.
 *
 * `mask` is the path to the shape's white-fill mask SVG — the `-mask.svg`
 * half of the pair convention already in public/assets (e.g.
 * `serve-parents.svg` + `serve-parents-mask.svg`). Figma only exports the
 * coloured shape, so the mask is derived from it by swapping the fill.
 *
 * Promoted verbatim from the copy that lived in WhoWeServe; Programs.tsx and
 * Hero.tsx still carry their own near-identical variants and can adopt this
 * later.
 */
export default function Grain({ mask, className = "" }: { mask: string; className?: string }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 mix-blend-overlay opacity-60 ${className}`}
      style={{
        backgroundImage: `url("${GRAIN}")`,
        backgroundSize: "120px 120px",
        WebkitMaskImage: `url("${mask}")`,
        maskImage: `url("${mask}")`,
        WebkitMaskSize: "100% 100%",
        maskSize: "100% 100%",
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
      }}
    />
  );
}
