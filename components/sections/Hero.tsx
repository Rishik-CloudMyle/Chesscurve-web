"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import useInView from "@/lib/useInView";
import PageGrid from "../PageGrid";
import LeadCTA from "../LeadCTA";
import MentorModal, { type MentorData } from "../hero/MentorModal";

/* Figma "Hero Section" redesign (node 5317:4444).
   Top: "Hurry!!" eyebrow + 64px headline w/ 3D "1st" badge + subheading +
   purple/white buttons + slots line.
   Bottom: 1280 × 640 chessboard stage with the mentor showcase. */

const SLIDE_MS = 2000;
const HERO_SERIF = { fontFamily: "var(--font-dm-serif), Georgia, serif" } as const;

const CHESS =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Crect x='80' width='80' height='80' fill='%23f5f5f5'/%3E%3Crect y='80' width='80' height='80' fill='%23f5f5f5'/%3E%3C/svg%3E\")";

const BLOB_GRAIN =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='120' height='120' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E";

type Tone = "orange" | "blue" | "pink";
const TONE_BG: Record<Tone, string> = {
  orange: "linear-gradient(100.5deg, #ff8633 0%, #ff6800 100%)",
  blue: "linear-gradient(92deg, #50a1e2 5%, #2489db 96%)",
  pink: "linear-gradient(92deg, #f04299 5%, #ec1380 96%)",
};

type IconKind = "medal" | "trophy" | "crown" | "shield";
/* When `img` is set the tile shows the exported Figma layer (image 2644/2643,
   saved as SVGs under /assets/hero/icons) instead of a drawn glyph. `imgClass`
   is that layer's placement inside the tile, in % so the same artwork works at
   both the 48px desktop tile and the 28px mobile chip — the medal's ribbon
   intentionally bleeds past the tile and is clipped, exactly as in Figma. */
function BadgeIcon({
  icon,
  tone,
  size = 12,
  img,
  imgClass,
  tileImg,
}: {
  icon: IconKind;
  tone: Tone;
  size?: 12 | 7;
  img?: string;
  imgClass?: string;
  /** Complete tile artwork (gradient + border + baked shadow) cropped from the
      Figma layer — used where the glyph only exists flattened (Vishal's chips,
      "image 2643/2644" in node 5549:5815). Drawn at tile width; the shadow
      rows hang below the square layout box like the CSS shadow did. */
  tileImg?: string;
}) {
  if (tileImg) {
    return (
      <div className={size === 7 ? "relative size-7 shrink-0" : "relative size-12 shrink-0"}>
        <img src={tileImg} alt="" className="absolute left-0 top-0 w-full max-w-none" />
      </div>
    );
  }
  const paths: Record<IconKind, React.ReactNode> = {
    medal: (
      <>
        <circle cx="12" cy="9" r="6" fill="white" fillOpacity="0.92" />
        <path d="M8 14L6 21l6-3 6 3-2-7" fill="white" fillOpacity="0.92" />
      </>
    ),
    trophy: (
      <path
        d="M6 3h12v2h2a1 1 0 0 1 1 1v1a4 4 0 0 1-4 4h-.26A6 6 0 0 1 13 14.9V17h3v2H8v-2h3v-2.1A6 6 0 0 1 6.26 11H6a4 4 0 0 1-4-4V6a1 1 0 0 1 1-1h2V3zM6 7H4a2 2 0 0 0 2 2V7zm12 0v2a2 2 0 0 0 2-2h-2z"
        fill="white"
        fillOpacity="0.92"
      />
    ),
    crown: (
      <path d="M4 18h16l1-9-5 3-4-6-4 6-5-3z" fill="white" fillOpacity="0.92" stroke="white" strokeWidth="0.5" />
    ),
    shield: (
      <path
        d="M12 2l8 3v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V5zm3.7 6.7-4.9 4.9-2.4-2.4-1.4 1.4 3.8 3.8 6.3-6.3z"
        fill="white"
        fillOpacity="0.92"
      />
    ),
  };
  return (
    <div
      className={
        size === 7
          ? "relative flex size-7 shrink-0 items-center justify-center overflow-hidden rounded-[8px] border border-[#1a1a1a] shadow-[0px_1.4px_0px_0px_#00063d]"
          : "relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-[12px] border-[1.2px] border-[#1a1a1a] shadow-[0px_2.4px_0px_0px_#00063d]"
      }
      style={{ backgroundImage: TONE_BG[tone] }}
    >
      {img ? (
        <img src={img} alt="" className={`pointer-events-none absolute max-w-none ${imgClass ?? ""}`} />
      ) : (
        <svg width={size === 7 ? 14 : 24} height={size === 7 ? 14 : 24} viewBox="0 0 24 24" fill="none">
          {paths[icon]}
        </svg>
      )}
    </div>
  );
}

