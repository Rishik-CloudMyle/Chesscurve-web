"use client";

import { useState } from "react";
import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";
import SectionEyebrow from "../SectionEyebrow";

/* Figma "Pricing section" redesign (nodes 5416:1841 / 5416:2148 / 5416:2699 /
   5416:3004): eyebrow + two-tone headline + FIDE ribbon, then a chessboard
   band holding a tab switcher (Foundation / Semester 1–2 / 3-4 / 5-6), a
   per-tab blurb and the plan card(s), closing with "* No Extra Charges".
   Foundation shows one blue card; each semester shows Group / Buddy /
   Individual with the semester's 60%-off pricing. */

const FILES = ["A", "B", "C", "D", "E", "F", "G", "H"];
const FILES16 = [...FILES, ...FILES];
const RANKS_L = Array.from({ length: 16 }, (_, i) => (i % 8) + 1);
const RANKS_R = Array.from({ length: 16 }, (_, i) => 8 - (i % 8));

function GridBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-[8px] top-[430px]" aria-hidden>
      <PageGrid chessboard bottomRule />
      <div className="absolute inset-y-0 left-1/2 w-[1280px] -translate-x-1/2 text-[15px] font-medium leading-5 tracking-[-0.15px] text-[#dddddd]">
        <div className="absolute inset-x-0 top-[2px]">
          {FILES16.map((f, i) => (
            <span key={i} className="absolute -translate-x-1/2 text-center" style={{ left: 40 + i * 80, width: 16 }}>{f}</span>
          ))}
        </div>
        <div className="absolute inset-x-0 bottom-[2px]">
          {[...FILES16].reverse().map((f, i) => (
            <span key={i} className="absolute -translate-x-1/2 text-center" style={{ left: 40 + i * 80, width: 16 }}>{f}</span>
          ))}
        </div>
        <div className="absolute left-[-10px] top-0">
          {RANKS_L.map((n, i) => (
            <span key={i} className="absolute -translate-x-1/2 text-center" style={{ top: 30 + i * 80, width: 16 }}>{n}</span>
          ))}
        </div>
        <div className="absolute left-[1290px] top-0">
          {RANKS_R.map((n, i) => (
            <span key={i} className="absolute -translate-x-1/2 text-center" style={{ top: 30 + i * 80, width: 16 }}>{n}</span>
          ))}
        </div>
      </div>
    </div>
  );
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
    blobRot: number;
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
    blob: "/assets/pricing/blob-blue.svg",
    blobRot: -55.56,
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
    blob: "/assets/pricing/blob-pink.svg",
    blobRot: -110.65,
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
    blob: "/assets/pricing/blob-purple.svg",
    blobRot: -135,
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
    blob: "/assets/pricing/blob-orange.svg",
    blobRot: 38.36,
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
  "7 day Money Back Guarantee",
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
    plans: semesterPlans({ g: "₹1,699", gw: "₹4,249", b: "₹2,499", bw: "₹6,249", i: "₹4,099", iw: "₹10,249" }),
  },
  {
    key: "sem34",
    label: "Semester 3-4",
    blurb: "Building strong concepts and a clear path towards FIDE rating.",
    plans: semesterPlans({ g: "₹2,099", gw: "₹5,249", b: "₹2,899", bw: "₹7,249", i: "₹4,599", iw: "₹11,499" }),
  },
  {
    key: "sem56",
    label: "Semester 5-6",
    blurb: "Tournament-focused training for FIDE-rated players and competitive chess.",
    plans: semesterPlans({ g: "₹2,499", gw: "₹6,249", b: "₹3,699", bw: "₹9,249", i: "₹5,099", iw: "₹12,749" }),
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
        <img
          src={v.blob}
          alt=""
          aria-hidden
          className="pointer-events-none absolute right-[-44px] top-[-52px] w-[150px] opacity-60"
          style={{ transform: `rotate(${v.blobRot}deg)` }}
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

        <a
          href="#reserve"
          className="relative flex w-full items-center justify-center rounded-[10px] border border-[#d3d3d3] bg-white px-4 py-2 text-[15px] font-semibold leading-5 text-[#0b0b0b] shadow-[0px_1px_2px_0px_rgba(14,18,27,0.24)] transition-colors hover:bg-[#fafafa]"
        >
          {plan.cta}
        </a>
      </div>

      <ul className="flex flex-col gap-4 px-4">
        {plan.features.map((f) => (
          <li key={f} className="flex items-center gap-2">
            <img src={v.check} alt="" className="size-5 shrink-0" />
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

  return (
    <section id="pricing" className="relative overflow-hidden bg-[#fcfcfc] py-12 sm:py-16 lg:py-20">
      <GridBackdrop />

      <div className="relative mx-auto flex w-[90%] max-w-[1328px] flex-col items-center px-4 text-center sm:px-6">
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
            <p className="text-[18px] leading-7 tracking-[-0.18px] text-[#535353]">
              Limited slots. No payment required to pre-register.
            </p>
          </div>

          {/* FIDE ribbon */}
          <div className="relative mt-1 flex h-[54px] w-[414px] max-w-full items-center justify-center">
            <img src="/assets/pricing/ribbon-fide.svg" alt="" aria-hidden className="absolute inset-0 h-full w-full" />
            <p className="relative text-[16px] font-medium leading-7 tracking-[-0.18px] text-white sm:text-[18px]">
              Graduation Outcome = FIDE rated Player
            </p>
          </div>
        </Reveal>

        <Reveal className="relative mt-14 flex w-full flex-col items-center gap-8">
          {/* tab switcher */}
          <div className="relative inline-flex flex-wrap items-center justify-center gap-1 rounded-[120px] border border-[#e6e6e6] bg-white p-1 drop-shadow-[0px_31px_6px_rgba(0,0,0,0.01),0px_17px_5px_rgba(0,0,0,0.03),0px_8px_4px_rgba(0,0,0,0.04),0px_2px_2px_rgba(0,0,0,0.05)]">
            {TABS.map((t, i) => (
              <button
                key={t.key}
                type="button"
                onClick={() => setActive(i)}
                className={`whitespace-nowrap px-3 py-1.5 text-[14px] font-medium leading-5 transition-colors ${
                  i === active
                    ? "rounded-[120px] border border-white/[0.12] text-white shadow-[0px_1px_2px_0px_rgba(14,18,27,0.24),0px_0px_0px_1px_#9c33ff]"
                    : "rounded-[10px] text-[#535353] hover:text-[#0b0b0b]"
                }`}
                style={
                  i === active
                    ? {
                        backgroundImage:
                          "linear-gradient(180deg,rgba(255,255,255,0.2) 0%,rgba(255,255,255,0) 100%),linear-gradient(90deg,#9c33ff,#9c33ff)",
                      }
                    : undefined
                }
              >
                {t.label}
              </button>
            ))}

            <img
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

          <p className="max-w-[520px] text-[14px] font-medium leading-5 text-[#535353]">{tab.blurb}</p>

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
    </section>
  );
}
