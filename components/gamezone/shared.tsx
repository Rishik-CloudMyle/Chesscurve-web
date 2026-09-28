import PageGrid from "../PageGrid";
import { Container } from "../ui";
import { CHESSBOARD_FIGMA_LIGHT } from "@/lib/patterns";

/* Shared bits for the /gamezone page ("Game Zone" Figma frames). */

export const SHEEN_ORANGE =
  "linear-gradient(180deg,rgba(255,255,255,0.2) 0%,rgba(255,255,255,0) 100%),linear-gradient(90deg,#ff6800,#ff6800)";
export const SHEEN_WHITE =
  "linear-gradient(180deg,rgba(255,255,255,0.2) 0%,rgba(255,255,255,0) 100%),linear-gradient(90deg,#fff,#fff)";

/** Puzzle Zone dark ground: an 80px checker that's visible at the top (a soft
 * glow lifts it), fading to solid #0b0b0b behind the screenshot — matching the
 * Figma dark frame. */
export const DARK_BOARD =
  "radial-gradient(100% 70% at 50% 0%, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0) 55%)," +
  "linear-gradient(180deg, rgba(11,11,11,0) 0%, rgba(11,11,11,0.82) 46%, rgba(11,11,11,0.92) 62%, rgba(11,11,11,0.6) 100%)," +
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Crect x='80' width='80' height='80' fill='%23ffffff' fill-opacity='0.08'/%3E%3Crect y='80' width='80' height='80' fill='%23ffffff' fill-opacity='0.08'/%3E%3C/svg%3E\")";

export const BTN_ORANGE =
  "inline-flex items-center justify-center rounded-[10px] border border-white/[0.12] px-5 py-3 text-center text-[16px] font-semibold leading-6 text-white shadow-[0px_1px_2px_0px_rgba(14,18,27,0.24),0px_0px_0px_1px_#f97316] transition-transform hover:scale-[1.02] active:scale-[0.99] lg:text-[18px] lg:leading-[26px]";
export const BTN_WHITE =
  "inline-flex items-center justify-center rounded-[10px] border border-[#cccdd8] px-5 py-3 text-center text-[16px] font-semibold leading-6 text-[#0b0b0b] shadow-[0px_1px_2px_0px_rgba(14,18,27,0.24)] transition-transform hover:scale-[1.02] active:scale-[0.99] lg:text-[18px] lg:leading-[26px]";

const FILES = ["A", "B", "C", "D", "E", "F", "G", "H"];
const RANKS = ["1", "2", "3", "4", "5", "6", "7", "8"];

/**
 * The coordinate-framed chessboard band from the Game Zone frames — a faint
 * 80px board across the content column, top/bottom hairlines, the same A–H (×2)
 * file labels and 1–8 / 8–1 rank labels the footer draws, with the section's
 * artwork (hero screenshot, kid illustration) laid centred on top.
 */
export function CoordFrame({
  children,
  className = "",
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`relative bg-[#fcfcfc] ${className}`}>
      <PageGrid
        pattern={CHESSBOARD_FIGMA_LIGHT}
        patternPosition="left top"
        compactMobile
        topRule
        bottomRule
        mobileGutter
      />
      <Container className="relative" mobileGutter>
        <div className="relative px-3 py-4 lg:px-8 lg:py-7">
          {/* Coordinate labels are a DESKTOP-only detail — the Figma mobile
             frames drop the A–H / 1–8 gutters entirely (as the footer band
             does), keeping only the faint board and rails. */}
          {/* file labels — top */}
          <div className="pointer-events-none absolute inset-x-8 top-1 hidden grid-cols-[repeat(16,minmax(0,1fr))] text-[15px] font-medium text-[#d3d3d3] lg:grid">
            {[...FILES, ...FILES].map((f, i) => (
              <span key={i} className="text-center">
                {f}
              </span>
            ))}
          </div>
          {/* file labels — bottom */}
          <div className="pointer-events-none absolute inset-x-8 bottom-1 hidden grid-cols-[repeat(16,minmax(0,1fr))] text-[15px] font-medium text-[#d3d3d3] lg:grid">
            {[...[...FILES].reverse(), ...[...FILES].reverse()].map((f, i) => (
              <span key={i} className="text-center">
                {f}
              </span>
            ))}
          </div>
          {/* rank labels — left (1→8) and right (8→1), in the gutter */}
          <div className="pointer-events-none absolute inset-y-7 left-2 hidden grid-rows-8 text-[15px] font-medium text-[#d3d3d3] lg:grid">
            {RANKS.map((r) => (
              <span key={r} className="flex items-center">
                {r}
              </span>
            ))}
          </div>
          <div className="pointer-events-none absolute inset-y-7 right-2 hidden grid-rows-8 text-[15px] font-medium text-[#d3d3d3] lg:grid">
            {[...RANKS].reverse().map((r) => (
              <span key={r} className="flex items-center">
                {r}
              </span>
            ))}
          </div>

          <div className="relative">{children}</div>
        </div>
      </Container>
    </section>
  );
}
