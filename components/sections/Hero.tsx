"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Reveal from "@/lib/Reveal";
import WordCycle from "../WordCycle";
import { Container, Eyebrow, PrimaryButton, SecondaryButton } from "../ui";

const SLIDE_MS = 5000;

type IconKind = "medal" | "trophy" | "crown" | "shield";
type Tone = "orange" | "blue" | "pink";

const TONE_BG: Record<Tone, string> = {
  orange: "bg-orange",
  blue: "bg-[#3b82f6]",
  pink: "bg-[#ec4899]",
};

function BadgeIcon({ icon, tone }: { icon: IconKind; tone: Tone }) {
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
      <path
        d="M4 18h16l1-9-5 3-4-6-4 6-5-3z"
        fill="white"
        fillOpacity="0.92"
        stroke="white"
        strokeWidth="0.5"
      />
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
    <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${TONE_BG[tone]}`}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        {paths[icon]}
      </svg>
    </div>
  );
}

function CurvedArrow({ className = "" }: { className?: string }) {
  return (
    <svg
      width="72" height="56" viewBox="0 0 72 56" fill="none"
      className={className}
      aria-hidden
    >
      <path
        d="M64 6C46 4 22 14 10 40"
        stroke="#211d2e" strokeWidth="2" strokeLinecap="round" strokeDasharray="1 7"
      />
      <path d="M4 44l6 8 8-4" stroke="#211d2e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
}

type CoachSlide = {
  name: string;
  role: string;
  tagTone: "purple" | "blue";
  photo: string;
  photoAlt: string;
  blob: string;
  badges: { icon: IconKind; tone: Tone; title: string; subtitle?: string }[];
};

const COACHES: CoachSlide[] = [
  {
    name: "Abhijeet Gupta",
    role: "Grand Master",
    tagTone: "purple",
    photo: "/assets/hero/founder-abhijeet-gupta.png",
    photoAlt: "GM Abhijeet Gupta, ChessCurve founder",
    blob: "bg-mint/70",
    badges: [
      { icon: "medal", tone: "orange", title: "World Junior Champion" },
      { icon: "trophy", tone: "blue", title: "Arjuna Award", subtitle: "India's 2nd Highest Sporting Honour" },
    ],
  },
  {
    name: "Vishal Sareen",
    role: "International Master",
    tagTone: "blue",
    photo: "/assets/hero/founder-vishal-sareen.png",
    photoAlt: "IM Vishal Sareen, ChessCurve Chief Curriculum Architect",
    blob: "bg-purple-bright/35",
    badges: [
      { icon: "crown", tone: "orange", title: "GrandMaster Maker" },
      { icon: "shield", tone: "pink", title: "20+ years", subtitle: "Coaching experience" },
    ],
  },
];

export default function Hero() {
  const [active, setActive] = useState(0);
  const [cycleKey, setCycleKey] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setActive((v) => (v + 1) % COACHES.length);
      setCycleKey((k) => k + 1);
    }, SLIDE_MS);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  function goTo(i: number) {
    if (i === active) return;
    setActive(i);
    setCycleKey((k) => k + 1);
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setActive((v) => (v + 1) % COACHES.length);
      setCycleKey((k) => k + 1);
    }, SLIDE_MS);
  }

  const coach = COACHES[active];

  return (
    <section id="top" className="relative overflow-hidden bg-white pt-20 pb-0">
      <Container className="flex flex-col items-center text-center">
        <Reveal>
          <Eyebrow>
            <span className="rounded-full bg-purple-bright px-2 py-0.5 text-[10px] font-bold text-white">New</span>
            The world&apos;s first digital chess university
          </Eyebrow>
        </Reveal>

        <Reveal delay={0.08}>
          <h1 className="balance mt-6 font-display text-[clamp(36px,6vw,58px)] font-bold leading-[1.08] tracking-tight text-ink">
            From your first move
            <br />
            to <WordCycle />
          </h1>
        </Reveal>

        <Reveal delay={0.16}>
          <p className="balance mx-auto mt-5 max-w-xl text-[17px] leading-relaxed text-ink-soft">
            World&apos;s first structured, semester-based chess program. Learn step by step with
            expert FIDE coaches, smart technology, and measurable progress.
          </p>
        </Reveal>

        <Reveal delay={0.24} className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <PrimaryButton href="#final-cta">Book a free Demo</PrimaryButton>
          <SecondaryButton href="#journey">View Graduation Path</SecondaryButton>
        </Reveal>

        {/* coach tabs — icon + name, with a 5s auto-advance fill indicator */}
        <div className="mt-8 flex items-center justify-center gap-3">
          {COACHES.map((c, i) => {
            const isActive = i === active;
            return (
              <button
                key={c.name}
                onClick={() => goTo(i)}
                aria-pressed={isActive}
                aria-label={`Show ${c.name}`}
                className={`group relative flex items-center gap-2.5 overflow-hidden rounded-full border px-3.5 py-2 text-left transition-colors ${
                  isActive ? "border-orange bg-white shadow-md" : "border-line bg-paper-muted hover:border-line-strong"
                }`}
              >
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-white ${
                    c.tagTone === "purple" ? "bg-purple-bright" : "bg-[#3b82f6]"
                  }`}
                >
                  {c.name.split(" ").map((n) => n[0]).join("")}
                </span>
                <span className="pr-1">
                  <span className="block text-xs font-bold leading-tight text-ink">{c.name}</span>
                  <span className="block text-[10px] leading-tight text-ink-faint">{c.role}</span>
                </span>
                {isActive && (
                  <span className="absolute inset-x-0 bottom-0 h-[3px] bg-line/60">
                    <span
                      key={cycleKey}
                      className="block h-full bg-orange"
                      style={{ animation: `fill-tab ${SLIDE_MS}ms linear forwards` }}
                    />
                  </span>
                )}
              </button>
            );
          })}
        </div>
        <style>{`
          @keyframes fill-tab {
            from { width: 0%; }
            to { width: 100%; }
          }
        `}</style>
      </Container>

      {/* chessboard stage */}
      <div className="relative mt-14 h-[560px] w-full overflow-hidden md:h-[620px]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(45deg, #f3f1ea 25%, transparent 25%), linear-gradient(-45deg, #f3f1ea 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #f3f1ea 75%), linear-gradient(-45deg, transparent 75%, #f3f1ea 75%)",
            backgroundSize: "72px 72px",
            backgroundPosition: "0 0, 0 36px, 36px -36px, -36px 0px",
            maskImage: "linear-gradient(to bottom, black 55%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to bottom, black 55%, transparent 100%)",
          }}
        />

        {/* blob behind the coach photo — color crossfades per slide */}
        <div className="absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[2px]">
          {COACHES.map((c, i) => (
            <div
              key={c.name}
              className={`absolute inset-0 rounded-full transition-opacity duration-700 ease-out ${c.blob}`}
              style={{ opacity: i === active ? 1 : 0 }}
            />
          ))}
        </div>

        <a
          href="#faculty"
          className="absolute right-6 top-6 z-20 hidden rounded-xl border border-line bg-white px-4 py-2 text-sm font-semibold text-ink shadow-sm md:inline-flex"
        >
          Know More
        </a>

        {/* coach photo — crossfades between slides */}
        <div className="absolute bottom-0 left-1/2 z-10 h-[520px] w-[300px] -translate-x-1/2 md:w-[360px]">
          {COACHES.map((c, i) => (
            <div
              key={c.name}
              className="absolute inset-0 flex items-end justify-center transition-opacity duration-700 ease-out"
              style={{ opacity: i === active ? 1 : 0 }}
            >
              <Image
                src={c.photo}
                alt={c.photoAlt}
                width={1024}
                height={1536}
                className="w-full object-contain"
                priority={i === 0}
              />
            </div>
          ))}
        </div>

        {/* credential badges — crossfade */}
        <div className="absolute left-4 top-[22%] z-20 hidden w-60 flex-col gap-3 sm:flex md:left-[7%]">
          {COACHES.map((c, i) => (
            <div
              key={c.name}
              className="absolute inset-x-0 top-0 flex flex-col gap-3 transition-all duration-500 ease-out"
              style={{
                opacity: i === active ? 1 : 0,
                transform: i === active ? "translateY(0)" : "translateY(-12px)",
                pointerEvents: i === active ? "auto" : "none",
              }}
            >
              {c.badges.map((b) => (
                <div key={b.title} className="flex items-center gap-3 rounded-2xl border border-line bg-white p-3 shadow-lg">
                  <BadgeIcon icon={b.icon} tone={b.tone} />
                  <div className="text-left">
                    <p className="text-sm font-bold leading-tight text-ink">{b.title}</p>
                    {b.subtitle && <p className="text-xs text-ink-faint">{b.subtitle}</p>}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* name tag + rotating connector arrow — crossfade, arrow replays on each change */}
        <div className="absolute right-4 top-[30%] z-20 hidden sm:block md:right-[9%]">
          <CurvedArrow key={cycleKey} className="animate-arrow-spin-in animate-arrow-wiggle absolute -left-16 -top-2 text-ink" />
          {COACHES.map((c, i) => (
            <div
              key={c.name}
              className="absolute right-0 top-0 flex flex-col items-start gap-1 transition-all duration-500 ease-out"
              style={{
                opacity: i === active ? 1 : 0,
                transform: i === active ? "translateY(0)" : "translateY(10px)",
                pointerEvents: i === active ? "auto" : "none",
              }}
            >
              <span
                className={`whitespace-nowrap rounded-t-lg px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-white ${
                  c.tagTone === "purple" ? "bg-purple" : "bg-[#1d4ed8]"
                }`}
              >
                {c.role}
              </span>
              <span
                className={`whitespace-nowrap rounded-lg rounded-tl-none px-4 py-2 text-base font-bold text-white shadow-md ${
                  c.tagTone === "purple" ? "bg-purple-bright" : "bg-[#3b82f6]"
                }`}
              >
                {c.name}
              </span>
            </div>
          ))}
          {/* spacer to reserve layout height since siblings are absolutely positioned */}
          <div className="invisible flex flex-col items-start gap-1">
            <span className="rounded-t-lg px-3 py-1 text-[10px] font-bold uppercase tracking-wide">Grand Master</span>
            <span className="rounded-lg px-4 py-2 text-base font-bold">Abhijeet Gupta</span>
          </div>
        </div>

        {/* decorative flat chess pieces, real Figma-exported illustrations */}
        <div className="pointer-events-none absolute bottom-0 left-0 z-0 hidden items-end gap-2 pl-4 opacity-95 lg:flex">
          <img src="/assets/hero/piece-1.svg" alt="" className="h-[150px] w-auto translate-y-2" />
          <img src="/assets/hero/piece-2.svg" alt="" className="h-[185px] w-auto" />
          <img src="/assets/hero/piece-3.svg" alt="" className="h-[178px] w-auto translate-y-1" />
        </div>
        <div className="pointer-events-none absolute bottom-0 right-0 z-0 hidden items-end gap-2 pr-4 opacity-95 lg:flex">
          <img src="/assets/hero/piece-4.svg" alt="" className="h-[115px] w-auto translate-y-3" />
          <img src="/assets/hero/piece-5.svg" alt="" className="h-[135px] w-auto translate-y-1" />
          <img src="/assets/hero/piece-6.svg" alt="" className="h-[132px] w-auto" />
        </div>
      </div>
    </section>
  );
}
