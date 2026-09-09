/**
 * The repeating backdrop patterns from Figma, in one place.
 *
 * These strings were previously re-declared in six files (`CHESS` in
 * VisionMission / OurStory / Leaders, `CARD_CHESS` in Leaders, `GRAIN` in
 * OurStory / WhyExists / WhoWeServe) alongside PageGrid's own copy. There were
 * only ever four distinct values, so the duplicates were pure drift risk: a
 * one-character difference in the light board is visible on every route and
 * inside the sticky navbar, at every scroll position.
 *
 * The chessboard values are complete `url(...)` expressions, ready to drop into
 * `backgroundImage`. GRAIN is a bare data URI, because it is used both as a
 * background and as a `mask-image` (see components/Grain.tsx).
 */

/** 80px squares, #f5f5f5 on a light ground. The site-wide board. */
export const CHESSBOARD_LIGHT =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Crect x='80' width='80' height='80' fill='%23f5f5f5'/%3E%3Crect y='80' width='80' height='80' fill='%23f5f5f5'/%3E%3C/svg%3E\")";

/**
 * The Figma "Light Background" pattern component itself (5058:30956), sampled
 * from its exported fill: #fafafa squares on white, tinted at the top-LEFT and
 * bottom-right of each 160px tile — fainter than CHESSBOARD_LIGHT and with the
 * opposite phase. Used by the sections rebuilt against the 5538+/5671+ nodes
 * (pricing board band, FAQ accordion row).
 */
export const CHESSBOARD_FIGMA_LIGHT =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Crect width='80' height='80' fill='%23fafafa'/%3E%3Crect x='80' y='80' width='80' height='80' fill='%23fafafa'/%3E%3C/svg%3E\")";

/** 80px squares, white at 4% — the same board over a #0b0b0b panel. */
export const CHESSBOARD_DARK =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Crect x='80' width='80' height='80' fill='%23ffffff' fill-opacity='0.04'/%3E%3Crect y='80' width='80' height='80' fill='%23ffffff' fill-opacity='0.04'/%3E%3C/svg%3E\")";

/** 36px squares, #f4f4f4 — the finer board used inside a card. */
export const CHESSBOARD_CARD =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='72' height='72'%3E%3Crect x='36' width='36' height='36' fill='%23f4f4f4'/%3E%3Crect y='36' width='36' height='36' fill='%23f4f4f4'/%3E%3C/svg%3E\")";

/** Fractal-noise tile used to grain the blob shapes. Bare URI — not wrapped. */
export const GRAIN =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='120' height='120' filter='url(%23n)' opacity='0.6'/%3E%3C/svg%3E";
