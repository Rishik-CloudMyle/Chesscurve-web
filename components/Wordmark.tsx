/**
 * The ChessCurve wordmark — cap, pawn, "chess", "curve".
 *
 * One component for every placement (navbar, footer, drawer) so the logo
 * cannot drift again: `public/assets/brand/logo.svg` had been left on the old
 * navy colourway (#00063D with the #EA6C23 → #F7964F gradient) while the
 * footer was updated to Figma's current #0B0B0B and #FF6800 → #FF8633.
 *
 * Carries a small ™ at the top-right — a client request (no TM exists in the
 * Figma file). It is an SVG sized as a percentage of the box, so it scales
 * with every placement instead of needing a per-size font override.
 *
 * Layout percentages come from Figma's 175 × 40 Logo component
 * (I5671:102646;5648:48205 renders the same artwork at 1111.25 × 254). The
 * caller sets the box; the 4.375 aspect ratio holds at any size.
 */
export default function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span
      className={`relative block ${className}`}
      style={{ aspectRatio: "175 / 40" }}
      role="img"
      aria-label="ChessCurve"
    >
      <img decoding="async"
        src="/assets/footerbar/logo/cap.svg"
        alt=""
        className="absolute"
        style={{ left: "3.217%", top: "10%", width: "8.156%", height: "22.293%" }}
      />
      <img decoding="async"
        src="/assets/footerbar/logo/pawn.svg"
        alt=""
        className="absolute"
        style={{ left: "2.286%", top: "23.118%", width: "11.208%", height: "66.881%" }}
      />
      <img decoding="async"
        src="/assets/footerbar/logo/chess-word.svg"
        alt=""
        className="absolute"
        style={{ left: "18.514%", top: "31.591%", width: "38.396%", height: "48.535%" }}
      />
      <img decoding="async"
        src="/assets/footerbar/logo/curve-word.svg"
        alt=""
        className="absolute"
        style={{ left: "59.048%", top: "44.744%", width: "38.202%", height: "35.377%" }}
      />
      {/* ™ sized to stay legible at the navbar's 175px box (~14px wide there)
         and scale proportionally in every larger placement. The old 5%-wide
         22-unit viewBox left the glyph ~4px wide in the navbar — invisible.
         Kept fully INSIDE the box (right 0, top 2%): the old -3.5%/-4%
         overhang was clipped by overflow-hidden ancestors on tablets. */}
      <svg
        viewBox="0 0 12 12"
        aria-hidden
        className="absolute"
        style={{ left: "90.8%", top: "27.3%", width: "6.5%" }}
      >
        <text
          x="0"
          y="10"
          fontSize="12"
          fontWeight="600"
          fill="#0b0b0b"
          fontFamily="var(--font-geist), system-ui, sans-serif"
        >
          ™
        </text>
      </svg>
    </span>
  );
}
