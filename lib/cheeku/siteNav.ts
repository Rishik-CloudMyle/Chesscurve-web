import { SITE_TARGETS, type SiteTarget } from "./siteMap";

/**
 * Carries out Cheeku's `show_on_site` tool in the browser: go to the page (a
 * client-side navigation, so the chat and any voice call carry on), wait for
 * the section, open the asked-about FAQ answer, scroll it into view with the
 * site's smooth scroller and make it glow for a few seconds.
 *
 * Returns a small result that is handed back to Cheeku, so it can say what
 * it opened — or explain instead when a section can't be shown.
 */

declare global {
  interface Window {
    /** the site's Lenis smooth-scroll instance (lib/SmoothScroll.tsx) */
    __lenis?: {
      scrollTo: (target: HTMLElement | number, opts?: { offset?: number; duration?: number }) => void;
      stop?: () => void;
      start?: () => void;
    };
  }
}

export type ShowResult = { ok: boolean; showing?: string; reason?: string };

/** letters and digits only — headings break lines and nest spans */
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

const visible = (el: Element) => el.getClientRects().length > 0;

function findTarget(t: SiteTarget): HTMLElement | null {
  if (t.id) {
    const el = document.getElementById(t.id);
    return el && visible(el) ? el : null;
  }
  const phrase = norm(t.heading ?? "");
  if (!phrase) return null;
  const heading = [...document.querySelectorAll<HTMLElement>("main h1, main h2")].find(
    (h) => visible(h) && norm(h.textContent ?? "").includes(phrase),
  );
  return heading ? ((heading.closest("section") as HTMLElement | null) ?? heading) : null;
}

/** the section's own title, which is what gets highlighted for a section */
const titleOf = (section: HTMLElement): HTMLElement =>
  (section.matches("h1, h2") ? section : section.querySelector<HTMLElement>("h1, h2")) ?? section;

/** the FAQ question whose wording best overlaps the asked-about one */
function findFaq(section: HTMLElement, question: string): HTMLButtonElement | null {
  const buttons = [...section.querySelectorAll<HTMLButtonElement>("button[aria-expanded]")];
  const words = question.toLowerCase().split(/\W+/).filter((w) => w.length > 2);
  let best: HTMLButtonElement | null = null;
  let bestScore = 0;
  for (const b of buttons) {
    const text = (b.textContent ?? "").toLowerCase();
    const score = words.filter((w) => text.includes(w)).length;
    if (score > bestScore) {
      best = b;
      bestScore = score;
    }
  }
  return best;
}

async function waitFor<T>(get: () => T | null, ms: number): Promise<T | null> {
  const until = Date.now() + ms;
  while (Date.now() < until) {
    const v = get();
    if (v) return v;
    await new Promise((r) => setTimeout(r, 150));
  }
  return null;
}

function spotlight(el: HTMLElement) {
  el.classList.remove("cheeku-spotlight");
  void el.offsetWidth; // restart the animation if it's the same element again
  el.classList.add("cheeku-spotlight");
  setTimeout(() => el.classList.remove("cheeku-spotlight"), 4200);
}

export async function showOnSite(target: string, faqQuestion: string | undefined, go: (path: string) => void): Promise<ShowResult> {
  const t = SITE_TARGETS[target];
  if (!t) return { ok: false, reason: "unknown section" };
  if (t.desktopOnly && window.innerWidth < 1024) {
    return { ok: false, reason: `${t.label} is only shown on the desktop site — describe it instead.` };
  }

  if (window.location.pathname !== t.page) {
    go(t.page);
    // wait for the new page (FAQs etc. exist on several pages)
    const arrived = await waitFor(() => (window.location.pathname === t.page ? true : null), 8000);
    if (!arrived) return { ok: false, reason: "the page didn't open" };
  }

  const section = await waitFor(() => findTarget(t), 8000);
  if (!section) return { ok: false, reason: `couldn't find ${t.label} on the page` };

  let focus: HTMLElement = titleOf(section);
  let showing = t.label;
  if (t.faq && faqQuestion) {
    const button = findFaq(section, faqQuestion);
    if (button) {
      if (button.getAttribute("aria-expanded") !== "true") button.click();
      // let this answer open AND the previously open one close (only one is
      // open at a time) — that reflow moves everything below it
      await new Promise((r) => setTimeout(r, 650));
      focus = (button.parentElement as HTMLElement | null) ?? button;
      showing = `${t.label}: "${(button.textContent ?? "").trim()}"`;
    }
  }

  // scroll + glow carry on in the background, so Cheeku starts explaining
  // while the page is still moving instead of waiting for it
  void scrollToEl(focus).then(() => spotlight(focus));
  return { ok: true, showing };
}

/** where the target should end up: just below the sticky navbar */
const TOP_GAP = 146; // pinned header (incl. the offer bar) + a little air

/** Scroll so `el` sits TOP_GAP px from the top of the screen, then re-measure
 *  and correct once: images loading and sections animating in after a page
 *  change can shift things while the first scroll is under way. */
async function scrollToEl(el: HTMLElement) {
  const go = (duration: number) => {
    const y = Math.max(0, window.scrollY + el.getBoundingClientRect().top - TOP_GAP);
    if (window.__lenis) window.__lenis.scrollTo(y, { duration });
    else window.scrollTo({ top: y, behavior: "smooth" });
  };
  go(1.1);
  await new Promise((r) => setTimeout(r, 1300));
  if (Math.abs(el.getBoundingClientRect().top - TOP_GAP) > 24) {
    go(0.5);
    await new Promise((r) => setTimeout(r, 600));
  }
}
