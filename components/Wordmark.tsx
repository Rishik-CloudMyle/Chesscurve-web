/**
 * The ChessCurve wordmark — the orange app-icon logomark, then "chess",
 * "curve" and a small ™.
 *
 * One component for every placement (navbar, drawer, footer, lead modal,
 * comparison table) so the logo cannot drift between them.
 *
 * Geometry is laid out on a 180 × 40 design box and expressed as percentages,
 * so the caller sets only the width (or height) and the 4.5 aspect ratio
 * holds at any size:
 *   icon   34 × 34 at (0, 3) — the rounded orange square, cap and pawn inside
 *   chess  starts 6px after the icon; "curve" and ™ keep their original
 *          spacing from Figma's 175 × 40 Logo component (I5671:102646)
 *
 * The ™ is a client request (no TM in the Figma file); it is an SVG sized as
 * a percentage of the box so it scales with every placement.
 *
 * `tone="light"` turns "chess" and the ™ white for dark backgrounds; the icon
 * and the orange "curve" read on both.
 */
export default function Wordmark({
  className = "",
  tone = "dark",
}: {
  className?: string;
  tone?: "dark" | "light";
}) {
  const light = tone === "light";
  return (
    <span
      className={`relative block ${className}`}
      style={{ aspectRatio: "180 / 40" }}
      role="img"
      aria-label="ChessCurve"
    >
      <img
        decoding="async"
        src="/assets/brand/logo-icon.webp"
        alt=""
        className="absolute"
        style={{ left: "0%", top: "7.5%", width: "18.889%", height: "85%" }}
      />
      <img
        decoding="async"
        src="/assets/footerbar/logo/chess-word.svg"
        alt=""
        className="absolute"
        style={{
          left: "22.222%",
          top: "31.591%",
          width: "37.33%",
          height: "48.535%",
          ...(light ? { filter: "brightness(0) invert(1)" } : null),
        }}
      />
      <img
        decoding="async"
        src="/assets/footerbar/logo/curve-word.svg"
        alt=""
        className="absolute"
        style={{ left: "61.63%", top: "44.744%", width: "37.14%", height: "35.377%" }}
      />
      {/* kept fully INSIDE the box: an overhang was clipped by
         overflow-hidden ancestors on tablets */}
      <svg
        viewBox="0 0 12 12"
        aria-hidden
        className="absolute"
        style={{ left: "92.5%", top: "27.3%", width: "6.32%" }}
      >
        <text
          x="0"
          y="10"
          fontSize="12"
          fontWeight="600"
          fill={light ? "#ffffff" : "#0b0b0b"}
          fontFamily="var(--font-geist), system-ui, sans-serif"
        >
          ™
        </text>
      </svg>
    </span>
  );
}
