"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";
import ChessBoardBand from "../ChessBoardBand";
import SectionEyebrow from "../SectionEyebrow";
import LeadCTA from "../LeadCTA";

/* Figma "Pricing section" redesign (nodes 5416:1841 / 5416:2148 / 5416:2699 /
   5416:3004): eyebrow + two-tone headline + FIDE ribbon, then a chessboard
   band holding a tab switcher (Foundation / Semester 1–2 / 3-4 / 5-6), a
   per-tab blurb and the plan card(s), closing with "* No Extra Charges".
   Foundation shows one blue card; each semester shows Group / Buddy /
   Individual with the semester's 60%-off pricing. */

function GridBackdrop() {
  // Rails only, spanning the whole section so they connect to the SectionSpacer
  // rails above and below. Figma's "Pricing section" (5538:9695) has no BG
  // Pattern child, and PageGrid's chessboard also paints an opaque white plane
  // over the #fcfcfc page fill — so it's off here.
  // topRule: Figma draws a full-bleed hairline at the section's top, 24px
  // below the marquee strip's own bottom rule (desktop frame y=7191).
  return <PageGrid chessboard={false} topRule bottomRule mobileGutter />;
}

type Variant = "blue" | "pink" | "purple" | "orange";

type Plan = {
  name: string;
  tag: string;
  price: string;
  was: string;
  period: string;
  cta: string;
  variant: Variant;
  recommended?: boolean;
  features: string[];
};

const VARIANT: Record<
  Variant,
  {
    panelStyle: React.CSSProperties;
    panelClass: string;
    text: string;
    sub: string;
    price: string;
    was: string;
    badge: string;
    blob: string;
    /** Figma group bbox mapped to the card panel: left/width as % of the
       384-ish panel; every blob group is clipped at the panel's top edge. */
    blobClass: string;
    check: string;
  }
> = {
  blue: {
    panelStyle: {
      backgroundImage:
        "linear-gradient(90deg,rgba(255,255,255,0.7) 0%,rgba(255,255,255,0.7) 100%),linear-gradient(90deg,#3a67ff,#3a67ff)",
    },
    panelClass: "border border-white/[0.12]",
    text: "text-[#0b0b0b]",
    sub: "text-[#535353]",
    price: "text-[#00063d]",
    was: "text-[#404040]",
    badge: "bg-[#1b38f5]",
    blob: "/assets/pricing/blob-blue-t.png",
    blobClass: "left-[61.8%] w-[38.3%]",
    check: "/assets/pricing/check-blue.svg",
  },
  pink: {
    panelStyle: { backgroundColor: "#ffcbec" },
    panelClass: "border border-white/[0.12]",
    text: "text-[#0b0b0b]",
    sub: "text-[#535353]",
    price: "text-[#00063d]",
    was: "text-[#404040]",
    badge: "bg-[#ec1380]",
    blob: "/assets/pricing/blob-pink-t.png",
    blobClass: "left-[71.7%] w-[28.3%]",
    check: "/assets/pricing/check-pink.svg",
  },
  purple: {
    panelStyle: { backgroundColor: "#e6d0ff" },
    panelClass: "border border-white/[0.12]",
    text: "text-[#0b0b0b]",
    sub: "text-[#535353]",
    price: "text-[#00063d]",
    was: "text-[#404040]",
    badge: "bg-[#9c33ff]",
    blob: "/assets/pricing/blob-purple-t.png",
    blobClass: "left-[61.9%] w-[38.2%]",
    check: "/assets/pricing/check-purple.svg",
  },
  orange: {
    panelStyle: {
      backgroundImage:
        "linear-gradient(180deg,rgba(255,255,255,0.2) 0%,rgba(255,255,255,0) 100%),linear-gradient(90deg,#ff6800,#ff6800)",
    },
    panelClass: "border border-white/[0.12] shadow-[0px_1px_2px_0px_rgba(14,18,27,0.24),0px_0px_0px_1px_#f97316]",
    text: "text-white",
    sub: "text-white/80",
    price: "text-white",
    was: "text-white/70",
    badge: "bg-[#0b0b0b]",
    blob: "/assets/pricing/blob-orange-t.png",
    blobClass: "left-[68%] w-[52.5%]",
    check: "/assets/pricing/check-orange.svg",
  },
};

const FOUNDATION: Plan = {
  name: "Foundation Plan",
  tag: "Collaborative learning",
  price: "₹499",
  was: "₹1,249",
  period: "/month",
  cta: "Choose plan",
  variant: "blue",
  features: [
    "Small Batch",
    "2 Live Classes/Week",
    "AI digital classroom",
    "Chess Fundamentals",
    "Homework Assessments",
    "Signed Certificate by GM",
    "Parent Progress Reports",
  ],
};

