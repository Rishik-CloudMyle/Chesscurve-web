import localFont from "next/font/local";

/* Shantell Sans Regular (400) — the Why ChessCurve frames set some handwritten
   lines in Regular, a weight the site-wide font (500/600) doesn't ship. Loaded
   here, only for this page, so every other page's handwriting stays as is. */
export const shantellRegular = localFont({
  variable: "--font-shantell-regular",
  display: "swap",
  src: [{ path: "../../app/fonts/ShantellSans-400.woff2", weight: "400", style: "normal" }],
});

/** Tailwind class for the Regular handwriting face. */
export const HAND_REGULAR = "font-[family-name:var(--font-shantell-regular)] font-normal";
