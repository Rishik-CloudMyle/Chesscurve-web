/**
 * Figma's "BG Pattern" block (e.g. node 5538:9711) — an 80px chessboard with the
 * A–H file letters in 24px strips above and below it, and the 1–8 rank numbers in
 * the margins to either side. Both label sets sit OUTSIDE the board, matching
 * Figma (letters y=2 and y=boardBottom+2; numbers x=-18 / x=+18 past the board's
 * edges) and the convention Hero's BoardBackdrop already uses.
 *
 * Fills its parent, so give the parent `relative` and a width equal to the
 * 1280px content column — the rank numbers then overhang into the column's own
 * 24px gutter, exactly as Figma has them.
 */

import { CHESSBOARD_FIGMA_LIGHT as CHESS } from "@/lib/patterns";

const FILES = ["A", "B", "C", "D", "E", "F", "G", "H"];
const RANKS = [1, 2, 3, 4, 5, 6, 7, 8];

/** height of the label strip above and below the board, per Figma */
const STRIP = 24;

export default function ChessBoardBand({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 ${className}`} aria-hidden>
      {/* board — inset vertically by the two label strips */}
      <div
        className="absolute inset-x-0 [--tile:160px] lg:[--tile:12.5%]"
        style={{
          top: STRIP,
          bottom: STRIP,
          backgroundColor: "#ffffff",
          backgroundImage: CHESS,
          // Mobile: Figma's pattern component keeps its FIXED 160px tile (80px
          // squares) at every width — instance 5538:12796 confirms it on the
          // 366px mobile pricing band. Desktop (lg, where the A–H labels
          // render on a fractional 16-column grid) sizes the tile at 1/8 of
          // the column so the squares stay under the labels; at the 1280
          // design width that is the same 160px. `auto` height keeps cells
          // square either way; extra rows clip exactly as they do in Figma.
          backgroundSize: "var(--tile) auto",
          backgroundPosition: "left top",
        }}
      />
      <span className="absolute inset-x-0 h-px bg-[#e6e6e6]" style={{ top: STRIP }} />
      <span className="absolute inset-x-0 h-px bg-[#e6e6e6]" style={{ bottom: STRIP }} />

      {/* left/right margin rails. The section's PageGrid draws these too, but
         the opaque white board plane above paints over them — Figma stacks its
         "Lines" layer ABOVE the pattern, so the band re-draws the rails on top
         to keep the board's side borders visible. */}
      <span className="absolute inset-y-0 left-0 w-px bg-[#e6e6e6]" />
      <span className="absolute inset-y-0 right-0 w-px bg-[#e6e6e6]" />

      {/* Coordinates are desktop-only: Figma's mobile frame shows the board
         with no labels, and the ranks' fixed 80px pitch can't track the
         proportional squares once the column narrows. */}
      <div className="hidden text-[15px] font-medium leading-5 text-[#d3d3d3] lg:block">
        {/* file letters — A–H twice, centred on each 80px column */}
        <div className="absolute inset-x-0 grid grid-cols-[repeat(16,minmax(0,1fr))]" style={{ top: 2 }}>
          {[...FILES, ...FILES].map((f, i) => (
            <span key={i} className="text-center">
              {f}
            </span>
          ))}
        </div>
        <div className="absolute inset-x-0 grid grid-cols-[repeat(16,minmax(0,1fr))]" style={{ bottom: 2 }}>
          {[...FILES]
            .reverse()
            .concat([...FILES].reverse())
            .map((f, i) => (
              <span key={i} className="text-center">
                {f}
              </span>
            ))}
        </div>

        {/* rank numbers — outside the board on both sides, each centred on its
           80px rank (the first centre sits 40px below the board's top edge) */}
        {(["left", "right"] as const).map((side) => (
          <div key={side}>
            {(side === "left" ? RANKS : [...RANKS].reverse()).map((n, i) => (
              <span
                key={n}
                className="absolute w-4 text-center"
                style={{ [side]: -18, top: STRIP + 30 + i * 80 }}
              >
                {n}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