const GROUP_FEATURES = [
  "Small Interactive Batches",
  "2 Live Classes/Week",
  "AI Digital Classroom",
  "Semester Curriculum",
  "Parent Progress Reports",
  "Graduation Ceremony",
  "14 day Money Back Guarantee",
];
const BUDDY_FEATURES = [
  "Everything in Group +",
  "Learn with Friend or Sibling",
  "2 Live Classes/Week",
  "Monthly Parent–Mentor Meetings",
  "Dedicated Relationship Manager",
  "Graduation Pathway",
  "14 day Money Back Guarantee",
];
const INDIVIDUAL_FEATURES = [
  "Everything in Buddy +",
  "1-on-1 Live Coaching",
  "2 Live Classes/Week",
  "Personalised Learning Plan",
  "Dedicated Relationship Manager",
  "Graduation Ceremony",
  "14 day Money Back Guarantee",
];

function semesterPlans(p: { g: string; gw: string; b: string; bw: string; i: string; iw: string }): Plan[] {
  return [
    { name: "Group Plan", tag: "Collaborative learning", price: p.g, was: p.gw, period: "/month", cta: "Choose group plan", variant: "pink", features: GROUP_FEATURES },
    { name: "Buddy Plan", tag: "Learn together. Grow together.", price: p.b, was: p.bw, period: "/month", cta: "Choose buddy plan", variant: "purple", features: BUDDY_FEATURES },
    { name: "Individual Plan", tag: "Fastest, most personal path", price: p.i, was: p.iw, period: "/month", cta: "Choose individual plan", variant: "orange", recommended: true, features: INDIVIDUAL_FEATURES },
  ];
}

const TABS: { key: string; label: string; blurb: string; plans: Plan[] }[] = [
  {
    key: "foundation",
    label: "Foundation",
    blurb: "Experience the World of Chess with strong Foundation Skills.",
    plans: [FOUNDATION],
  },
  {
    key: "sem12",
    label: "Semester 1–2",
    blurb: "Learning solid chess foundations from Day One.",
    plans: semesterPlans({ g: "₹2,199", gw: "₹5,499", b: "₹2,999", bw: "₹7,499", i: "₹5,099", iw: "₹12,749" }),
  },
  {
    key: "sem34",
    label: "Semester 3-4",
    blurb: "Building strong concepts and a clear path towards FIDE rating.",
    plans: semesterPlans({ g: "₹2,599", gw: "₹6,499", b: "₹3,399", bw: "₹8,499", i: "₹5,599", iw: "₹13,999" }),
  },
  {
    key: "sem56",
    label: "Semester 5-6",
    blurb: "Tournament-focused training for FIDE-rated players and competitive chess.",
    plans: semesterPlans({ g: "₹2,999", gw: "₹7,499", b: "₹4,199", bw: "₹10,499", i: "₹6,099", iw: "₹15,249" }),
  },
];

