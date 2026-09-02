"use client";

import { useState } from "react";
import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";
import SectionEyebrow from "../SectionEyebrow";
import { Container } from "../ui";

const BILLING = ["Monthly", "Quarterly", "Yearly"] as const;

const FILES = ["A", "B", "C", "D", "E", "F", "G", "H"];
const FILES16 = [...FILES, ...FILES];
const RANKS_L = Array.from({ length: 16 }, (_, i) => (i % 8) + 1);
const RANKS_R = Array.from({ length: 16 }, (_, i) => 8 - (i % 8));

/* Figma "BG Pattern" (node 891:3624): 80px chessboard + A–H / 1–8 labels +
   rails, behind the billing toggle and plan cards. It starts at section-y 369
   in Figma — i.e. a clear gap below the header text, never under it. */
function GridBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-[8px] top-[369px]" aria-hidden>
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

const PLANS = [
  {
    key: "foundation",
    name: "Foundation Plan",
    tag: "Collaborative learning",
    price: "₹399",
    save: "Save 10%",
    saveClass: "bg-[#1b38f5]",
    checkIcon: "/assets/pricing/check-blue.svg",
    panelClass: "border border-white/[0.12]",
    panelStyle: {
      backgroundImage:
        "linear-gradient(90deg,rgba(255,255,255,0.7) 0%,rgba(255,255,255,0.7) 100%),linear-gradient(90deg,#3a67ff,#3a67ff)",
    },
    textClass: "text-navy",
    features: [
      "Small Batch",
      "2 Live Classes/Week",
      "AI digital classroom",
      "Chess Fundamentals",
      "Homework Assessments",
      "Signed Certificate by GM",
      "Parent Progress Reports",
    ],
    cta: "Choose plan",
  },
  {
    key: "group",
    name: "Group Plan",
    tag: "Collaborative learning",
    price: "₹1,999",
    save: "Save 10%",
    saveClass: "bg-[#ec1380]",
    checkIcon: "/assets/pricing/check-pink.svg",
    panelClass: "bg-[#ffcbec] border border-white/[0.12]",
    panelStyle: undefined,
    textClass: "text-navy",
    features: [
      "Small Interactive Batches",
      "2 Live Classes/Week",
      "AI Digital Classroom",
      "Semester Curriculum",
      "Parent Progress Reports",
      "Graduation Ceremony",
      "7 day Money Back Guarantee",
    ],
    cta: "Choose group plan",
  },
  {
    key: "buddy",
    name: "Buddy Plan",
    tag: "Learn together. Grow together.",
    price: "₹3,499",
    save: "Save 10%",
    saveClass: "bg-[#9c33ff]",
    checkIcon: "/assets/pricing/check-purple.svg",
    panelClass: "bg-[#e6d0ff] border border-white/[0.12]",
    panelStyle: undefined,
    textClass: "text-navy",
    features: [
      "Everything in Group +",
      "Learn with Friend or Sibling",
      "2 Live Classes/Week",
      "Monthly Parent–Mentor Meetings",
      "Dedicated Relationship Manager",
      "Graduation Pathway",
      "14 day Money Back Guarantee",
    ],
    cta: "Choose buddy plan",
  },
  {
    key: "individual",
    name: "Individual Plan",
    tag: "Fastest, most personal path",
    price: "₹4,999",
    save: "Save 10%",
    saveClass: "bg-[#0b0b0b]",
    checkIcon: "/assets/pricing/check-orange.svg",
    panelClass:
      "border border-white/[0.12] shadow-[0px_1px_2px_0px_rgba(14,18,27,0.24),0px_0px_0px_1px_#f97316]",
    panelStyle: {
      backgroundImage:
        "linear-gradient(180deg,rgba(255,255,255,0.2) 0%,rgba(255,255,255,0) 100%),linear-gradient(90deg,#ff6800,#ff6800)",
    },
    textClass: "text-white",
    features: [
      "Everything in Buddy +",
      "1-on-1 Live Coaching",
      "2 Live Classes/Week",
      "Personalised Learning Plan",
      "Dedicated Relationship Manager",
      "Graduation Ceremony",
      "14 day Money Back Guarantee",
    ],
    cta: "Choose individual plan",
    recommended: true,
  },
];

