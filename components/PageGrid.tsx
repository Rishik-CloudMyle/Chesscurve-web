/**
 * The recurring page backdrop from Figma ("BG Pattern" + "Lines"):
 *  - a faint 80px chessboard (#ffffff / #f5f5f5)
 *  - #e6e6e6 vertical rails at the edges of the shared 1328-max content column
 *    (so they land on the same x on every section, at every viewport width)
 *  - optional full-bleed #e6e6e6 horizontal rules at the top / bottom
 *
 * Rendered as a non-interactive absolute layer behind a section's content.
 *
 * The chessboard used to be `background-attachment: fixed` so every
 * section's squares shared one continuous phase down the page. That forces
 * the browser to repaint the layer on every scroll frame instead of letting
 * the compositor just move it — with ~7 of these mounted per page (including
 * inside the sticky Navbar, present on every route), it was the main cause of
 * scroll jank on both desktop and mobile. Anchoring the pattern to each
 * element's own box (plain `scroll` attachment, GPU-compositable) trades a
 * few px of cross-section phase alignment — invisible at this pattern's
 * opacity — for smooth scrolling everywhere.
 */

import { CHESSBOARD_LIGHT } from "@/lib/patterns";

export default function PageGrid({
  className = "",
  chessboard = true,
  rails = true,
  topRule = false,
  bottomRule = false,
  /** px from the top of this layer where the chessboard band begins */
  chessboardTop = 0,
  /** 8px column gutters below lg, matching Figma's mobile frames. See Container. */
  mobileGutter = false,
  /** board fill — defaults to the site-wide board; /program passes the Figma pattern */
  pattern = CHESSBOARD_LIGHT,
  patternPosition = "center top",
  /** 40px squares below lg, 80px from lg — the scale the Figma mobile frames use */
  compactMobile = false,
}: {
  className?: string;
  chessboard?: boolean;
  rails?: boolean;
  topRule?: boolean;
  bottomRule?: boolean;
  chessboardTop?: number;
  mobileGutter?: boolean;
  pattern?: string;
  patternPosition?: string;
  compactMobile?: boolean;
}) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      {topRule && <span className="absolute inset-x-0 top-0 h-px bg-[#e6e6e6]" />}
      {bottomRule && <span className="absolute inset-x-0 bottom-0 h-px bg-[#e6e6e6]" />}

      {/* shared content column — rails sit exactly on its gutter edges */}
      <div
        className={`absolute inset-y-0 left-1/2 w-full max-w-[1328px] -translate-x-1/2 lg:w-[87.8%] ${
          mobileGutter ? "px-2 lg:px-6" : "px-6"
        }`}
      >
        <div className="relative h-full">
          {chessboard && (
            <div
              className={`absolute inset-x-0 bottom-0 ${
                compactMobile ? "[background-size:80px_80px] lg:[background-size:160px_160px]" : "[background-size:160px_160px]"
              }`}
              style={{
                top: chessboardTop,
                backgroundColor: "#ffffff",
                backgroundImage: pattern,
                backgroundPosition: patternPosition,
              }}
            />
          )}
          {rails && <span className="absolute inset-y-0 left-0 w-px bg-[#e6e6e6]" />}
          {rails && <span className="absolute inset-y-0 right-0 w-px bg-[#e6e6e6]" />}
        </div>
      </div>
    </div>
  );
}