/* The mobile credential chips are Figma's own baked exports now — see
   CoachSlide.mobileChips. The old MiniBadge rebuilt them from live text,
   which overflowed the chip box at narrow widths. */

type CoachSlide = {
  name: string;
  /** Prefix on the mobile name pill — Figma reads "GM Abhijeet Gupta" / "IM Vishal Sareen". */
  shortTitle: string;
  roleLabel: string;
  tagBox: string;
  tagPill: string;
  photo: string;
  photoAlt: string;
  blob: string;
  badges: {
    icon: IconKind;
    tone: Tone;
    img?: string;
    imgClass?: string;
    tileImg?: string;
    title: string;
    subtitle?: string;
  }[];
  /** Mobile stage chips — Figma bakes these as whole images (node 5538:12302
      layers "image 2640/2641", node 5549:5815 "image 2643/2644"), so the
      mobile hero renders those exact exports instead of rebuilding them from
      live text (which overflowed the chip at narrow widths). Positions are
      each layer's own geometry as % of the 358 × 366 stage. */
  mobileChips: { img: string; alt: string; className: string }[];
};

const COACHES: CoachSlide[] = [
  {
    name: "Abhijeet Gupta",
    shortTitle: "GM",
    roleLabel: "GRAND MASTER",
    tagBox: "#9c33ff",
    tagPill: "#39006e",
    photo: "/assets/hero/founder-abhijeet-gupta.png",
    photoAlt: "GM Abhijeet Gupta",
    blob: "#89f0c7",
    badges: [
      {
        icon: "medal",
        tone: "orange",
        // Figma "image 2644" — inner 32px frame sits at (8,8) of the 48px tile,
        // artwork spills to 38.7 × 53.6 → left 7.2%, top 14.2%, width 80.5%
        img: "/assets/hero/icons/badge-medal.svg",
        imgClass: "left-[7.2%] top-[14.2%] w-[80.5%]",
        title: "World Junior Champion",
      },
      {
        icon: "trophy",
        tone: "blue",
        // Figma "image 2643" — 24px glyph centred in the 48px tile
        img: "/assets/hero/icons/badge-trophy.svg",
        imgClass: "left-1/2 top-1/2 w-1/2 -translate-x-1/2 -translate-y-1/2",
        title: "Arjuna Award",
        subtitle: "India's 2nd Highest Sporting Honour",
      },
    ],
    mobileChips: [
      // image 2641: x 0, y 16, 131 × 42
      { img: "/assets/hero/chips/chip-arjuna.png", alt: "Arjuna Award — India's 2nd Highest Sporting Honour", className: "left-0 top-[4.4%] w-[36.6%]" },
      // image 2640: x 246, y 86, 106 × 42
      { img: "/assets/hero/chips/chip-world-junior.png", alt: "World Junior Champion", className: "left-[68.7%] top-[23.5%] w-[29.6%]" },
    ],
  },
  {
    name: "Vishal Sareen",
    shortTitle: "IM",
    roleLabel: "INTERNATIONAL MASTER",
    tagBox: "#335cff",
    tagPill: "#335cff",
    photo: "/assets/hero/founder-vishal-sareen.png",
    photoAlt: "IM Vishal Sareen",
    blob: "#b199e0",
    badges: [
      {
        icon: "crown",
        tone: "orange",
        // Figma "image 2643" (node 5549:5815) — flat crown + band tile
        tileImg: "/assets/hero/icons/badge-crown-tile.png",
        title: "GrandMaster Maker",
      },
      {
        icon: "shield",
        tone: "pink",
        // Figma "image 2644" — scalloped seal with navy check on pink tile
        tileImg: "/assets/hero/icons/badge-seal-tile.png",
        title: "20+ years",
        subtitle: "Coaching experience",
      },
    ],
    mobileChips: [
      // image 2644: x 1, y 19, 112 × 44
      { img: "/assets/hero/chips/chip-20-years.png", alt: "20+ years coaching experience", className: "left-[0.3%] top-[5.2%] w-[31.3%]" },
      // image 2643: x 251, y 78, 106.8 × 42
      { img: "/assets/hero/chips/chip-grandmaster.png", alt: "GrandMaster Maker", className: "left-[70.1%] top-[21.3%] w-[29.8%]" },
    ],
  },
];

