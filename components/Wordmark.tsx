import type { CSSProperties } from "react";

/**
 * The ChessCurve wordmark — a logomark, then "chess", "curve" and a small ™.
 *
 * One component for every placement (navbar, drawer, footer, lead modal,
 * comparison table) so the logo cannot drift between them.
 *
 * Two logomarks:
 *   mark="classic"  the original black pawn with the graduation cap, drawn
 *                   straight on the background — the default, used everywhere
 *                   on the site (client request)
 *   mark="icon"     the orange app-icon square (cap and pawn inside) — kept
 *                   for reference; the orange icon is only the favicon /
 *                   search-result icon (app/icon.png, app/favicon.ico)
 *
 * Each mark has its own design box, expressed as percentages so the caller
 * sets only the width (or height) and the aspect ratio holds at any size:
 *   icon     180 × 40 — 34 × 34 square at (0, 3); "chess" starts 6px after it
 *   classic  175 × 40 — Figma's Logo component (I5671:102646), unchanged
 *
 * The ™ is a client request (no TM in the Figma file); it is an SVG sized as
 * a percentage of the box so it scales with every placement.
 *
 * `tone="light"` turns "chess" and the ™ white for dark backgrounds; the icon
 * and the orange "curve" read on both.
 */

type Box = { left: string; top: string; width: string; height?: string };

const LAYOUT: Record<
  "icon" | "classic",
  { aspect: string; marks: { src: string; box: Box }[]; chess: Box; curve: Box; tm: Box }
> = {
  icon: {
    aspect: "180 / 40",
    marks: [
      { src: "/assets/brand/logo-icon.webp", box: { left: "0%", top: "7.5%", width: "18.889%", height: "85%" } },
    ],
    chess: { left: "22.222%", top: "31.591%", width: "37.33%", height: "48.535%" },
    curve: { left: "61.63%", top: "44.744%", width: "37.14%", height: "35.377%" },
    tm: { left: "92.5%", top: "27.3%", width: "6.32%" },
  },
  classic: {
    aspect: "175 / 40",
    marks: [
      { src: "/assets/footerbar/logo/cap.svg", box: { left: "3.217%", top: "10%", width: "8.156%", height: "22.293%" } },
      { src: "/assets/footerbar/logo/pawn.svg", box: { left: "2.286%", top: "23.118%", width: "11.208%", height: "66.881%" } },
    ],
    chess: { left: "18.514%", top: "31.591%", width: "38.396%", height: "48.535%" },
    curve: { left: "59.048%", top: "44.744%", width: "38.202%", height: "35.377%" },
    tm: { left: "90.8%", top: "27.3%", width: "6.5%" },
  },
};

export default function Wordmark({
  className = "",
  tone = "dark",
  mark = "classic",
}: {
  className?: string;
  tone?: "dark" | "light";
  mark?: "icon" | "classic";
}) {
  const light = tone === "light";
  const l = LAYOUT[mark];
  return (
    <span
      className={`relative block ${className}`}
      style={{ aspectRatio: l.aspect }}
      role="img"
      aria-label="ChessCurve"
    >
      {l.marks.map((m) => (
        <img key={m.src} decoding="async" src={m.src} alt="" className="absolute" style={m.box} />
      ))}
      <img
        decoding="async"
        src="/assets/footerbar/logo/chess-word.svg"
        alt=""
        className="absolute"
        style={{ ...l.chess, ...(light ? ({ filter: "brightness(0) invert(1)" } as CSSProperties) : null) }}
      />
      <img decoding="async" src="/assets/footerbar/logo/curve-word.svg" alt="" className="absolute" style={l.curve} />
      {/* kept fully INSIDE the box: an overhang was clipped by
         overflow-hidden ancestors on tablets */}
      <svg viewBox="0 0 12 12" aria-hidden className="absolute" style={l.tm}>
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
