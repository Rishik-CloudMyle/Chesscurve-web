"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Reveal from "@/lib/Reveal";
import WordCycle from "../WordCycle";
import { Container, Eyebrow, PrimaryButton, SecondaryButton } from "../ui";
import MentorModal, { type MentorData } from "../hero/MentorModal";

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
    <span className={className} style={{ display: "inline-block", transform: "rotate(157.34deg)" }}>
      <img
        src="/assets/hero/arrow-curved.svg"
        alt=""
        aria-hidden
        className="block animate-arrow-spin-in animate-arrow-wiggle"
        style={{ width: 92, height: 30 }}
      />
    </span>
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

const MENTOR_DETAILS: Record<string, MentorData> = {
  "Abhijeet Gupta": {
    name: "Abhijeet Gupta",
    title: "Grand Master",
    titleColor: "#ff8633",
    blobColor: "#89f0c7",
    photo: "/assets/hero/modal/abhijeet-photo.png",
    bio: "For over two decades, Abhijeet Gupta hasn't just built champions — he's built the coaches and systems that produce them.",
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
    bio: "For over two decades, Vishal Sareen hasn't just built champions — he's built the coaches and systems that produce them.",
    bullets: [
      { bold: "FIDE Senior Trainer (FST)", text: "" },
      { bold: "20+ years", text: "of Elite Coaching — has guided India's National Cadet, Youth, Sub-Junior, Junior and Women's teams, along with international teams at World and Asian Championships." },
      { bold: "FIDE Trainers' Commission Councillor", text: "" },
      { text: "Chief Curriculum Architect — ChessCurve" },
      {
        bold: "Mentor Behind Champions",
        text: "Has coached players including GM Abhijeet Gupta, GM Parimarjan Negi, GM Sahaj Grover and WGM/IM Tania Sachdev.",
      },
    ],
  },
};

export default function Hero() {
  const [active, setActive] = useState(0);
  const [cycleKey, setCycleKey] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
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

        {/* coach photo — crossfades between slides; click to see mentor detail */}
        <div className="absolute bottom-0 left-1/2 z-10 h-[520px] w-[300px] -translate-x-1/2 md:w-[360px]">
          {COACHES.map((c, i) => (
            <button
              key={c.name}
              aria-label={`View ${c.name}'s profile`}
              onClick={() => setModalOpen(true)}
              className="absolute inset-0 flex cursor-pointer items-end justify-center transition-opacity duration-700 ease-out"
              style={{ opacity: i === active ? 1 : 0, pointerEvents: i === active ? "auto" : "none" }}
            >
              <Image
                src={c.photo}
                alt={c.photoAlt}
                width={1024}
                height={1536}
                className="w-full object-contain transition-transform duration-300 hover:scale-[1.03]"
                priority={i === 0}
              />
            </button>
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
          <CurvedArrow key={cycleKey} className="absolute -left-[109px] top-[21px]" />
          {COACHES.map((c, i) => (
            <button
              key={c.name}
              onClick={() => setModalOpen(true)}
              aria-label={`View ${c.name}'s profile`}
              className="absolute right-0 top-0 flex cursor-pointer flex-col items-start gap-1 transition-all duration-500 ease-out"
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
                className={`whitespace-nowrap rounded-lg rounded-tl-none px-4 py-2 text-base font-bold text-white shadow-md transition-transform hover:scale-105 ${
                  c.tagTone === "purple" ? "bg-purple-bright" : "bg-[#3b82f6]"
                }`}
              >
                {c.name}
              </span>
            </button>
          ))}
          {/* spacer to reserve layout height since siblings are absolutely positioned */}
          <div className="invisible flex flex-col items-start gap-1">
            <span className="rounded-t-lg px-3 py-1 text-[10px] font-bold uppercase tracking-wide">Grand Master</span>
            <span className="rounded-lg px-4 py-2 text-base font-bold">Abhijeet Gupta</span>
          </div>
        </div>

        {/* decorative chess pieces — real flattened Figma exports (pedestal + figure
            composited together). The exported PNGs carry opaque content across their
            full width (not an isolated figure on transparent margins), so any negative
            margin causes visible rectangular overlap between images — that was the bug.
            The real design has the pieces edge-adjacent with a small gap, not overlapping. */}
        <div className="pointer-events-none absolute bottom-0 left-0 z-0 hidden items-end gap-1 pl-4 opacity-95 lg:flex">
          <img src="/assets/hero/pieces/left-a.png" alt="" className="w-[89px]" />
          <img src="/assets/hero/pieces/left-b.png" alt="" className="w-[89px]" />
          <img src="/assets/hero/pieces/left-c.png" alt="" className="w-[89px]" />
        </div>
        <div className="pointer-events-none absolute bottom-0 right-0 z-0 hidden items-end gap-1 pr-4 opacity-95 lg:flex">
          <img src="/assets/hero/pieces/right-f.png" alt="" className="w-[89px]" />
          <img src="/assets/hero/pieces/right-e.png" alt="" className="w-[89px]" />
          <img src="/assets/hero/pieces/right-d.png" alt="" className="w-[89px]" />
        </div>
      </div>

      <MentorModal mentor={modalOpen ? MENTOR_DETAILS[coach.name] : null} onClose={() => setModalOpen(false)} />
    </section>
  );
}
