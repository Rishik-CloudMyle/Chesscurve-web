"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import PageGrid from "../PageGrid";
import SectionEyebrow from "../SectionEyebrow";
import { Container } from "../ui";

/* Desktop (lg+) "The common struggle" — the panel stays pinned while the
   Parents → Students → Coaches cards rise up one at a time and settle on
   top of each other. Only the cards move; the headline colours each
   audience's clause in as its card lands.

   The section is a tall track with a sticky panel inside. Scroll progress
   through the track drives every transform directly, so scrolling back
   plays the same motion in reverse and returns each card to where it came
   from. Progress is a ratio of two rects (panel vs track), so it stays
   correct under the desktop `.page-zoom` scale. */

type Card = {
  key: string;
  label: string;
  quote: string;
  img: string;
  bg: string;
  labelColor: string;
  /** headline highlight colour */
  accent: string;
  /** mirror the illustration (the design faces the parent & student left) */
  flip?: boolean;
  /** pose once another card lands on top: px offset + tilt */
  behind: { x: number; y: number; rot: number };
};

const CARDS: Card[] = [
  {
    key: "parents",
    label: "Parents",
    quote: "\u201CIs my child truly progressing, or just attending classes?\u201D",
    img: "/assets/pain-points/illustration-parents.svg",
    bg: "#fff4cc",
    labelColor: "#f5a20a",
    accent: "#f5a20a",
    flip: true,
    behind: { x: 12, y: -12, rot: -0.8 },
  },
  {
    key: "students",
    label: "Students",
    quote: "\u201CAm I learning in the right way??\u201D",
    img: "/assets/pain-points/illustration-students.svg",
    bg: "#dccbfa",
    labelColor: "#9c33ff",
    accent: "#a03ef5",
    flip: true,
    behind: { x: -12, y: -10, rot: -4.6 },
  },
  {
    key: "coaches",
    label: "Coaches",
    quote: "\u201CHow do I track every student\u2019s progress??\u201D",
    img: "/assets/pain-points/illustration-coaches.svg",
    bg: "#d3f0e3",
    labelColor: "#3aad7a",
    accent: "#36b878",
    behind: { x: 0, y: -10, rot: -1 },
  },
];

/** resting tilt of the card on top (matches the design) */
const TILT = -2.4;
/** scroll length after the panel pins, in panel heights */
const TRACK_EXTRA = 2.2;
/** card 2 rises across SEG[0], card 3 across SEG[1] (fractions of the track) */
const SEG: [number, number][] = [
  [0.1, 0.45],
  [0.55, 0.9],
];

const GREY = "#7a7a7a";
const INK = "#0b0b0b";
const HAND = { fontFamily: "var(--font-shantell), 'Comic Sans MS', cursive" } as const;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const useIsoLayout = typeof window === "undefined" ? useEffect : useLayoutEffect;

function Headline({ active }: { active: number }) {
  const ink = (i: number) => ({ color: i <= active ? INK : GREY, transition: "color 450ms ease" });
  const hi = (i: number) => ({ color: i <= active ? CARDS[i].accent : GREY, transition: "color 450ms ease" });
  return (
    <h2 className="max-w-[660px] text-[40px] font-medium leading-[44px] tracking-[-1.2px]">
      <span style={ink(0)}>In every chess journey, parents want </span>
      <span style={hi(0)}>proof,</span> <span style={ink(1)}>students want </span>
      <span style={hi(1)}>progress,</span> <span style={ink(2)}>and coaches want </span>
      <span style={hi(2)}>better results.</span>
    </h2>
  );
}

function CardFace({ card }: { card: Card }) {
  return (
    // Everything inside is sized in cqw (% of the card's width), so the card
    // is the same picture at every card size — text never outgrows it.
    <div
      className="relative h-full w-full overflow-hidden rounded-[22px] border-[3px] border-white shadow-[0px_18px_36px_-10px_rgba(0,0,0,0.16),0px_3px_8px_rgba(0,0,0,0.06)]"
      style={{ backgroundColor: card.bg, containerType: "inline-size" }}
    >
      <div
        className="relative z-10 flex h-full w-[58%] flex-col justify-center"
        style={{ paddingLeft: "6cqw", paddingRight: "1cqw", gap: "2.6cqw" }}
      >
        <span
          className="font-semibold uppercase leading-none"
          style={{ color: card.labelColor, fontSize: "2.8cqw", letterSpacing: "0.08cqw" }}
        >
          {card.label}
        </span>
        <p
          className="font-medium leading-[1.22] text-[#1c2541]"
          style={{ ...HAND, fontSize: "4.9cqw", letterSpacing: "-0.04cqw" }}
        >
          {card.quote}
        </p>
      </div>
      <img
        decoding="async"
        src={card.img}
        alt=""
        aria-hidden
        className="absolute bottom-2 right-3 h-[84%] w-[42%] object-contain object-bottom"
        style={card.flip ? { transform: "scaleX(-1)" } : undefined}
      />
    </div>
  );
}

