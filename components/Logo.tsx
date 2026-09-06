import Wordmark from "./Wordmark";

/**
 * ChessCurve wordmark for the navbar and drawer.
 *
 * Delegates to the shared <Wordmark> so it is byte-for-byte the same artwork
 * the footer renders. It previously pointed at /assets/brand/logo.svg, which
 * was never updated when the brand moved to #0B0B0B / #FF6800 — so the header
 * logo was navy while the footer logo was black.
 */
export default function Logo({ className = "" }: { className?: string }) {
  return <Wordmark className={className} />;
}