function PanelDecoration({ variant }: { variant: "foundation" | "group" | "buddy" | "individual" }) {
  if (variant === "foundation") {
    return (
      <div
        className="pointer-events-none absolute flex items-center justify-center"
        style={{ left: 185, top: -54, width: 209, height: 210 }}
      >
        <img
          src="/assets/pricing/blob-blue.svg"
          alt=""
          className="opacity-50"
          style={{ width: 153, height: 148, transform: "rotate(-55.56deg)" }}
        />
      </div>
    );
  }
  if (variant === "group") {
    return (
      <div
        className="pointer-events-none absolute flex items-center justify-center"
        style={{ right: -78, top: -56, width: 204, height: 195.5 }}
      >
        <img
          src="/assets/pricing/blob-pink.svg"
          alt=""
          className="opacity-50"
          style={{ width: 148, height: 162, transform: "rotate(-110.65deg)" }}
        />
      </div>
    );
  }
  if (variant === "buddy") {
    return (
      <div
        className="pointer-events-none absolute flex items-center justify-center"
        style={{ left: 226, top: -107, width: 303, height: 303 }}
      >
        <img
          src="/assets/pricing/blob-purple.svg"
          alt=""
          style={{ width: 213, height: 216, transform: "rotate(-135deg)" }}
        />
      </div>
    );
  }
  return (
    <div
      className="pointer-events-none absolute flex items-center justify-center"
      style={{ left: 252, top: -87, width: 228, height: 229 }}
    >
      <img
        src="/assets/pricing/blob-orange.svg"
        alt=""
        className="opacity-50"
        style={{ width: 161, height: 165, transform: "rotate(38.36deg)" }}
      />
    </div>
  );
}

