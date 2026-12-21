"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Site-wide motion for every page (on home, the hero and the pinned
 * "common struggle" stack keep their own animations). It scans the page once
 * it has rendered and:
 *
 *  - staggers headings, text, list items, images and cards in as they
 *    scroll into view (fade + rise, a little zoom for images);
 *  - "Cheeku speaks": in a section with a Cheeku / robot image and a list of
 *    points, the points fly OUT of Cheeku to their places, one after another,
 *    while Cheeku gives a little hop;
 *  - adds hover polish: cards lift with a soft shadow, their images zoom
 *    slightly, list points nudge right.
 *
 * Elements that already animate themselves (an inline opacity/transform, e.g.
 * from <Reveal>/GSAP), absolutely-positioned decorations, the header, footer
 * and the Cheeku widget are left alone. All styles live in globals.css (.pm*).
 */

const CHEEKU = /cheeku|bot|robot|mascot/i;
const TEXT = "h1,h2,h3,h4,p,li,blockquote,img,figure,table,form";

const ownMotion = (el: HTMLElement) => /opacity|transform|translate/.test(el.getAttribute("style") ?? "");

function isCard(el: HTMLElement): boolean {
  const c = typeof el.className === "string" ? el.className : "";
  if (!/rounded-\[|rounded-(xl|2xl|3xl|lg)/.test(c)) return false;
  if (!/(^|\s)(border|shadow)/.test(c)) return false;
  const r = el.getBoundingClientRect();
  return r.width > 80 && r.height > 56 && r.height < window.innerHeight * 0.85 && r.width < window.innerWidth * 0.92;
}

function setup(root: Element, home: boolean): () => void {
  /* Reveal = the element's ROW has scrolled into view (vertical check only).
     An IntersectionObserver missed items inside sideways sliders and
     horizontally scrolled rows (they never "intersect"), leaving them
     invisible; a vertical rect check can't. Reads first, then writes. */
  const pending = new Set<HTMLElement>();
  const reveal = (el: HTMLElement) => {
    el.classList.add("pm-in");
    pending.delete(el);
    const d = parseFloat(el.style.getPropertyValue("--pm-d") || "0");
    const fly = el.classList.contains("pm-fly");
    setTimeout(() => el.classList.add("pm-done"), d + (fly ? 1500 : 1000)); // hover then reacts instantly
    const bot = el.dataset.pmBot ? document.getElementById(el.dataset.pmBot) : null;
    if (bot) {
      // Cheeku "throws" this point: a hop + glow right as it leaves the hand
      setTimeout(() => {
        bot.classList.remove("pm-hop", "pm-emit");
        void bot.offsetWidth; // restart the animations
        bot.classList.add("pm-hop", "pm-emit");
        setTimeout(() => bot.classList.remove("pm-emit"), 380);
      }, d);
    }
  };
  /* ---- count-up numbers ("50+", "98%", "2,348", "24") ---- */
  type Counter = { el: HTMLElement; node: Text; pre: string; to: number; dec: number; comma: boolean; post: string; final: string };
  const counters = new Set<Counter>();
  const runCounter = (c: Counter) => {
    const t0 = performance.now();
    const dur = 1300;
    const fmt = (v: number) => {
      const n = c.dec ? v.toFixed(c.dec) : Math.round(v).toString();
      return c.comma ? n.replace(/\B(?=(\d{3})+(?!\d))/g, ",") : n;
    };
    const step = (now: number) => {
      const k = Math.min(1, (now - t0) / dur);
      const e = 1 - Math.pow(1 - k, 3);
      c.node.nodeValue = k < 1 ? `${c.pre}${fmt(c.to * e)}${c.post}` : c.final;
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const parallax: HTMLElement[] = [];

  let raf = 0;
  const check = () => {
    raf = 0;
    const vh = window.innerHeight;
    const due: HTMLElement[] = [];
    pending.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < vh * 0.92 && r.bottom > 0) due.push(el);
      else if (r.bottom <= 0) due.push(el); // already scrolled past (fast jump / anchor link)
    });
    due.forEach(reveal);
    // numbers count up the first time they come into view
    counters.forEach((c) => {
      const r = c.el.getBoundingClientRect();
      if (r.top < vh * 0.9 && r.bottom > 0) {
        counters.delete(c);
        runCounter(c);
      } else if (r.bottom <= 0) {
        counters.delete(c); // jumped past it: just show the real number
        c.node.nodeValue = c.final;
      }
    });
    // big images drift a little against the scroll (parallax)
    for (const img of parallax) {
      const r = img.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) continue;
      const off = Math.max(-28, Math.min(28, ((r.top + r.height / 2 - vh / 2) / vh) * -36));
      img.style.translate = `0 ${off.toFixed(1)}px`;
    }
  };
  const onScroll = () => {
    if (!raf) raf = requestAnimationFrame(check);
  };
  const io = { observe: (el: HTMLElement) => pending.add(el), disconnect: () => pending.clear() };

  /** never touched: chrome, dialogs, home's hero + pinned stack, fixed UI */
  const offLimits = (el: HTMLElement) =>
    !!el.closest("header, footer, [role='dialog'], .pm-skip") ||
    (home && !!el.closest("#top, #struggle")) ||
    getComputedStyle(el).position === "fixed";
  /** no entrance either: the element already animates itself */
  const skip = (el: HTMLElement) => offLimits(el) || ownMotion(el);

  // the desktop page renders at 90% (.page-zoom): rect deltas are zoomed px
  const zoomEl = document.querySelector<HTMLElement>(".page-zoom");
  const zoom = zoomEl && zoomEl.offsetWidth ? zoomEl.getBoundingClientRect().width / zoomEl.offsetWidth || 1 : 1;
  const marked = new Set<HTMLElement>();
  const sections = Array.from(root.querySelectorAll<HTMLElement>("section")).filter((s) => !skip(s));

  sections.forEach((section, si) => {
    // 1. cards: styled boxes + the items of any grid / row of 3+ similar
    //    items (feature grids often have no border or shadow), outermost wins
    const gridKids = Array.from(section.querySelectorAll<HTMLElement>("div, ul, ol")).flatMap((box) => {
      const cs = getComputedStyle(box);
      const kids = Array.from(box.children) as HTMLElement[];
      if (kids.length < 3 || !(cs.display === "grid" || cs.display === "flex")) return [];
      const br = box.getBoundingClientRect();
      if (br.height < 40) return [];
      return kids.filter((k) => {
        const r = k.getBoundingClientRect();
        return r.height > 40 && r.width > 60 && r.width < br.width * 0.7 && r.height < window.innerHeight * 0.85 && (k.textContent ?? "").trim().length > 2;
      });
    });
    const cards = Array.from(new Set([...Array.from(section.querySelectorAll<HTMLElement>("div, article, a, li")).filter(isCard), ...gridKids]))
      .filter((el) => {
        if (offLimits(el)) return false;
        const cs = getComputedStyle(el);
        return cs.position !== "absolute" || cs.translate === "none";
      })
      .filter((el, _i, all) => !all.some((o) => o !== el && o.contains(el)));
    // accordions (FAQs): each question row cascades in and tints on hover
    const accItems = Array.from(section.querySelectorAll<HTMLElement>("button[aria-expanded]"))
      .map((b) => {
        b.classList.add("pm-acc");
        return b.parentElement as HTMLElement;
      })
      .filter((el) => el && !skip(el) && !cards.some((c) => c.contains(el)));
    // 2. text / media not inside a card
    const text = Array.from(section.querySelectorAll<HTMLElement>(TEXT)).filter(
      (el) =>
        !skip(el) &&
        !cards.some((c) => c.contains(el)) &&
        getComputedStyle(el).position !== "absolute" &&
        el.getBoundingClientRect().height > 4,
    );
    const targets = [...cards, ...accItems, ...text.filter((t) => !accItems.some((a) => a.contains(t)))].filter(
      (el) => !Array.from(marked).some((m) => m.contains(el)),
    );
    // document order, so the stagger reads top-to-bottom, left-to-right
    targets.sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));

    // Cheeku speaking: a robot image + several points in the same section
    const bot = Array.from(section.querySelectorAll<HTMLImageElement>("img")).find(
      (img) =>
        CHEEKU.test(img.getAttribute("src") ?? "") &&
        !/shadow/i.test(img.getAttribute("src") ?? "") &&
        img.getBoundingClientRect().width > 90 &&
        !skip(img) &&
        !cards.some((c) => c.contains(img)),
    );
    // points = list items, small cards, and short icon+text rows — the ones
    // nearest Cheeku (a long page section can hold several groups)
    const bc = bot?.getBoundingClientRect();
    const near = (el: HTMLElement) => {
      if (!bc) return Infinity;
      const r = el.getBoundingClientRect();
      return Math.hypot(r.left + r.width / 2 - (bc.left + bc.width / 2), r.top + r.height / 2 - (bc.top + bc.height / 2));
    };
    const isPoint = (el: HTMLElement) => {
      const h = el.getBoundingClientRect().height;
      if (el.tagName === "LI") return true;
      if (cards.includes(el)) return h < 260;
      return el.tagName === "P" && h < 90 && !!el.parentElement?.querySelector("img, svg");
    };
    const points = bc
      ? targets
          .filter((el) => isPoint(el) && near(el) < Math.max(700, bc.height * 3))
          .sort((a, b) => near(a) - near(b))
          .slice(0, 10)
          .sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1))
      : [];
    const botId = bot ? (bot.id ||= `pm-bot-${si}`) : "";
    if (bot) bot.classList.add("pm-bot");
    const flying = points.length >= 2 ? new Set(points) : new Set<HTMLElement>();

    let order = 0;
    let flyIdx = 0;
    let lastTop = -1;
    for (const el of targets) {
      marked.add(el);
      const top = Math.round(el.getBoundingClientRect().top);
      if (Math.abs(top - lastTop) > 260) order = 0; // a new visual group restarts the stagger
      lastTop = top;
      if (cards.includes(el)) el.classList.add("pm-card");
      if (ownMotion(el) && !flying.has(el)) {
        // it fades itself in already (<Reveal stagger>/GSAP): hover polish only
        el.classList.add("pm-done");
        continue;
      }
      el.classList.add("pm");
      if (el.tagName === "IMG") el.classList.add("pm-img");
      if (el.tagName === "LI") el.classList.add("pm-li");
      if (flying.has(el) && bot) {
        // start at Cheeku's position (relative to the point's own spot)
        const b = bot.getBoundingClientRect();
        const r = el.getBoundingClientRect();
        el.classList.add("pm-fly");
        // Cheeku's hand ≈ just right of centre, a little below the middle
        el.style.setProperty("--pm-x", `${Math.round((b.left + b.width * 0.62 - (r.left + r.width / 2)) / zoom)}px`);
        el.style.setProperty("--pm-y", `${Math.round((b.top + b.height * 0.55 - (r.top + r.height / 2)) / zoom)}px`);
        el.style.setProperty("--pm-f", `${(flyIdx % 3) * 0.6}s`); // idle-float phase
        el.dataset.pmBot = botId;
        el.style.setProperty("--pm-d", `${200 + flyIdx * 180}`);
        flyIdx++;
      } else {
        el.style.setProperty("--pm-d", `${Math.min(order, 8) * 70}`);
      }
      order++;
      io.observe(el);
    }
    // buttons lift with a glow; small icon tiles wiggle
    for (const b of Array.from(section.querySelectorAll<HTMLElement>("a, button"))) {
      if (offLimits(b) || b.hasAttribute("aria-expanded")) continue;
      const c = typeof b.className === "string" ? b.className : "";
      const h = b.getBoundingClientRect().height;
      if (/rounded/.test(c) && /(^|\s)(bg-|border)/.test(c) && h >= 28 && h <= 72) b.classList.add("pm-btn");
    }
    for (const ic of Array.from(section.querySelectorAll<HTMLElement>("span, div"))) {
      const r = ic.getBoundingClientRect();
      const c = typeof ic.className === "string" ? ic.className : "";
      if (r.width >= 24 && r.width <= 88 && Math.abs(r.width - r.height) < 12 && /rounded/.test(c) && ic.querySelector("img, svg") && (ic.textContent ?? "").trim().length < 3 && !offLimits(ic))
        ic.classList.add("pm-icon");
    }
    // count-up candidates: short numeric leaf text, displayed large
    for (const el of Array.from(section.querySelectorAll<HTMLElement>("span, p, div, h2, h3, h4, strong, b, dd"))) {
      const node = el.firstChild;
      if (el.children.length || el.childNodes.length !== 1 || !(node instanceof Text) || offLimits(el) || el.closest("svg, button, a, select, label, [aria-live]")) continue;
      const txt = (el.textContent ?? "").trim();
      const m = txt.match(/^([^\d\s]{0,2})(\d{1,3}(?:,\d{3})+|\d{1,6})(\.\d{1,2})?([%+x×]?\+?|[A-Za-z]{0,6})$/);
      if (!m || parseFloat(getComputedStyle(el).fontSize) < 18) continue;
      const to = parseFloat((m[2] + (m[3] ?? "")).replace(/,/g, ""));
      if (!to || to > 999999 || (to >= 1900 && to <= 2100 && !m[2].includes(","))) continue; // skip years
      counters.add({ el, node, pre: m[1], to, dec: m[3] ? m[3].length - 1 : 0, comma: m[2].includes(","), post: m[4], final: txt });
      node.nodeValue = `${m[1]}0${m[4]}`;
    }
    // headings wipe up into view
    for (const h of targets) if ((h.tagName === "H1" || h.tagName === "H2") && h.classList.contains("pm")) h.classList.add("pm-head");
    // decorative pieces float; big content images drift with the scroll
    for (const img of Array.from(section.querySelectorAll<HTMLImageElement>("img"))) {
      if (offLimits(img) || img.classList.contains("pm-bot")) continue;
      const cs = getComputedStyle(img);
      const r = img.getBoundingClientRect();
      const decor = cs.position === "absolute" && (img.getAttribute("aria-hidden") === "true" || img.alt === "") && r.height > 40;
      if (decor && cs.animationName === "none" && cs.translate === "none") {
        img.classList.add("pm-floaty");
        img.style.setProperty("--pm-fd", `${(Math.random() * 2).toFixed(2)}s`);
      } else if (!decor && cs.position !== "absolute" && r.height > 180 && r.width > 180 && cs.translate === "none" && !cards.some((c) => c.contains(img))) {
        parallax.push(img);
      }
    }
    // primary buttons get a shine sweep on hover
    for (const b of Array.from(section.querySelectorAll<HTMLElement>(".pm-btn"))) {
      const cs = getComputedStyle(b);
      if (cs.position === "static") b.classList.add("pm-shine-rel");
      if (cs.overflow === "visible") b.classList.add("pm-shine-clip");
      b.classList.add("pm-shine");
    }
    // card images zoom on hover only if they aren't already transformed
    for (const c of cards)
      for (const img of Array.from(c.querySelectorAll<HTMLImageElement>("img")))
        if (getComputedStyle(img).transform === "none" && getComputedStyle(img).position !== "absolute") img.classList.add("pm-zoom");
  });

  let tilted: HTMLElement | null = null;
  const untilt = () => {
    if (!tilted) return;
    tilted.classList.remove("pm-tilt");
    tilted.style.removeProperty("--rx");
    tilted.style.removeProperty("--ry");
    tilted = null;
  };
  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const card = (e.target as Element | null)?.closest?.<HTMLElement>(".pm-card.pm-done");
    if (card !== tilted) untilt();
    if (!card || ownMotion(card)) return;
    const r = card.getBoundingClientRect();
    if (r.width > 640 || r.height > 520) return; // big panels stay flat
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    card.style.setProperty("--rx", `${(-y * 7).toFixed(2)}deg`);
    card.style.setProperty("--ry", `${(x * 9).toFixed(2)}deg`);
    card.classList.add("pm-tilt");
    tilted = card;
  };
  document.addEventListener("pointermove", onMove, { passive: true });
  document.addEventListener("pointerleave", untilt);

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  const tick = setInterval(onScroll, 400); // layout shifts, sliders, late images
  onScroll();

  return () => {
    io.disconnect();
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", onScroll);
    clearInterval(tick);
    if (raf) cancelAnimationFrame(raf);
    document.removeEventListener("pointermove", onMove);
    document.removeEventListener("pointerleave", untilt);
    untilt();
    counters.forEach((c) => (c.node.nodeValue = c.final));
    for (const img of parallax) img.style.removeProperty("translate");
    for (const el of Array.from(root.querySelectorAll<HTMLElement>(".pm"))) {
      el.classList.remove("pm", "pm-in", "pm-done", "pm-img", "pm-card", "pm-li", "pm-fly", "pm-head");
    }
    for (const el of Array.from(root.querySelectorAll<HTMLElement>(".pm-card, .pm-btn, .pm-icon, .pm-acc"))) {
      el.classList.remove("pm-card", "pm-done", "pm-btn", "pm-icon", "pm-acc");
    }
  };
}

export default function PageMotion() {
  const pathname = usePathname();
  useEffect(() => {
    if (new URLSearchParams(window.location.search).has("noreveal")) return;
    let cleanup = () => {};
    // wait a beat for the page (and its fonts / images' boxes) to lay out
    const t = setTimeout(() => {
      const root = document.querySelector("main") ?? document.querySelector(".page-zoom");
      if (root) cleanup = setup(root, pathname === "/");
    }, 350);
    return () => {
      clearTimeout(t);
      cleanup();
    };
  }, [pathname]);
  return null;
}
