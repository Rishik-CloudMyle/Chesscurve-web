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

const CHESS =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Crect x='80' width='80' height='80' fill='%23f5f5f5'/%3E%3Crect y='80' width='80' height='80' fill='%23f5f5f5'/%3E%3C/svg%3E\")";

const FILES = ["A", "B", "C", "D", "E", "F", "G", "H"];
const RANKS = [1, 2, 3, 4, 5, 6, 7, 8];

/** height of the label strip above and below the board, per Figma */
const STRIP = 24;

export default function ChessBoardBand({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 ${className}`} aria-hidden>
      {/* board — inset vertically by the two label strips */}
      <div
        className="absolute inset-x-0"
        style={{
          top: STRIP,
          bottom: STRIP,
          backgroundColor: "#ffffff",
          backgroundImage: CHESS,
          // 16 files across, so one 2-square tile is 1/8 of the column. Both
          // axes are proportional — a fixed height left the squares 23.6 × 80
          // (tall rectangles) on a narrow phone column.
          backgroundSize: "calc(100% / 8) calc(100% / 8)",
          backgroundPosition: "left top",
        }}
      />
      <span className="absolute inset-x-0 h-px bg-[#e6e6e6]" style={{ top: STRIP }} />
      <span className="absolute inset-x-0 h-px bg-[#e6e6e6]" style={{ bottom: STRIP }} />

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
