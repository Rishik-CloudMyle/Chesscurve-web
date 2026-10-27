/**
 * Freeze the page behind a pop-up. `overflow: hidden` on <body> alone is not
 * enough here: Lenis (lib/SmoothScroll.tsx) drives the window scroll from wheel
 * and touch events itself, and a wheel over a pop-up's backdrop chains to the
 * page — so the page kept scrolling behind the "Why Pre-Register?" pop-up.
 * This pauses Lenis and hides overflow on both <html> and <body>.
 *
 * Counted, so a pop-up opened on top of another one (e.g. the sign-up form
 * from "Why Pre-Register?") doesn't unfreeze the page when it closes first.
 * Returns the unlock function — call it from the effect's cleanup.
 */
let locks = 0;
let saved: [string, string] = ["", ""];

export function lockPageScroll(): () => void {
  if (locks++ === 0) {
    const root = document.documentElement;
    saved = [root.style.overflow, document.body.style.overflow];
    root.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    window.__lenis?.stop?.();
  }
  let released = false;
  return () => {
    if (released) return;
    released = true;
    if (--locks === 0) {
      document.documentElement.style.overflow = saved[0];
      document.body.style.overflow = saved[1];
      window.__lenis?.start?.();
    }
  };
}
