import PageGrid from "../PageGrid";
import { Container } from "../ui";
import { CHESSBOARD_FIGMA_LIGHT } from "@/lib/patterns";

/* Shared bits for the /gamezone page ("Game Zone" Figma frames). */

export const SHEEN_ORANGE =
  "linear-gradient(180deg,rgba(255,255,255,0.2) 0%,rgba(255,255,255,0) 100%),linear-gradient(90deg,#ff6800,#ff6800)";
export const SHEEN_WHITE =
  "linear-gradient(180deg,rgba(255,255,255,0.2) 0%,rgba(255,255,255,0) 100%),linear-gradient(90deg,#fff,#fff)";

/** Puzzle Zone dark ground: a subtle, uniform 80px checker over #0b0b0b, with a
 * soft glow at the top — matching the Figma dark frame (the checker stays faintly
 * visible in the margins at every height, not faded to solid). */
export const DARK_BOARD =
  "radial-gradient(90% 55% at 50% 0%, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0) 58%)," +
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Crect x='80' width='80' height='80' fill='%23ffffff' fill-opacity='0.06'/%3E%3Crect y='80' width='80' height='80' fill='%23ffffff' fill-opacity='0.06'/%3E%3C/svg%3E\")";

export const BTN_ORANGE =
  "inline-flex items-center justify-center rounded-[10px] border border-white/[0.12] px-5 py-[11px] text-center text-[16px] font-semibold leading-6 text-white shadow-[0px_1px_2px_0px_rgba(14,18,27,0.24),0px_0px_0px_1px_#f97316] transition-transform hover:scale-[1.02] active:scale-[0.99]";
export const BTN_WHITE =
  "inline-flex items-center justify-center rounded-[10px] border border-[#d3d3d3] px-5 py-[11px] text-center text-[16px] font-semibold leading-6 text-[#0b0b0b] shadow-[0px_1px_2px_0px_rgba(14,18,27,0.24)] transition-transform hover:scale-[1.02] active:scale-[0.99]";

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
        {/* Coordinate labels are a DESKTOP-only detail — the Figma mobile frames
           drop the A–H / 1–8 gutters entirely (as the footer band does). On
           desktop the artwork is inset so the labels sit in the margins around
           it, never overlapping it. */}
        <div className="px-3 py-5 lg:px-11 lg:py-9">
          <div className="relative">
            {/* file labels — above and below the artwork */}
            <div className="pointer-events-none absolute inset-x-0 -top-7 hidden grid-cols-[repeat(16,minmax(0,1fr))] text-[15px] font-medium text-[#d3d3d3] lg:grid">
              {[...FILES, ...FILES].map((f, i) => (
                <span key={i} className="text-center">
                  {f}
                </span>
              ))}
            </div>
            <div className="pointer-events-none absolute inset-x-0 -bottom-7 hidden grid-cols-[repeat(16,minmax(0,1fr))] text-[15px] font-medium text-[#d3d3d3] lg:grid">
              {[...[...FILES].reverse(), ...[...FILES].reverse()].map((f, i) => (
                <span key={i} className="text-center">
                  {f}
                </span>
              ))}
            </div>
            {/* rank labels — 1→8 left, 8→1 right, in the side gutters */}
            <div className="pointer-events-none absolute -left-7 inset-y-0 hidden grid-rows-8 text-[15px] font-medium text-[#d3d3d3] lg:grid">
              {RANKS.map((r) => (
                <span key={r} className="flex items-center">
                  {r}
                </span>
              ))}
            </div>
            <div className="pointer-events-none absolute -right-7 inset-y-0 hidden grid-rows-8 text-[15px] font-medium text-[#d3d3d3] lg:grid">
              {[...RANKS].reverse().map((r) => (
                <span key={r} className="flex items-center">
                  {r}
                </span>
              ))}
            </div>

            {children}
          </div>
        </div>
      </Container>
    </section>
  );
}