function PlanCard({ plan }: { plan: Plan }) {
  const v = VARIANT[plan.variant];
  return (
    <div className="relative flex w-full max-w-[394px] flex-col gap-5 rounded-[16px] border border-[#e6e6e6] bg-white px-1 pb-5 pt-1 text-left sm:w-[340px] lg:w-[394px]">
      {plan.recommended && (
        <span
          className="absolute right-4 top-[-21px] z-10 rounded-t-[12px] border border-white/[0.12] px-2 py-[6px] text-[10px] font-semibold leading-3 tracking-[-0.3px] text-white shadow-[0px_1px_2px_0px_rgba(14,18,27,0.24),0px_0px_0px_1px_#1a1a1a]"
          style={{
            backgroundImage:
              "linear-gradient(180deg,rgba(255,255,255,0.2) 0%,rgba(255,255,255,0) 100%),linear-gradient(90deg,#1a1a1a,#1a1a1a)",
          }}
        >
          RECOMMENDED
        </span>
      )}

      <div className={`relative flex flex-col gap-5 overflow-hidden rounded-[12px] p-5 ${v.panelClass}`} style={v.panelStyle}>
        {/* Figma's blob groups (5538:9795 / 10751 / 10811 / 10894) — solid
           tinted fill + grain texture + offset dark outline, exported as
           rendered (the old SVGs only carried the outline path, so the blob
           showed as a faint line). Full opacity: the tint is baked in. */}
        <img decoding="async"
          src={v.blob}
          alt=""
          aria-hidden
          className={`pointer-events-none absolute top-0 ${v.blobClass}`}
        />

        <div className="relative flex flex-col gap-1">
          <p className={`text-[18px] font-semibold leading-7 tracking-[-0.18px] ${v.text}`}>{plan.name}</p>
          <p className={`text-[14px] leading-5 ${v.sub}`}>{plan.tag}</p>
        </div>

        <div className="relative flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <span className={`text-[32px] font-medium leading-[1.1] tracking-[-0.96px] ${v.price}`}>{plan.price}</span>
            <span className={`text-[14px] leading-5 tracking-[-0.14px] line-through ${v.was}`}>{plan.was}</span>
          </div>
          <div className="flex items-start gap-1">
            <span className={`text-[14px] leading-5 tracking-[-0.14px] ${v.was}`}>{plan.period}</span>
            <span
              className={`rounded-[120px] border border-white/[0.12] px-1.5 py-1 text-[12px] font-medium uppercase leading-3 tracking-[0.48px] text-white shadow-[0px_1px_2px_0px_rgba(14,18,27,0.24)] ${v.badge}`}
            >
              60% OFF
            </span>
          </div>
        </div>

        <LeadCTA
          plan={plan.name}
          className="relative flex w-full items-center justify-center rounded-[10px] border border-[#d3d3d3] bg-white px-4 py-2 text-[15px] font-semibold leading-5 text-[#0b0b0b] shadow-[0px_1px_2px_0px_rgba(14,18,27,0.24)] transition-colors hover:bg-[#fafafa]"
        >
          {plan.cta}
        </LeadCTA>
      </div>

      <ul className="flex flex-col gap-4 px-4">
        {plan.features.map((f) => (
          <li key={f} className="flex items-center gap-2">
            <img decoding="async" src={v.check} alt="" className="size-5 shrink-0" />
            <span className="text-[14px] leading-5 text-[#404040]">{f}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function PricingPlans() {
  const [active, setActive] = useState(0);
  const tab = TABS[active];

  // Sliding fill behind the active tab, same measured approach as the AI
  // classroom bar — `background-image` isn't transitionable, so the fill lives
  // on one moving element rather than on each button.
  const tabBarRef = useRef<HTMLDivElement>(null);
  const btnRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [pill, setPill] = useState<{ left: number; width: number; height: number } | null>(null);

  const measurePill = useCallback(() => {
    const btn = btnRefs.current[active];
    if (!btn) return;
    setPill({ left: btn.offsetLeft, width: btn.offsetWidth, height: btn.offsetHeight });
  }, [active]);

  useLayoutEffect(measurePill, [measurePill]);

  useEffect(() => {
    const onResize = () => measurePill();
    window.addEventListener("resize", onResize);
    // webfonts land after first paint and change the button widths
    document.fonts?.ready.then(onResize).catch(() => {});
    return () => window.removeEventListener("resize", onResize);
  }, [measurePill]);

  // keep the active tab in view when the row scrolls horizontally on mobile
  useEffect(() => {
    const bar = tabBarRef.current;
    const btn = btnRefs.current[active];
    if (!bar || !btn || bar.scrollWidth <= bar.clientWidth) return;
    bar.scrollTo({
      left: Math.max(0, btn.offsetLeft - (bar.clientWidth - btn.offsetWidth) / 2),
      behavior: "smooth",
    });
  }, [active]);

  return (
    // No bottom padding: Figma's section (5538:9695, h=1224) ends flush at
    // the board band's bottom strip — the 96px SectionSpacer after it is the
    // whole gap. The old py added 80px more and doubled the junction.
    <section id="pricing" className="relative overflow-hidden bg-[#fcfcfc] pt-12 sm:pt-16 lg:pt-20">
      <GridBackdrop />

      <div className="relative mx-auto flex w-full max-w-[1328px] flex-col items-center px-2 text-center lg:w-[87.8%] lg:px-6">
        <Reveal className="flex max-w-[600px] flex-col items-center gap-5 px-2 pt-8 sm:px-10">
          <SectionEyebrow tone="purple">ChessCurve Launch Offer</SectionEyebrow>
          <div className="flex flex-col items-center gap-4">
            <h2 className="flex flex-col text-[30px] leading-[1.15] sm:text-[40px] lg:text-[48px] lg:leading-[54px]">
              <span className="font-medium tracking-[-1.44px] text-[#0b0b0b]">Your First Move Comes</span>
              <span
                className="bg-[linear-gradient(137deg,#ff8633_0%,#ff6800_100%)] bg-clip-text italic tracking-[-1.44px] text-transparent"
                style={{ fontFamily: "var(--font-dm-serif), Georgia, serif" }}
              >
                with 60% OFF.
              </span>
            </h2>
            <p className="max-w-[300px] text-[14px] leading-6 tracking-[-0.14px] text-[#535353] sm:max-w-none sm:text-[18px] sm:leading-7 sm:tracking-[-0.18px]">
              Limited slots. No payment required to pre-register.
            </p>
          </div>

          {/* FIDE ribbon — Figma "Frame 2147236023" (node 5538:12783): the strip
             spans its row edge to edge and the label sits on ONE line.

             Width: this sits inside the `px-2` Reveal above, so `w-full` is
             100% of a 326px CONTENT box at a 390 viewport, not the 342px column
             — an 8px gap at each pointed end. A negative margin does NOT fix
             that: on a `w-full` item in an `items-center` column, negative
             cross-axis margins only move where the box is centred, they never
             widen the border box. The width has to be stated, so the calc adds
             the parent's 2 x 8px back and centring lets it overhang evenly onto
             the rails. `sm:w-full` hands back to the `sm:px-10` parent, where
             the 414px cap centres it.

             Keep `max-w-[414px]` as a cap, never `w-[414px] max-w-full` — the
             latter does not clamp, which is what made the ribbon spill first
             time round.

             The label is `whitespace-nowrap` at 15px on mobile so it cannot wrap
             inside a fixed-height ribbon. Figma sets 16px text in a 374 ribbon
             (79% of the width); ours is 342 wide, so ~15px keeps that ratio. */}
          <div className="relative mt-1 flex min-h-[49px] w-[calc(100%+16px)] max-w-[414px] items-center justify-center sm:min-h-[54px] sm:w-full">
            <img decoding="async" src="/assets/pricing/ribbon-fide.svg" alt="" aria-hidden className="absolute inset-0 h-full w-full" />
            <p className="relative whitespace-nowrap px-4 text-center text-[15px] font-medium leading-6 tracking-[-0.18px] text-white sm:px-10 sm:text-[18px] sm:leading-7">
              Graduation Outcome = FIDE rated Player
            </p>
          </div>
        </Reveal>

        {/* Figma puts the chessboard on the lower container only (node 5538:9711)
           — the header above it sits on the plain page fill. */}
        <div className="relative mt-14 w-full">
          <ChessBoardBand />
          <Reveal className="relative flex w-full flex-col items-center gap-8 py-14">
          {/* tab switcher */}
          {/* one scrolling row on mobile — wrapping turned the pill capsule
             into a two-row lozenge that ran past the column */}
          <div
            ref={tabBarRef}
            className="no-scrollbar relative flex max-w-full items-center gap-1 overflow-x-auto rounded-[120px] border border-[#e6e6e6] bg-white p-1 drop-shadow-[0px_31px_6px_rgba(0,0,0,0.01),0px_17px_5px_rgba(0,0,0,0.03),0px_8px_4px_rgba(0,0,0,0.04),0px_2px_2px_rgba(0,0,0,0.05)] sm:justify-center sm:overflow-visible"
          >
            {pill && (
              <span
                aria-hidden
                className="pointer-events-none absolute top-1 rounded-[120px] border border-white/[0.12] shadow-[0px_1px_2px_0px_rgba(14,18,27,0.24),0px_0px_0px_1px_#9c33ff] transition-[transform,width] duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
                style={{
                  backgroundImage:
                    "linear-gradient(180deg,rgba(255,255,255,0.2) 0%,rgba(255,255,255,0) 100%),linear-gradient(90deg,#9c33ff,#9c33ff)",
                  width: pill.width,
                  height: pill.height,
                  left: 0,
                  transform: `translate3d(${pill.left}px, 0, 0)`,
                }}
              />
            )}
            {TABS.map((t, i) => (
              <button
                key={t.key}
                ref={(el) => {
                  btnRefs.current[i] = el;
                }}
                type="button"
                onClick={() => setActive(i)}
                className={`relative z-10 shrink-0 whitespace-nowrap rounded-[120px] px-3 py-1.5 text-[14px] font-medium leading-5 transition-colors ${
                  i === active ? "text-white" : "text-[#535353] hover:text-[#0b0b0b]"
                }`}
              >
                {t.label}
              </button>
            ))}

            <img decoding="async"
              src="/assets/pricing/arrow-yearly.svg"
              alt=""
              aria-hidden
              className="pointer-events-none absolute right-[-58px] top-1/2 hidden h-[27px] w-[58px] -translate-y-1/2 lg:block"
              style={{ transform: "rotate(169.88deg) scaleY(-1)" }}
            />
            <p
              className="pointer-events-none absolute right-[-176px] top-1 hidden w-[116px] font-hand text-sm leading-5 lg:block"
              style={{
                transform: "rotate(-2deg)",
                backgroundImage: "linear-gradient(117deg, #ff8633 0%, #ff6800 100%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              Get 60% off on all Plans
            </p>
          </div>

          {/* Figma draws the per-tab blurb in plain black (gray/1000), not the
             orange gradient */}
          <p className="max-w-[520px] text-[16px] leading-5 text-[#0b0b0b]">{tab.blurb}</p>

          <div className="flex w-full flex-wrap items-start justify-center gap-6">
            {tab.plans.map((p) => (
              <PlanCard key={p.name} plan={p} />
            ))}
          </div>

            <p className="max-w-[480px] text-[18px] font-semibold leading-7 tracking-[-0.18px] text-[#0b0b0b]">
              * No Extra Charges
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