export default function PricingPlans() {
  const [billing, setBilling] = useState<(typeof BILLING)[number]>("Monthly");

  return (
    <section id="pricing" className="relative overflow-hidden bg-[#fcfcfc] py-12 sm:py-16 lg:py-20">
      <GridBackdrop />
      <Container className="relative flex flex-col items-center text-center">
        <Reveal className="flex max-w-[540px] flex-col items-center gap-5 px-2 sm:px-10">
          <SectionEyebrow tone="purple">ChessCurve Launch Offer</SectionEyebrow>
          <div className="flex flex-col items-center gap-4">
            <h2 className="flex flex-col text-[30px] leading-[1.15] sm:text-[40px] lg:text-[48px] lg:leading-[1.1]">
              <span className="font-medium tracking-[-1.44px] text-[#00063d]">Your First Move Comes</span>
              <span
                className="bg-[linear-gradient(107deg,#ff8633_5%,#ff6800_96%)] bg-clip-text italic tracking-[-0.96px] text-transparent"
                style={{ fontFamily: "var(--font-dm-serif), Georgia, serif" }}
              >
                with 60% OFF.
              </span>
            </h2>
            <p className="text-[18px] leading-7 tracking-[-0.18px] text-[#4d5177]">
              Limited slots. No payment required to pre-register.
            </p>
          </div>
        </Reveal>

        <Reveal className="relative mt-12 inline-flex items-center gap-2 rounded-[120px] border border-[#e5e5e5] bg-white p-1 drop-shadow-[0px_48px_6.5px_rgba(0,0,0,0),0px_31px_6px_rgba(0,0,0,0.01),0px_17px_5px_rgba(0,0,0,0.03),0px_8px_4px_rgba(0,0,0,0.04),0px_2px_2px_rgba(0,0,0,0.05)] sm:mt-[104px]">
          {BILLING.map((b) => (
            <button
              key={b}
              type="button"
              onClick={() => setBilling(b)}
              className={`px-3 py-1.5 text-[14px] font-medium leading-5 transition-colors ${
                billing === b
                  ? "rounded-[120px] border border-white/[0.12] text-white shadow-[0px_1px_2px_0px_rgba(14,18,27,0.24),0px_0px_0px_1px_#9c33ff]"
                  : "rounded-[10px] text-[#80839e] hover:text-[#00063d]"
              }`}
              style={
                billing === b
                  ? {
                      backgroundImage:
                        "linear-gradient(180deg,rgba(255,255,255,0.2) 0%,rgba(255,255,255,0) 100%),linear-gradient(90deg,#9c33ff,#9c33ff)",
                    }
                  : undefined
              }
            >
              {b}
            </button>
          ))}

          <div
            className="pointer-events-none absolute"
            style={{ right: -63, top: "50%", width: 58, height: 27, transform: "translateY(-55%)" }}
          >
            <img
              src="/assets/pricing/arrow-yearly.svg"
              alt=""
              className="h-full w-full"
              style={{ transform: "rotate(169.88deg) scaleY(-1)" }}
            />
          </div>
          <p
            className="pointer-events-none absolute font-hand text-sm leading-[1.2]"
            style={{
              right: -178,
              top: 8,
              width: 116,
              transform: "rotate(-2deg)",
              backgroundImage: "linear-gradient(96.6deg, rgb(255, 134, 51) 5.3%, rgb(255, 104, 0) 96.27%)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            Get 20% off yearly
          </p>
        </Reveal>

        <Reveal stagger className="mt-8 grid w-full gap-6 md:grid-cols-2 lg:grid-cols-4">
          {PLANS.map((p) => (
            <div
              key={p.key}
              className="relative flex h-full flex-col gap-5 rounded-[16px] border border-[#e5e6ec] bg-white px-1 pb-5 pt-1 text-left"
            >
              {p.recommended && (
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

              <div
                className={`relative flex flex-col gap-5 overflow-hidden rounded-xl p-5 ${p.panelClass}`}
                style={p.panelStyle}
              >
                <PanelDecoration variant={p.key as "foundation" | "group" | "buddy" | "individual"} />
                <div className="flex flex-col gap-1">
                  <p className={`text-lg font-semibold leading-7 tracking-[-0.54px] ${p.textClass}`}>{p.name}</p>
                  <p className={`text-sm leading-5 tracking-[-0.14px] ${p.recommended ? "text-white/80" : "text-ink-soft"}`}>
                    {p.tag}
                  </p>
                </div>
                <div className="flex flex-col items-start gap-2">
                  <div className="flex items-end gap-1">
                    <span className={`text-[32px] font-medium leading-[1.1] tracking-[-0.96px] ${p.textClass}`}>
                      {p.price}
                    </span>
                    <span
                      className={`pb-1 text-sm leading-5 tracking-[-0.14px] ${
                        p.recommended ? "text-white/70" : "text-[#404040]"
                      }`}
                    >
                      /month
                    </span>
                  </div>
                  <span
                    className={`rounded-[120px] border border-white/[0.12] px-1.5 py-1 text-[12px] font-medium uppercase leading-3 tracking-[0.48px] text-white shadow-[0px_1px_2px_0px_rgba(14,18,27,0.24)] ${p.saveClass}`}
                  >
                    {p.save}
                  </span>
                </div>
                <a
                  href="#final-cta"
                  className="flex w-full items-center justify-center rounded-[10px] border border-[#cccdd8] bg-gradient-to-b from-white/20 to-transparent bg-white px-4 py-2.5 text-[15px] font-semibold text-navy shadow-[0_1px_2px_0_rgba(14,18,27,0.24)] transition-colors hover:bg-paper-muted"
                >
                  {p.cta}
                </a>
              </div>

              <ul className="flex flex-col gap-4 px-4">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <img src={p.checkIcon} alt="" className="size-5 shrink-0" />
                    <span className="text-[14px] leading-5 tracking-[-0.14px] text-[#404040]">{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