export default function PainPointsStack() {
  const trackRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const textRef = useRef<HTMLDivElement>(null);
  const [dims, setDims] = useState<{ top: number; h: number; cardW: number } | null>(null);

  /* Panel = the viewport below the sticky header, in the panel's own CSS px
     (viewport ÷ zoom). Skipped while hidden (below lg the classic card shows). */
  useIsoLayout(() => {
    const measure = () => {
      const panel = panelRef.current;
      if (!panel || panel.offsetParent === null) return;
      const header = document.querySelector("header");
      const zoom = panel.offsetWidth ? panel.getBoundingClientRect().width / panel.offsetWidth : 1;
      const top = header ? header.offsetHeight : 0;
      const h = Math.max(520, Math.round(window.innerHeight / (zoom || 1) - top));
      // room for the card = panel − frame padding (2×16 + 2×40) − text block
      // − gap (20) − the 12px the card behind peeks above it (= the 32px margin)
      const textH = textRef.current?.offsetHeight ?? 260;
      const room = h - 112 - textH - 32;
      const cardW = Math.round(Math.min(520, Math.max(340, room * 2)));
      setDims((d) => (d && d.top === top && d.h === h && d.cardW === cardW ? d : { top, h, cardW }));
    };
    measure();
    // the headline height depends on the web font — re-measure once it's in
    document.fonts?.ready.then(measure);
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  useEffect(() => {
    if (!dims) return;
    let raf = 0;
    let lastActive = -1;

    const render = () => {
      raf = 0;
      const track = trackRef.current;
      const panel = panelRef.current;
      if (!track || !panel || panel.offsetParent === null) return;
      const tr = track.getBoundingClientRect();
      const pr = panel.getBoundingClientRect();
      const span = tr.height - pr.height;
      const p = span > 0 ? clamp01((pr.top - tr.top) / span) : 0;

      // t[i]: how far card i has risen into place (card 0 starts in place)
      const t = [1, ...SEG.map(([a, b]) => ease(clamp01((p - a) / (b - a))))];

      CARDS.forEach((card, i) => {
        const el = cardRefs.current[i];
        if (!el) return;
        const over = t[i + 1] ?? 0; // the card landing directly on this one
        const buried = t[i + 2] ?? 0; // a second card on top → this one hides
        const rise = (1 - t[i]) * 240; // % of card height, starts below the panel
        const x = lerp(0, card.behind.x, over);
        const y = lerp(0, card.behind.y, over);
        const rot = lerp(TILT, card.behind.rot, over);
        el.style.transform = `translate3d(${x}px, calc(${rise}% + ${y}px), 0) rotate(${rot}deg)`;
        // waiting cards stay hidden until their turn, then fade in as they rise
        el.style.opacity = String(i === 0 ? 1 - buried : Math.min(1, t[i] * 5) * (1 - buried));
      });

      const a = t[2] >= 0.5 ? 2 : t[1] >= 0.5 ? 1 : 0;
      if (a !== lastActive) {
        lastActive = a;
        setActive(a);
      }
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(render);
    };
    render();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [dims]);

  /* card size: 550×275 (the design's proportion), shrunk on short screens
     so the whole panel — headline + card — always fits */
  const cardW = dims?.cardW ?? 520;

  return (
    <section className="relative bg-[#fcfcfc]">
      <PageGrid chessboard={false} bottomRule mobileGutter />
      <div ref={trackRef} style={{ height: dims ? dims.h * (1 + TRACK_EXTRA) : undefined }}>
        <div ref={panelRef} className="sticky" style={{ top: dims?.top ?? 0, height: dims?.h ?? "100svh" }}>
          <Container className="relative h-full" mobileGutter>
            <div className="h-full p-4">
              <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-[#f5f5f5] px-16 py-10">
                <img
                  decoding="async"
                  src="/assets/pain-points/decor-left.webp"
                  alt=""
                  aria-hidden
                  className="pointer-events-none absolute bottom-4 left-4 w-[221px]"
                />
                <img
                  decoding="async"
                  src="/assets/pain-points/decor-right.webp"
                  alt=""
                  aria-hidden
                  className="pointer-events-none absolute bottom-4 right-4 w-[138px] -scale-x-100"
                />

                <div ref={textRef} className="relative z-10 flex flex-col items-center gap-4 text-center">
                  <SectionEyebrow tone="pink">The common struggle</SectionEyebrow>
                  <Headline active={active} />
                  <p className="mt-1 max-w-[470px] text-[16px] leading-[24px] text-[#535353]">
                    Yet traditional chess learning leaves too many questions unanswered.
                  </p>
                </div>

                {/* card stage */}
                <div className="relative z-10 mt-[32px] shrink-0" style={{ width: cardW, height: cardW / 2 }}>
                  {CARDS.map((c, i) => (
                    <div
                      key={c.key}
                      ref={(el) => {
                        cardRefs.current[i] = el;
                      }}
                      className="absolute inset-0 will-change-transform"
                      style={{
                        zIndex: i + 1,
                        transform: i === 0 ? `rotate(${TILT}deg)` : `translate3d(0,240%,0) rotate(${TILT}deg)`,
                        opacity: i === 0 ? 1 : 0,
                      }}
                    >
                      <CardFace card={c} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Container>
        </div>
      </div>
    </section>
  );
}
