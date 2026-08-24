"use client";

import { useState } from "react";
import Reveal from "@/lib/Reveal";
import { Container, Heading } from "../ui";

const BILLING = ["Monthly", "Quarterly", "Yearly"] as const;

const PLANS = [
  {
    key: "group",
    name: "Group Plan",
    tag: "Collaborative learning",
    price: "₹1,999",
    was: "₹2,400",
    checkIcon: "/assets/pricing/check-pink.svg",
    panelClass: "bg-[#fce4f0]",
    panelStyle: undefined,
    textClass: "text-navy",
    features: [
      "Small Interactive Batches",
      "AI Digital Classroom",
      "Semester Curriculum",
      "Homework & Assessments",
      "Parent Progress Reports",
      "Graduation Ceremony",
    ],
    cta: "Choose group plan",
  },
  {
    key: "buddy",
    name: "Buddy Plan",
    tag: "Learn together. Grow together.",
    price: "₹3,499",
    was: "₹3750",
    checkIcon: "/assets/pricing/check-purple.svg",
    panelClass: "bg-purple-soft",
    panelStyle: undefined,
    textClass: "text-navy",
    features: [
      "Learn with Friend or Sibling",
      "Everything in Group +",
      "Monthly Parent–Mentor Meetings",
      "Dedicated Relationship Manager",
      "Graduation Pathway",
    ],
    cta: "Choose buddy plan",
  },
  {
    key: "individual",
    name: "Individual Plan",
    tag: "Fastest, most personal path",
    price: "₹4,999",
    was: "₹5,500",
    checkIcon: "/assets/pricing/check-orange.svg",
    panelClass: "",
    panelStyle: {
      backgroundImage: "linear-gradient(93.29deg, rgb(255, 134, 51) 5.3%, rgb(255, 104, 0) 96.27%)",
    },
    textClass: "text-white",
    features: [
      "1-on-1 Live Coaching",
      "Personalised Learning Plan",
      "Everything in Buddy +",
      "Dedicated Relationship Manager",
      "Graduation Ceremony",
    ],
    cta: "Choose individual plan",
    recommended: true,
  },
];

function PanelDecoration({ variant }: { variant: "group" | "buddy" | "individual" }) {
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
    <section id="pricing" className="bg-white py-20">
      <Container className="flex flex-col items-center text-center">
        <Reveal className="flex max-w-[540px] flex-col items-center gap-5">
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white py-1.5 pl-1.5 pr-4 shadow-sm">
            <img src="/assets/pricing/graduation-cap.png" alt="" className="h-6 w-6" />
            <span className="text-[15px] text-navy">Our pricing</span>
          </span>
          <Heading className="!leading-[1.1] !tracking-[-1.44px]">
            World-class chess education. <em>Surprisingly affordable.</em>
          </Heading>
          <p className="text-lg leading-[28px] tracking-[-0.18px] text-ink-soft">
            Premium coaching, advanced technology, and a structured graduation system — at a
            price every family can access.
          </p>
        </Reveal>

        <Reveal className="relative mt-12 inline-flex items-center gap-1 rounded-full border border-[#e5e5e5] bg-white p-1 shadow-sm">
          {BILLING.map((b) => (
            <button
              key={b}
              onClick={() => setBilling(b)}
              className={`rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
                billing === b
                  ? "bg-[#9c33ff] text-white shadow-[0_1px_2px_0_rgba(14,18,27,0.24),0_0_0_1px_#9c33ff]"
                  : "text-[#80839e] hover:text-navy"
              }`}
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

        <Reveal stagger className="mt-16 grid w-full gap-6 md:grid-cols-3">
          {PLANS.map((p) => (
            <div
              key={p.key}
              className={`relative flex flex-col rounded-2xl border p-1 text-left ${
                p.recommended ? "border-[#ff7414]" : "border-[#e5e6ec]"
              } bg-white`}
            >
              {p.recommended && (
                <span className="absolute -top-[21px] right-4 rounded-t-xl bg-[#1a1a1a] px-2 py-1.5 text-[10px] font-semibold tracking-[-0.3px] text-white shadow-[0_1px_2px_0_rgba(14,18,27,0.24)]">
                  RECOMMENDED
                </span>
              )}

              <div
                className={`relative flex flex-col gap-5 overflow-hidden rounded-xl p-5 ${p.panelClass}`}
                style={p.panelStyle}
              >
                <PanelDecoration variant={p.key as "group" | "buddy" | "individual"} />
                <div className="flex flex-col gap-1">
                  <p className={`text-lg font-semibold leading-7 tracking-[-0.54px] ${p.textClass}`}>{p.name}</p>
                  <p className={`text-sm leading-5 tracking-[-0.14px] ${p.recommended ? "text-white/70" : "text-ink-soft"}`}>
                    {p.tag}
                  </p>
                </div>
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <span className={`text-[32px] font-medium leading-[1.1] tracking-[-0.96px] ${p.textClass}`}>
                      {p.price}
                    </span>
                    <span
                      className={`text-lg leading-5 tracking-[-0.18px] line-through ${
                        p.recommended ? "text-white/70" : "text-[#80839e]"
                      }`}
                    >
                      {p.was}
                    </span>
                  </div>
                  <p className={`text-sm leading-5 tracking-[-0.14px] ${p.recommended ? "text-white/70" : "text-[#80839e]"}`}>
                    /month
                  </p>
                </div>
                <a
                  href="#final-cta"
                  className="flex w-full items-center justify-center rounded-[10px] border border-[#cccdd8] bg-gradient-to-b from-white/20 to-transparent bg-white px-4 py-2.5 text-[15px] font-semibold text-navy shadow-[0_1px_2px_0_rgba(14,18,27,0.24)] transition-colors hover:bg-paper-muted"
                >
                  {p.cta}
                </a>
              </div>

              <ul className="flex flex-col gap-4 px-4 py-5">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <img src={p.checkIcon} alt="" className="mt-0.5 h-5 w-5 shrink-0" />
                    <span className="text-sm leading-5 tracking-[-0.14px] text-ink-soft">{f}</span>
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