const MENTOR_DETAILS: Record<string, MentorData> = {
  "Abhijeet Gupta": {
    name: "Abhijeet Gupta",
    title: "Grand Master",
    titleColor: "#ff8633",
    blobColor: "#89f0c7",
    photo: "/assets/hero/modal/abhijeet-photo.png",
    bio: "For over two decades, Abhijeet Gupta hasn't just built champions He's built the coaches and systems that produce them.",
    bullets: [
      { bold: "World Junior Champion", text: "(2008)" },
      { bold: "Arjuna Award Recipient", text: "— India's 2nd Highest Sporting Honour" },
      { bold: "5× Commonwealth Chess Champion", text: "— A historic World record" },
      { bold: "Former Indian Champion", text: "" },
      { bold: "Olympiad Silver", text: "Medallist" },
      { bold: "Champion of elite international tournaments", text: "across 5 Continents" },
      { text: "Multiple National & International Tournament Winner" },
    ],
  },
  "Vishal Sareen": {
    name: "Vishal Sareen",
    title: "International Master",
    titleColor: "#9c33ff",
    blobColor: "#b199e0",
    photo: "/assets/hero/modal/vishal-photo.png",
    bio: "For over two decades, Vishal Sareen hasn't just built champions He's built the coaches and systems that produce them.",
    bullets: [
      { bold: "FIDE Senior Trainer (FST)", text: "" },
      { bold: "20+ years", text: "of Elite Coaching Has guided India's National Cadet, Youth, Sub-Junior, Junior and Women's teams, along with international teams at World and Asian Championships." },
      { bold: "FIDE Trainers' Commission Councillor", text: "" },
      { text: "Chief Curriculum Architect — ChessCurve" },
      { bold: "Mentor Behind Champions", text: "Has coached players including GM Abhijeet Gupta, GM Parimarjan Negi, GM Sahaj Grover and WGM/IM Tania Sachdev." },
    ],
  },
};

const FILES = ["A", "B", "C", "D", "E", "F", "G", "H"];
const RANKS = [1, 2, 3, 4, 5, 6, 7, 8];

/* Figma "BG Pattern" (node 5539:16468): a faint 80px chessboard (1280×640,
   white + #f5f5f5 squares, anchored to its own top-left) framed by full-bleed
   #e6e6e6 hairlines, with file letters (A–H twice) at y −21 / 642 and rank
   numbers (1–8) at x −10 / 1290 in #d3d3d3. The section-level <PageGrid>
   supplies the vertical column rails. */
function BoardBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 h-[640px]" aria-hidden>
      {/* faint chessboard — white base so the #f5f5f5 squares read */}
      <div
        className="absolute inset-0"
        style={{
          backgroundColor: "#ffffff",
          backgroundImage: CHESS,
          // proportional so the squares stay under the A–H labels now that the
          // stage width follows the (viewport-scaled) content column
          backgroundSize: "calc(100% / 8) 160px",
          backgroundPosition: "left top",
        }}
      />

      {/* full-bleed horizontal rules */}
      <span className="absolute inset-x-[-100vw] top-0 z-10 h-px bg-[#e6e6e6]" />
      <span className="absolute inset-x-[-100vw] top-[640px] z-10 h-px bg-[#e6e6e6]" />

      {/* vertical rails — the opaque checker above paints over PageGrid's
         column rails (the stage edges ARE the column edges), so the band
         re-owns them like every other opaque section plane */}
      <span className="absolute inset-y-0 left-0 z-10 w-px bg-[#e6e6e6]" />
      <span className="absolute inset-y-0 right-0 z-10 w-px bg-[#e6e6e6]" />

      {/* coordinate labels */}
      <div className="absolute inset-0 text-[15px] font-medium leading-5 tracking-[-0.15px] text-[#d3d3d3]">
        {[
          { top: -21, order: [...FILES, ...FILES] },
          { top: 642, order: [...FILES].reverse().concat([...FILES].reverse()) },
        ].map(({ top, order }) => (
          <div key={top}>
            {order.map((f, i) => (
              <span
                key={i}
                className="absolute -translate-x-1/2 text-center"
                // centre of file i, as a fraction of the 16-file board — px
                // offsets would drift once the stage stopped being exactly 1280
                style={{ left: `${((i + 0.5) / 16) * 100}%`, top, width: 16 }}
              >
                {f}
              </span>
            ))}
          </div>
        ))}
        {[
          { left: "-10px", order: RANKS },
          { left: "calc(100% + 10px)", order: [...RANKS].reverse() },
        ].map(({ left, order }) => (
          <div key={left}>
            {order.map((n, i) => (
              <span
                key={i}
                className="absolute -translate-x-1/2 text-center"
                style={{ left, top: 31 + i * 80, width: 16 }}
              >
                {n}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Hero() {
  const [active, setActive] = useState(0);
  const [cycleKey, setCycleKey] = useState(0);
  // Which mentor's profile is open. Pinned at click time (instead of reading
  // the live `active` slide) so the modal always shows the card that was
  // clicked — and doesn't swap mid-read when the slider would advance.
  const [modalMentor, setModalMentor] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [reduced, setReduced] = useState(false);
  const [sectionRef, inView] = useInView<HTMLElement>();

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    // the slider holds still while a profile modal is open
    if (!inView || reduced || modalMentor) return;
    timerRef.current = setInterval(() => {
      setActive((v) => (v + 1) % COACHES.length);
      setCycleKey((k) => k + 1);
    }, SLIDE_MS);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [inView, reduced, modalMentor]);

  const coach = COACHES[active];

  return (
    // min-h-svh, not min-h-screen: on Android Chrome 100vh is the LARGE
    // viewport (URL bar hidden), so the hero rendered taller than the visible
    // screen on load; svh is the stable small-viewport height on every phone.
    <section ref={sectionRef} id="top" className="relative flex min-h-svh flex-col overflow-hidden bg-[#fcfcfc] pb-6">
      {/* column rails + full-bleed hairlines top & bottom (Figma: a rule
         under the navbar and one under the whole hero section) */}
      <PageGrid chessboard={false} topRule bottomRule mobileGutter />
      {/* ---------- text hero ---------- */}
      <div className="relative mx-auto w-full max-w-[1328px] px-2 lg:w-[87.8%] sm:px-6">
        <div className="mx-auto flex w-full max-w-[768px] flex-col items-center gap-5 py-12 text-center sm:py-16">
          <span className="inline-flex items-center gap-2 rounded-[120px] border border-[#e6e6e6] bg-white py-1.5 pl-1.5 pr-4 drop-shadow-[0px_8px_4px_rgba(0,0,0,0.04),0px_2px_2px_rgba(0,0,0,0.05)]">
            <span
              className="inline-flex items-center rounded-[120px] border border-white/[0.12] px-1.5 py-0.5 text-[14px] font-medium leading-5 text-white shadow-[0px_1px_2px_0px_rgba(14,18,27,0.24),0px_0px_0px_1px_#ec1782] sm:text-[15px]"
              style={{ backgroundImage: "linear-gradient(180deg,rgba(255,255,255,0.2) 0%,rgba(255,255,255,0) 100%),linear-gradient(90deg,#ec1380,#ec1380)" }}
            >
              Hurry!!
            </span>
            <span className="text-[14px] leading-5 text-[#0b0b0b] sm:text-[15px]">Pre-Registration now open</span>
          </span>

          <div className="flex w-full flex-col items-center gap-4">
            {/* Figma's mobile frame renders this at 40px/46px over three lines
               (measured 1:1 on node 5538:12284) — its metadata reports the
               desktop 64px because the mobile frame is a component instance. */}
            <h1 className="text-[40px] font-medium leading-[46px] tracking-[-1.2px] text-[#0b0b0b] sm:text-[48px] sm:leading-[54px] sm:tracking-[-1.44px] lg:text-[64px] lg:leading-[70px] lg:tracking-[-1.92px]">
              <span className="lg:whitespace-nowrap">
                Be Among the{" "}
                {/* Figma sizes this badge 57px on mobile / 97px on desktop
                   (node 5538:8395), independent of the headline size, so it
                   can't come from an `em`. Figma also positions it absolutely,
                   so the fixed-height slot keeps it from growing the line box
                   while the art overhangs. */}
                <span className="relative inline-block h-[46px] w-[57px] align-middle sm:h-[54px] lg:h-[70px] lg:w-[97px]">
                  {/* animation on the wrapper, filter on the image — together
                     they force a raster pass every frame */}
                  <span className="anim-hero-badge absolute left-0 top-1/2 -mt-[28.5px] block size-[57px] lg:-mt-[48.5px] lg:size-[97px]">
                    <img
                      src="/assets/hero/badge-1st.png"
                      alt="1st"
                      className="size-full max-w-none"
                      style={{
                        filter:
                          "drop-shadow(0px 24px 14px rgba(0,0,0,0.05)) drop-shadow(0px 11px 11px rgba(0,0,0,0.09)) drop-shadow(0px 3px 6px rgba(0,0,0,0.1))",
                      }}
                    />
                  </span>
                </span>{" "}
                to Join
              </span>{" "}
              {/* the italic serif "y" overhangs the span's box; bg-clip-text
                 only paints inside it, so the tail rendered transparent (cut).
                 pr pushes the paint box past the glyph, -mr cancels the space. */}
              <span
                className="-mr-[0.15em] inline-block bg-[linear-gradient(135deg,#ff8633_0%,#ff6800_100%)] bg-clip-text pr-[0.15em] italic text-transparent"
                style={HERO_SERIF}
              >
                ChessCurve University
              </span>
            </h1>
            <p className="max-w-[576px] text-[18px] leading-7 tracking-[-0.18px] text-[#535353]">
              <span className="text-[#404040]">The world&apos;s first Digital Chess University</span> is opening its
              doors to a limited number of founding students.
            </p>
          </div>

          <div className="flex w-full max-w-[360px] flex-col items-stretch justify-center gap-3 pb-2 pt-3 sm:w-auto sm:max-w-none sm:flex-row sm:items-center">
            {/* Figma buttons 5538:8398/8401: px-16 py-8 + inner p-4 → 20px / 12px */}
            <LeadCTA
              plan="hero"
              className="rounded-[10px] border border-white/[0.12] px-5 py-3 text-center text-[16px] font-semibold leading-6 text-white shadow-[0px_1px_2px_0px_rgba(14,18,27,0.24),0px_0px_0px_1px_#9c33ff] transition-transform hover:scale-[1.02] active:scale-[0.99]"
              style={{ backgroundImage: "linear-gradient(180deg,rgba(255,255,255,0.2) 0%,rgba(255,255,255,0) 100%),linear-gradient(90deg,#9c33ff,#9c33ff)" }}
            >
              Reserve my place
            </LeadCTA>
            <a
              href="#programs"
              className="rounded-[10px] border border-[#d3d3d3] bg-white px-5 py-3 text-center text-[16px] font-semibold leading-6 text-[#0b0b0b] shadow-[0px_1px_2px_0px_rgba(14,18,27,0.24)] transition-colors hover:bg-[#fafafa]"
            >
              Explore graduation
            </a>
          </div>

          <p className="text-[14px] font-medium text-[#404040]/70">
            No payment required • No commitment • Limited founding slots
          </p>
        </div>
      </div>

      {/* ---------- chessboard stage (desktop) ---------- */}
      {/* Stage width tracks the content column (87.8% less the 2×24px inset),
         capped at Figma's 1280, so the board lines up with the page rails at
         every width instead of overhanging them below 1512. */}
      <div className="relative mx-auto hidden h-[640px] w-[calc(87.8%-48px)] max-w-[1280px] lg:block">
        <BoardBackdrop />

        <div className="relative h-[640px] overflow-hidden">
          {/* green / lilac circle behind the mentor */}
          <div className="absolute left-[323px] top-[249px] size-[634px] overflow-hidden rounded-full">
            {COACHES.map((c, i) => (
              <div
                key={c.name}
                className="absolute inset-0 rounded-full transition-opacity duration-[400ms] ease-out"
                style={{ backgroundColor: c.blob, opacity: i === active ? 1 : 0 }}
              />
            ))}
            <div
              aria-hidden
              className="absolute inset-0 opacity-50 mix-blend-overlay"
              style={{ backgroundImage: `url("${BLOB_GRAIN}")`, backgroundSize: "260px 260px" }}
            />
          </div>

          {/* mentor photo — crossfades. The white sticker cut-out is a stacked
             drop-shadow rim so it hugs each mentor's own silhouette. */}
          {COACHES.map((c, i) => (
            <button
              key={c.name}
              type="button"
              aria-label={`View ${c.name}'s profile`}
              onClick={() => setModalMentor(c.name)}
              className="absolute left-[401px] top-[44px] h-[693px] w-[462px] cursor-pointer transition-opacity duration-[400ms] ease-out"
              style={{ opacity: i === active ? 1 : 0, pointerEvents: i === active ? "auto" : "none" }}
            >
              <Image
                src={c.photo}
                alt={c.photoAlt}
                width={924}
                height={1386}
                priority={i === 0}
                className="h-full w-full object-contain object-bottom"
                style={{
                  // 4 cardinal white "stickers" + one soft shadow — a lighter
                  // filter stack than the old 9-layer version, cheaper to paint
                  // during the crossfade.
                  filter:
                    "drop-shadow(3.5px 0 0 #fff) drop-shadow(-3.5px 0 0 #fff) drop-shadow(0 3.5px 0 #fff) drop-shadow(0 -3.5px 0 #fff) drop-shadow(0 24px 30px rgba(0,0,0,0.18))",
                }}
              />
            </button>
          ))}

          {/* decorative chess pieces */}
          <div className="pointer-events-none absolute bottom-0 left-0 flex items-end gap-1">
            <img src="/assets/hero/pieces/left-a-t.png" alt="" className="w-[89px]" />
            <img src="/assets/hero/pieces/left-b-t.png" alt="" className="w-[89px]" />
            <img src="/assets/hero/pieces/left-c-t.png" alt="" className="w-[89px]" />
          </div>
          <div className="pointer-events-none absolute bottom-0 right-0 flex items-end gap-1">
            <img src="/assets/hero/pieces/right-f-t.png" alt="" className="w-[89px]" />
            <img src="/assets/hero/pieces/right-e-t.png" alt="" className="w-[89px]" />
            <img src="/assets/hero/pieces/right-d-t.png" alt="" className="w-[89px]" />
          </div>

          {/* starburst */}
          <img src="/assets/hero/starburst.svg" alt="" aria-hidden className="absolute left-[377px] top-[275px] w-[92px]" />

          {/* Know More — opens the profile of whichever card is showing.
             Figma pins it 16px from the stage's right edge, 20px down
             (node 5538:8666: bottom-572 of the 640 stage). Padding is
             px-16 py-8 + inner p-4 → 20px / 12px effective. */}
          <button
            type="button"
            onClick={() => setModalMentor(coach.name)}
            className="anim-tap-me absolute right-[16px] top-[20px] rounded-[10px] border border-[#ff8633] bg-white px-5 py-3 text-[16px] font-semibold leading-6 text-[#0b0b0b] shadow-[0px_1px_2px_0px_rgba(14,18,27,0.24)] transition-colors hover:bg-[#fafafa]"
          >
            Know More
          </button>

          {/* credential badges — crossfade */}
          {COACHES.map((c, i) => (
            <div
              key={c.name}
              className="absolute left-[91px] top-[80px] flex flex-col gap-[42px] transition-all duration-[350ms] ease-out"
              style={{ opacity: i === active ? 1 : 0, transform: i === active ? "translateY(0)" : "translateY(-12px)", pointerEvents: i === active ? "auto" : "none" }}
            >
              {c.badges.map((b, bi) => (
                <div
                  key={b.title}
                  className={`flex gap-4 rounded-[16px] border border-[#d3d3d3] bg-white p-5 shadow-[0px_1px_2px_0px_rgba(14,18,27,0.24)] ${bi === 0 ? "ml-[69px] w-[235px] items-start" : "w-[332px] items-center"}`}
                >
                  <BadgeIcon icon={b.icon} tone={b.tone} img={b.img} imgClass={b.imgClass} tileImg={b.tileImg} />
                  <div className="text-left">
                    <p className="text-[20px] font-medium leading-[1.1] tracking-[-0.6px] text-[#1a1a1a]">{b.title}</p>
                    {b.subtitle && <p className="mt-1 text-[12px] tracking-[-0.36px] text-[#404040]">{b.subtitle}</p>}
                  </div>
                </div>
              ))}
            </div>
          ))}

          {/* name tag + connector arrow — Figma "Vector 37" (1155:1316), rotated
             157.34° at rest; the wiggle/spin play on the inner <img> so they
             don't clobber the baseline rotation. */}
          <span
            key={cycleKey}
            aria-hidden
            className="pointer-events-none absolute left-[773px] top-[228px] block w-[106px]"
            style={{ transform: "rotate(157.34deg)" }}
          >
            <img
              src="/assets/hero/arrow-curved.svg"
              alt=""
              className="animate-arrow-spin-in animate-arrow-wiggle block w-full"
            />
          </span>
          {COACHES.map((c, i) => (
            <button
              key={c.name}
              type="button"
              onClick={() => setModalMentor(c.name)}
              aria-label={`View ${c.name}'s profile`}
              className="absolute left-[880px] top-[188px] cursor-pointer transition-all duration-[350ms] ease-out"
              style={{ opacity: i === active ? 1 : 0, transform: i === active ? "translateY(0)" : "translateY(10px)", pointerEvents: i === active ? "auto" : "none" }}
            >
              <span className="relative block">
                <span
                  className="absolute bottom-full left-0 mb-px inline-flex h-7 items-center whitespace-nowrap rounded-t-[12px] border border-white/[0.12] px-2 text-[12px] font-medium uppercase leading-3 tracking-[0.48px] text-white shadow-[0px_1px_2px_0px_rgba(14,18,27,0.24),0px_0px_0px_2px_#00063d]"
                  style={{ backgroundImage: `linear-gradient(180deg,rgba(255,255,255,0.2) 0%,rgba(255,255,255,0) 100%),linear-gradient(90deg,${c.tagPill},${c.tagPill})` }}
                >
                  {c.roleLabel}
                </span>
                <span
                  className="block whitespace-nowrap rounded-bl-[16px] rounded-br-[16px] rounded-tr-[16px] border-2 border-[#00063d] py-5 pl-6 pr-8 text-[20px] font-medium leading-[1.1] tracking-[-0.6px] text-white transition-transform hover:scale-[1.03]"
                  style={{ backgroundColor: c.tagBox }}
                >
                  {c.name}
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* ---------- stage (< lg): green disc + founder + name tag ----------
          Mobile shows only the founder (Abhijeet) — no crossfade cycling. */}
      <div className="relative z-10 mx-auto mt-6 flex w-[92%] max-w-[400px] flex-col items-center px-2 pb-4 lg:hidden">
        {/* checker pattern + hairline — scoped to the stage's own box, not
           the whole section (Figma's "BG Pattern" only sits behind the image).
           The white base is what makes the #f5f5f5 squares readable; without it
           they sat on the section's #fcfcfc at ~1.5% contrast, i.e. invisible. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            backgroundColor: "#ffffff",
            backgroundImage: CHESS,
            backgroundSize: "80px 80px",
            backgroundPosition: "left top",
          }}
        />
        <span aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-px bg-[#e6e6e6]" />

        {/* Figma's mobile stage (node 5538:12302) is a 358 × 366 box; every
           offset below is that node's own geometry expressed as a percentage,
           so the composition holds at any phone width.

           Each coach is a stacked, crossfading layer — the same technique the
           desktop stage uses. This markup previously hardcoded COACHES[0] in
           five places (and two literal badge strings), so the timer advanced
           `active` every few seconds and nothing on a phone ever changed. */}
        <div className="relative aspect-[358/366] w-full overflow-hidden">
          {COACHES.map((c, i) => (
            <div
              key={c.name}
              aria-hidden={i !== active}
              className="absolute inset-0 transition-opacity duration-[400ms] ease-out motion-reduce:transition-none"
              style={{ opacity: i === active ? 1 : 0, pointerEvents: i === active ? "auto" : "none" }}
            >
              {/* tinted disc — 346px at (6,134) of 358×366, with the same grain
                 overlay the desktop disc has */}
              <div
                className="absolute left-[1.7%] top-[36.6%] aspect-square w-[96.6%] overflow-hidden rounded-full"
                style={{ backgroundColor: c.blob }}
              >
                <div
                  aria-hidden
                  className="absolute inset-0 opacity-50 mix-blend-overlay"
                  style={{ backgroundImage: `url("${BLOB_GRAIN}")`, backgroundSize: "180px 180px" }}
                />
              </div>
              <Image
                src={c.photo}
                alt={c.photoAlt}
                width={924}
                height={1386}
                priority={i === 0}
                className="absolute left-[13.6%] top-[6%] z-10 block h-auto w-[70.4%] object-contain object-bottom"
                style={{
                  filter:
                    "drop-shadow(3px 0 0 #fff) drop-shadow(-3px 0 0 #fff) drop-shadow(0 3px 0 #fff) drop-shadow(0 -3px 0 #fff) drop-shadow(0 18px 22px rgba(0,0,0,0.18))",
                }}
              />
              {/* Figma's exact baked chip exports — see mobileChips on the
                 coach data. */}
              {c.mobileChips.map((chip) => (
                <img
                  key={chip.img}
                  src={chip.img}
                  alt={chip.alt}
                  className={`pointer-events-none absolute z-30 ${chip.className}`}
                />
              ))}
              {/* name tag — centred pill straddling the photo's base */}
              <button
                type="button"
                onClick={() => setModalMentor(c.name)}
                tabIndex={i === active ? 0 : -1}
                aria-label={`View ${c.name}'s profile`}
                // Figma places it at y=306 of the 366-tall box, overlapping the
                // photo's lower third; border/radius match node 5538:12309.
                className="absolute left-1/2 top-[83.6%] z-30 inline-flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-[12px] border-2 border-[#1a1a1a] px-4 py-3 text-[14px] font-medium text-white shadow-[0px_4px_10px_rgba(14,18,27,0.28)] transition-transform hover:scale-[1.03] active:scale-[0.98]"
                style={{ backgroundColor: c.tagBox }}
              >
                {c.shortTitle} {c.name}
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                  <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          ))}

          {/* starburst is the same on both slides, so it sits outside the fade */}
          <img
            src="/assets/hero/starburst.svg"
            alt=""
            aria-hidden
            className="pointer-events-none absolute left-[2%] top-[36.6%] z-20 w-[25.7%]"
          />
        </div>
      </div>

      <MentorModal
        mentor={modalMentor ? MENTOR_DETAILS[modalMentor] : null}
        onClose={() => setModalMentor(null)}
      />
    </section>
  );
}
