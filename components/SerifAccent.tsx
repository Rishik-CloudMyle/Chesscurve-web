/**
 * The italic DM Serif phrase that closes almost every heading on the site.
 *
 * This was hand-rolled at 28 call sites, each repeating the same
 * `bg-clip-text` + inline `fontFamily` incantation at a slightly different
 * gradient angle (130 / 131 / 132 / 134 / 135deg across /about alone).
 *
 * The angle here is Figma's actual value: the accent's gradientTransform
 * resolves to 100.5deg with stops #ff8633 at 0% and #ff6800 at 100%, which is
 * also what the (unused) `h2 em` rule in globals.css already encoded.
 *
 * Tracking: DM Serif needs looser tracking than Geist at the same nominal
 * size. Figma sets headings to -3% and the repo encodes the serif correction
 * once, in CSRImpact — -2% against the heading's -3%. Because a child's
 * `letter-spacing` replaces rather than composes with its parent's, that has
 * to be an absolute value; `em` makes the one value correct at 64px, 48px and
 * every responsive step below them.
 */

const TONES = {
  /**
   * #ff8633 → #ff6800 — the default, and what every /about heading uses.
   * Falls back to a solid orange under forced-colors (Windows High Contrast),
   * where a transparent, background-clipped text node renders as nothing.
   */
  gradient:
    "bg-[linear-gradient(100deg,#ff8633_0%,#ff6800_100%)] bg-clip-text text-transparent [@media(forced-colors:active)]:bg-none [@media(forced-colors:active)]:text-orange",
  /** ChessCurve Foundation's green. */
  green: "text-[#1eab71]",
  /** On a dark panel where the accent is not meant to pull focus. */
  white: "text-white",
  ink: "text-[#0b0b0b]",
} as const;

export type SerifTone = keyof typeof TONES;

export default function SerifAccent({
  children,
  tone = "gradient",
  block = true,
  className = "",
}: {
  children: React.ReactNode;
  tone?: SerifTone;
  /**
   * Renders on its own line (the default, and what Figma draws).
   *
   * `background-clip: text` on an inline element that wraps is painted per
   * line-fragment by some engines and against the union box by others, so an
   * accent that wraps mid-phrase renders inconsistently. Keeping it a block
   * makes the existing convention structural rather than accidental.
   */
  block?: boolean;
  className?: string;
}) {
  return (
    <span
      className={`font-serif italic tracking-[-0.02em] ${block ? "block" : "inline"} ${TONES[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
