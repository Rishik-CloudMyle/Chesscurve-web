/**
 * The recurring page backdrop from Figma ("BG Pattern" + "Lines"):
 *  - a faint 80px chessboard (#ffffff / #f5f5f5), viewport-anchored so every
 *    section's squares line up into one continuous grid down the page
 *  - #e5e5e5 vertical rails at the edges of the shared 1328-max content column
 *    (so they land on the same x on every section, at every viewport width)
 *  - optional full-bleed #e5e5e5 horizontal rules at the top / bottom
 *
 * Rendered as a non-interactive absolute layer behind a section's content.
 */

const CHESSBOARD =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Crect x='80' width='80' height='80' fill='%23f5f5f5'/%3E%3Crect y='80' width='80' height='80' fill='%23f5f5f5'/%3E%3C/svg%3E\")";

export default function PageGrid({
  className = "",
  chessboard = true,
  rails = true,
  topRule = false,
  bottomRule = false,
  /** px from the top of this layer where the chessboard band begins */
  chessboardTop = 0,
}: {
  className?: string;
  chessboard?: boolean;
  rails?: boolean;
  topRule?: boolean;
  bottomRule?: boolean;
  chessboardTop?: number;
}) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      {topRule && <span className="absolute inset-x-0 top-0 h-px bg-[#e5e5e5]" />}
      {bottomRule && <span className="absolute inset-x-0 bottom-0 h-px bg-[#e5e5e5]" />}

      {/* shared content column — rails sit exactly on its px-6 edges at every width */}
      <div className="absolute inset-y-0 left-1/2 w-full max-w-[1328px] -translate-x-1/2 px-6">
        <div className="relative h-full">
          {chessboard && (
            <div
              className="absolute inset-x-0 bottom-0"
              style={{
                top: chessboardTop,
                backgroundColor: "#ffffff",
                backgroundImage: CHESSBOARD,
                backgroundSize: "160px 160px",
                // viewport-anchored so every section's squares share one phase
                // (falls back to scroll on iOS)
                backgroundAttachment: "fixed",
                backgroundPosition: "center top",
              }}
            />
          )}
          {rails && <span className="absolute inset-y-0 left-0 w-px bg-[#e5e5e5]" />}
          {rails && <span className="absolute inset-y-0 right-0 w-px bg-[#e5e5e5]" />}
        </div>
      </div>
    </div>
  );
}
