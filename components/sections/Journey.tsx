"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import Reveal from "@/lib/Reveal";
import JourneyWalker from "../journey/JourneyWalker";
import { useJourneyAudio, type JourneyAudioApi } from "@/lib/journeyAudio";
import { JOURNEY_MILESTONES, JOURNEY_ARCH } from "@/lib/journeyMilestones";
import { buildJourneyPath, type PathPoint } from "@/lib/journeyPath";
import {
  ROAD_CENTERLINE,
  ROAD_TILE_HEIGHT,
  ROAD_TILE_WIDTH,
} from "@/lib/journeyRoadCurve";

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin, ScrollToPlugin);

/* ---------------------------------------------------------------------------
 * Geometry
 *  - Layout / header / chessboard backdrop: Figma node 1118:3103.
 *  - Road, gate, walking boy, 8 milestone scenes, 8 flag markers: the
 *    per-layer roadmap components in the main site file
 *    (qqTjYKoG3bSrRly3ckbpaT, node 5172:3960). The "path" layer is a single
 *    continuous road for the whole journey, so it is NOT tiled.
 * ------------------------------------------------------------------------- */

/** Content column width from the Figma frame ("Verticle lines" span). */
const COL_WIDTH = 1280;
/** Faint chessboard square size from the Figma "Ches Pattern" plates. */
const SQUARE = 80;
/** The road strip is shown at its native trimmed pixel size — one pass. */
const ROAD_WIDTH = ROAD_TILE_WIDTH;
const ROAD_TILE_REPEATS = 1;
const ROAD_HEIGHT = ROAD_TILE_HEIGHT * ROAD_TILE_REPEATS;
const CARD_LEAD = 0.02;
const REVEAL_SPAN = 0.08;
/** Steps the boy takes across the whole journey — drives the procedural gait. */
const GAIT_STEPS = 46;
/** Interactive stops: the boy halts at each milestone while its line plays,
 *  then the scroll is released. Fast scrolling is caught at the next stop
 *  instead of blowing past it. */
const SCRUB = 0.55;
const HOLD_MAX_MS = 9000;
const HOLD_TAIL_MS = 700; // pause after the voice line before releasing
const ESCAPE_DELTA = 480; // wheel px during a hold that skips it early
const BIG_JUMP = 0.14; // realP delta that counts as a fling (snap to nearest, not first)
/** Approx height of the sticky navbar, so pinned content never renders under it. */
const NAV_OFFSET = 96;
/** Empty chessboard runway above / below the painted path, so the camera can
 *  always keep the boy parked at a comfortable height (clear of the navbar)
 *  from the very first milestone through the last. */
const LEAD = 200;
const TRAIL = 720;
const STAGE_HEIGHT = ROAD_HEIGHT + LEAD + TRAIL;
/** Where the boy sits within the visible viewport area (0 = under navbar,
 *  1 = bottom of screen). Camera pans the road to hold him here. */
const FOLLOW_FRAC = 0.35;

/** Chessboard, 80px squares — matches the "BG Pattern" layer (#fff / #f5f5f5). */
const CHESS_PATTERN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Crect width='80' height='80' fill='%23f5f5f5'/%3E%3Crect x='80' y='80' width='80' height='80' fill='%23f5f5f5'/%3E%3C/svg%3E\")";

const FILES = ["A", "B", "C", "D", "E", "F", "G", "H"] as const;
/** Rank rows rendered down each edge of the fixed board frame — enough to
 *  cover any desktop viewport height (16 * 80px = 1280px). */
const RANK_ROWS = 16;

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v));
}

/** The real road center-x at a given absolute y, read from the extracted centerline (tiled). */
function roadXAt(y: number): number {
  const localY = ((y % ROAD_TILE_HEIGHT) + ROAD_TILE_HEIGHT) % ROAD_TILE_HEIGHT;
  const idx = localY / 10;
  const i0 = Math.min(Math.floor(idx), ROAD_CENTERLINE.length - 2);
  const i1 = i0 + 1;
  const t = idx - i0;
  const [x0] = ROAD_CENTERLINE[i0];
  const [x1] = ROAD_CENTERLINE[i1];
  return x0 + (x1 - x0) * t;
}

// Dense polyline through the real, pixel-extracted road curve — repeated
// ROAD_TILE_REPEATS times to cover the full pinned scroll distance — so the
// walker and the visible SVG stroke both trace the actual painted road.
const FULL_CENTERLINE: PathPoint[] = [];
for (let tile = 0; tile < ROAD_TILE_REPEATS; tile++) {
  for (let i = 0; i < ROAD_CENTERLINE.length; i += 2) {
    const [x, y] = ROAD_CENTERLINE[i];
    FULL_CENTERLINE.push({ x, y: y + tile * ROAD_TILE_HEIGHT });
  }
}

const { d: PATH_D, pointT: PATH_T } = buildJourneyPath(FULL_CENTERLINE);

function tAtY(absY: number): number {
  let closest = 0;
  let bestDist = Infinity;
  for (let i = 0; i < FULL_CENTERLINE.length; i++) {
    const dist = Math.abs(FULL_CENTERLINE[i].y - absY);
    if (dist < bestDist) {
      bestDist = dist;
      closest = i;
    }
  }
  return PATH_T[closest];
}

const RESOLVED_MILESTONES = JOURNEY_MILESTONES.map((m) => {
  const absY = m.y * ROAD_HEIGHT;
  const x = roadXAt(absY);
  return {
    ...m,
    absY,
    x,
    side: (x < ROAD_WIDTH / 2 ? "right" : "left") as "left" | "right",
    t: tAtY(absY),
  };
});

const ARCH_ABS_Y = JOURNEY_ARCH.y * ROAD_HEIGHT;
const ARCH_T = tAtY(ARCH_ABS_Y);
const MILESTONE_T = RESOLVED_MILESTONES.map((m) => m.t);
/** Horizontal offset (px) of the road's opening from the centre of the road
 *  strip — so the fixed gateway can sit exactly over where the path begins
 *  rather than dead-centre (Figma node 1118:3103 has the gate framing the
 *  path mouth). */
const ARCH_OFFSET_X = roadXAt(0) - ROAD_WIDTH / 2;

/* ---------------------------------------------------------------------------
 * Header — Figma "Content Box" (1118:3181)
 * ------------------------------------------------------------------------- */

function Header() {
  return (
    <Reveal className="mx-auto flex max-w-[768px] flex-col items-center gap-5 px-10 text-center">
      <span className="inline-flex items-center gap-2 rounded-[120px] border border-[#e5e5e5] bg-white py-1.5 pl-1.5 pr-4 drop-shadow-[0px_48px_6.5px_rgba(0,0,0,0),0px_31px_6px_rgba(0,0,0,0.01),0px_17px_5px_rgba(0,0,0,0.03),0px_8px_4px_rgba(0,0,0,0.04),0px_2px_2px_rgba(0,0,0,0.05)]">
        <img
          src="/assets/journey/graduation-cap.png"
          alt=""
          className="size-6 object-contain"
        />
        <span className="text-[15px] leading-5 text-[#00063d]">
          Student learning journey
        </span>
      </span>

      <div className="flex flex-col items-center gap-4">
        <h2 className="flex flex-col text-[48px] leading-[1.1]">
          <span className="font-medium tracking-[-1.44px] text-[#00063d]">
            Learn with purpose.
          </span>
          <span
            className="bg-[linear-gradient(105.23deg,#ff8633_5%,#ff6800_96%)] bg-clip-text italic tracking-[-0.96px] text-transparent"
            style={{ fontFamily: "var(--font-dm-serif), Georgia, serif" }}
          >
            Graduate with pride.
          </span>
        </h2>
        <p className="text-[18px] leading-7 tracking-[-0.18px] text-[#4d5177]">
          One journey. Eight milestones. A lifetime of learning.
        </p>
      </div>
    </Reveal>
  );
}

/* ---------------------------------------------------------------------------
 * Faint chessboard + coordinate labels — Figma "BG Pattern" / "Text" layers
 * ------------------------------------------------------------------------- */

/** Faint 80px chessboard texture that scrolls with the road. */
function BoardBackdrop() {
  return (
    <div
      className="pointer-events-none absolute inset-0 border-x border-[#e5e5e5]"
      aria-hidden
    >
      <div
        className="absolute inset-0"
        style={{
          backgroundColor: "#ffffff",
          backgroundImage: CHESS_PATTERN,
          backgroundSize: `${SQUARE * 2}px ${SQUARE * 2}px`,
        }}
      />
    </div>
  );
}

/* ---------------------------------------------------------------------------
 * Fixed coordinate frame — Figma "Text" layer (A–H top & bottom, 1–8 down
 * both edges, #dddddd, 80px grid). Anchored to the viewport so nothing is
 * ever clipped; the rank column is phase-locked to the scrolling board via
 * `rankRef` so the numbers track the checker rows.
 * ------------------------------------------------------------------------- */

function BoardFrame({ rankRef }: { rankRef: RefObject<HTMLDivElement | null> }) {
  const cols = [...FILES, ...FILES]; // A–H twice across the 1280 column
  return (
    <div
      className="pointer-events-none absolute left-1/2 z-0 -translate-x-1/2"
      style={{ width: COL_WIDTH, top: NAV_OFFSET, bottom: 0 }}
      aria-hidden
    >
      <div className="absolute inset-x-0 top-0 h-px bg-[#ececec]" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-[#ececec]" />

      {/* file letters along the top & bottom edges, one per column centre */}
      {(["top", "bottom"] as const).map((edge) => (
        <div
          key={edge}
          className="absolute inset-x-0 text-[15px] font-medium tracking-[-0.15px] text-[#dddddd]"
          style={{ [edge]: 6 }}
        >
          {cols.map((f, i) => (
            <span
              key={i}
              className="absolute -translate-x-1/2"
              style={{ left: SQUARE / 2 + i * SQUARE }}
            >
              {f}
            </span>
          ))}
        </div>
      ))}

      {/* rank numbers down both edges — the wrapper is nudged by `camY % SQUARE`
          each frame so the ruler scrolls in lock-step with the board rows */}
      <div ref={rankRef} className="absolute inset-0" style={{ willChange: "transform" }}>
        {(["left", "right"] as const).map((edge) => (
          <div key={edge} className="absolute inset-y-0 w-0" style={{ [edge]: -14 }}>
            {Array.from({ length: RANK_ROWS + 2 }).map((_, i) => (
              <span
                key={i}
                className={`absolute text-[15px] font-medium tracking-[-0.15px] text-[#dddddd] ${
                  edge === "left" ? "-translate-x-1/2" : "translate-x-1/2"
                }`}
                style={{ [edge]: 0, top: -SQUARE / 2 + i * SQUARE }}
              >
                {edge === "left" ? (i % 8) + 1 : 8 - (i % 8)}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------------
 * Milestone card — Figma "Title + Text" (1118:3239)
 * ------------------------------------------------------------------------- */

function MilestoneStop({
  m,
  speaking,
  onReplay,
  registerRef,
}: {
  m: (typeof RESOLVED_MILESTONES)[number];
  speaking: boolean;
  onReplay: () => void;
  registerRef: (el: HTMLDivElement | null) => void;
}) {
  const sceneFirst = m.side === "right";
  // the card edge that faces the road / walking boy carries the bubble tail
  const tailOnLeft = sceneFirst;

  const scene = (
    <img
      src={m.scene}
      alt=""
      className="h-auto w-[300px] max-w-[32%] shrink-0 drop-shadow-[0_18px_24px_rgba(0,0,0,0.16)]"
    />
  );

  return (
    <div
      ref={registerRef}
      className="absolute flex w-full items-center justify-between gap-10 px-10"
      style={{ top: m.absY + LEAD, transform: "translateY(-50%)", opacity: 0 }}
    >
      {sceneFirst && scene}

      <div
        className={`relative flex w-[400px] max-w-[38%] flex-col gap-4 rounded-[16px] border-[1.5px] border-dashed border-[#d4d4d4] bg-white p-6 text-left shadow-[0px_2px_13px_-2px_rgba(0,0,0,0.25)] transition-shadow ${
          speaking ? "ring-2 ring-[#ff8633]/45" : ""
        }`}
      >
        {/* speech-bubble tail toward the boy */}
        <span
          className={`absolute h-3 w-3 rotate-45 border-dashed border-[#d4d4d4] bg-white ${
            tailOnLeft ? "border-b-[1.5px] border-l-[1.5px]" : "border-r-[1.5px] border-t-[1.5px]"
          }`}
          style={{
            top: "50%",
            marginTop: -6,
            [tailOnLeft ? "left" : "right"]: -7,
          }}
        />

        <span
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[16px] opacity-30 mix-blend-soft-light"
          style={{
            backgroundImage:
              "linear-gradient(#0f172a1a 1px,transparent 1px),linear-gradient(90deg,#0f172a1a 1px,transparent 1px)",
            backgroundSize: "26px 26px",
          }}
        />

        <div className="relative flex items-center justify-between gap-2">
          <span className="w-fit rounded-[4px] bg-[linear-gradient(101deg,#ff8633_5%,#ff6800_96%)] px-2 py-[5px] text-[12px] font-medium uppercase leading-3 tracking-[0.48px] text-white">
            {m.tag}
          </span>
          <button
            type="button"
            onClick={onReplay}
            aria-label={speaking ? "Playing" : `Hear ${m.title}`}
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#e6e6e6] bg-white text-[#4d5177] transition-colors hover:bg-[#fafafa] hover:text-[#00063d]"
          >
            {speaking ? (
              <span className="flex h-3 items-end gap-[2px]" aria-hidden>
                <span className="w-[2px] origin-bottom animate-[eq_0.7s_ease-in-out_infinite] bg-[#ff6800]" style={{ height: 7 }} />
                <span className="w-[2px] origin-bottom animate-[eq_0.7s_ease-in-out_infinite_0.15s] bg-[#ff6800]" style={{ height: 12 }} />
                <span className="w-[2px] origin-bottom animate-[eq_0.7s_ease-in-out_infinite_0.3s] bg-[#ff6800]" style={{ height: 9 }} />
              </span>
            ) : (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path
                  d="M3 12a9 9 0 1 0 3-6.7M3 4v4h4"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </button>
        </div>

        <div className="relative flex flex-col gap-1">
          <p className="text-[20px] font-semibold leading-7 tracking-[-0.6px] text-[#00063d]">
            {m.title}
          </p>
          <p className="text-[16px] leading-6 tracking-[-0.16px] text-[#4d5177]">
            {m.body}
          </p>
        </div>
      </div>

      {!sceneFirst && scene}
    </div>
  );
}

/* ---------------------------------------------------------------------------
 * Static fallback (mobile + reduced motion)
 * ------------------------------------------------------------------------- */

function StaticJourney() {
  return (
    <section id="journey" className="bg-white py-20">
      <Header />
      <div className="mx-auto mt-14 flex w-full max-w-[1328px] flex-col gap-6 px-6">
        {JOURNEY_MILESTONES.map((m) => (
          <Reveal
            key={m.tag}
            className="flex flex-col items-center gap-5 rounded-[16px] border-[1.5px] border-dashed border-[#d4d4d4] bg-white p-6 shadow-[0px_2px_13px_-2px_rgba(0,0,0,0.12)] sm:flex-row sm:text-left"
          >
            <img src={m.scene} alt="" className="h-auto w-full max-w-[220px] shrink-0" />
            <div className="flex flex-col gap-2">
              <span className="w-fit rounded-[4px] bg-[linear-gradient(101deg,#ff8633_5%,#ff6800_96%)] px-2 py-[5px] text-[12px] font-medium uppercase leading-3 tracking-[0.48px] text-white">
                {m.tag}
              </span>
              <p className="text-[20px] font-semibold leading-7 tracking-[-0.6px] text-[#00063d]">
                {m.title}
              </p>
              <p className="text-[16px] leading-6 tracking-[-0.16px] text-[#4d5177]">
                {m.body}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------------------
 * Pinned scroll journey
 * ------------------------------------------------------------------------- */

function PinnedJourney() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const roadRef = useRef<HTMLDivElement>(null);
  const walkerRef = useRef<HTMLDivElement>(null);
  const archRef = useRef<HTMLImageElement>(null);
  const rankRef = useRef<HTMLDivElement>(null);
  const gaitRef = useRef<HTMLDivElement>(null);
  const svgPathRef = useRef<SVGPathElement>(null);
  const stopRefs = useRef<(HTMLDivElement | null)[]>([]);

  const audio = useJourneyAudio();
  const audioRef = useRef<JourneyAudioApi | null>(null);
  audioRef.current = audio;

  // which milestone the boy is currently paused at (for the "listening" hint)
  const [heldMilestone, setHeldMilestone] = useState<number | null>(null);
  const heldRef = useRef<number | null>(null);
  heldRef.current = heldMilestone;
  // section is in view — used to show the "tap for sound" prompt
  const [sectionOn, setSectionOn] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const road = roadRef.current;
    const walker = walkerRef.current;
    const svgPath = svgPathRef.current;
    const archEl = archRef.current;
    if (!section || !road || !walker || !svgPath) return;

    const rawPath = MotionPathPlugin.getRawPath(svgPath);
    MotionPathPlugin.cacheRawPathMeasurements(rawPath);

    // Progress fraction at which the CSS-sticky stage actually pins (i.e. the
    // non-sticky header block above it has finished scrolling past). Recomputed
    // on every ScrollTrigger refresh. Until this point the world is held still
    // so the fixed gateway frames the start of the road.
    let introHold = 0.08;
    const recalcHold = (st: ScrollTrigger) => {
      const span = st.end - st.start;
      const hdr = section.querySelector<HTMLElement>("[data-hdr]");
      if (span > 0 && hdr) introHold = clamp01(hdr.offsetHeight / span);
    };

    const applyCamera = (p: number) => {
      const { y: walkerY } = MotionPathPlugin.getPositionOnPath(
        rawPath,
        clamp01(p)
      );
      const vis = window.innerHeight - NAV_OFFSET;
      const minCam = -(STAGE_HEIGHT - vis);
      const follow = Math.min(0, vis * FOLLOW_FRAC - LEAD - walkerY);
      // hold the world still through the intro, then ease the follow-camera in
      const ease = clamp01((p - introHold) / 0.05);
      const camY = Math.max(minCam, follow * ease);
      road.style.transform = `translateY(${camY}px)`;
      // keep the fixed rank ruler scrolling in step with the board rows
      const rf = rankRef.current;
      if (rf) rf.style.transform = `translateY(${camY % SQUARE}px)`;
    };

    // Gate — Figma node 1118:3103 "image 2557". Fixed just beneath the navbar,
    // aligned over the mouth of the path (NOT parented to the panned road, so
    // its crown is never clipped). It stays dead still through the intro and
    // the pin, then fades once the boy is clearly on his way.
    const archAt = (p: number) => {
      if (!archEl) return;
      const fade = clamp01((p - introHold) / 0.05);
      archEl.style.opacity = `${1 - fade}`;
    };

    const gaitAt = (p: number) => {
      const gait = gaitRef.current;
      if (!gait) return;
      // the boy is already standing under the gate when the section pins, then
      // walks out from beneath it (Figma node 1152:746)
      const afoot = clamp01((p - ARCH_T) / 0.02 + 0.85);
      walker.style.opacity = `${afoot}`;
      const phase = p * GAIT_STEPS * Math.PI * 2;
      const step = Math.abs(Math.sin(phase));
      const bob = -step * 7 * afoot;
      const lean = Math.sin(phase * 0.5) * 3.2 * afoot;
      const squash = 1 - step * 0.045 * afoot;
      gait.style.transform = `translateY(${bob}px) rotate(${lean}deg) scaleY(${squash})`;
    };

    const revealAt = (p: number) => {
      MILESTONE_T.forEach((t, i) => {
        const end = t - CARD_LEAD;
        const start = end - REVEAL_SPAN;
        const reveal = clamp01((p - start) / (end - start));
        const stop = stopRefs.current[i];
        if (stop) {
          stop.style.opacity = `${reveal}`;
          stop.style.transform = `translateY(${-50 + (1 - reveal) * 8}%)`;
        }
      });
    };

    /* --- interactive stop-and-listen ---------------------------------- */
    const held = new Array(MILESTONE_T.length).fill(false);
    let prevRealP = 0;
    let capturing = false;
    let holding = false;
    let heldIdx = -1;
    let holdTimer = 0;
    let captureSafety = 0;
    let escAccum = 0;
    let idleRaf = 0;
    let unlock: (() => void) | null = null;

    const scrollYForT = (t: number) => {
      const st = tl.scrollTrigger!;
      return st.start + t * (st.end - st.start);
    };

    const startIdle = () => {
      const gait = gaitRef.current;
      if (!gait) return;
      const t0 = performance.now();
      const loop = (now: number) => {
        const s = (now - t0) / 1000;
        gait.style.transform = `translateY(${Math.sin(s * 3) * 3}px) rotate(${
          Math.sin(s * 2.3) * 1.6
        }deg)`;
        idleRaf = requestAnimationFrame(loop);
      };
      idleRaf = requestAnimationFrame(loop);
    };
    const stopIdle = () => {
      if (idleRaf) cancelAnimationFrame(idleRaf);
      idleRaf = 0;
    };

    const realProgress = () => {
      const st = tl.scrollTrigger;
      if (!st) return 0;
      return clamp01((window.scrollY - st.start) / (st.end - st.start || 1));
    };

    const endHold = (i: number) => {
      if (!holding) return;
      holding = false;
      heldIdx = -1;
      if (holdTimer) window.clearTimeout(holdTimer);
      holdTimer = 0;
      unlock?.();
      unlock = null;
      stopIdle();
      setHeldMilestone(null);
      // nudge forward only if the reader is still parked at this stop
      if (Math.abs(realProgress() - MILESTONE_T[i]) < 0.04) {
        gsap.to(window, {
          scrollTo: { y: scrollYForT(MILESTONE_T[i] + 0.014), autoKill: true },
          duration: 0.55,
          ease: "power1.out",
        });
      }
    };

    const breakOut = (i: number) => {
      audioRef.current?.stopLine();
      endHold(i);
    };

    const lockScroll = (i: number) => {
      escAccum = 0;
      const onWheel = (e: WheelEvent) => {
        e.preventDefault();
        escAccum += Math.abs(e.deltaY);
        if (escAccum > ESCAPE_DELTA) breakOut(i);
      };
      const onTouch = (e: TouchEvent) => e.preventDefault();
      const onKey = (e: KeyboardEvent) => {
        if (
          ["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " ", "Spacebar"].includes(
            e.key
          )
        ) {
          e.preventDefault();
          breakOut(i);
        }
      };
      // scrollbar drags aren't wheel/touch events — bail out of the hold if the
      // reader gets far enough from this stop by any means
      const onScroll = () => {
        if (Math.abs(realProgress() - MILESTONE_T[i]) > 0.03) breakOut(i);
      };
      window.addEventListener("wheel", onWheel, { passive: false });
      window.addEventListener("touchmove", onTouch, { passive: false });
      window.addEventListener("keydown", onKey);
      window.addEventListener("scroll", onScroll, { passive: true });
      unlock = () => {
        window.removeEventListener("wheel", onWheel);
        window.removeEventListener("touchmove", onTouch);
        window.removeEventListener("keydown", onKey);
        window.removeEventListener("scroll", onScroll);
      };
    };

    const startHold = (i: number) => {
      if (holding) return;
      if (captureSafety) window.clearTimeout(captureSafety);
      captureSafety = 0;
      capturing = false;
      holding = true;
      heldIdx = i;
      held[i] = true;
      prevRealP = MILESTONE_T[i];
      applyCamera(MILESTONE_T[i]);
      gaitAt(MILESTONE_T[i]);
      revealAt(MILESTONE_T[i]);
      lockScroll(i);
      setHeldMilestone(i);
      const api = audioRef.current;
      // if sound isn't unlocked yet, still make the visual stop but keep it long
      // enough for the "tap for sound" prompt to be used
      const durMs = api && !api.needsUnlock ? api.playLine(i) || 6500 : 6500;
      holdTimer = window.setTimeout(
        () => endHold(i),
        Math.min(HOLD_MAX_MS, durMs + HOLD_TAIL_MS)
      );
      startIdle();
    };

    const capture = (i: number) => {
      capturing = true;
      setHeldMilestone(null);
      gsap.to(window, {
        scrollTo: { y: scrollYForT(MILESTONE_T[i]), autoKill: false },
        duration: 0.45,
        ease: "power2.inOut",
        onComplete: () => startHold(i),
      });
      // safety net: never leave the scroll frozen if onComplete is missed
      if (captureSafety) window.clearTimeout(captureSafety);
      captureSafety = window.setTimeout(() => {
        if (capturing && !holding) startHold(i);
      }, 900);
    };

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: SCRUB,
        invalidateOnRefresh: true,
        onRefresh: (self) => recalcHold(self),
        onToggle: (self) => {
          setSectionOn(self.isActive);
          audioRef.current?.setSectionActive(self.isActive);
          if (!self.isActive && holding) endHold(heldIdx);
        },
        onUpdate: (self) => {
          const p = self.progress;
          applyCamera(p);
          revealAt(p);
          archAt(p);
          if (holding) return; // idle animation owns the walker during a stop
          gaitAt(p);
          if (capturing) return;

          const st = self;
          const span = st.end - st.start || 1;
          const realP = clamp01((window.scrollY - st.start) / span);

          for (let i = 0; i < MILESTONE_T.length; i++) {
            if (realP < MILESTONE_T[i] - 0.02) held[i] = false;
          }

          if (self.direction >= 0) {
            const jump = Math.abs(realP - prevRealP);
            let cand = -1;
            if (jump > BIG_JUMP) {
              // fling — stop at the last milestone at/just before where they landed
              for (let i = 0; i < MILESTONE_T.length; i++) {
                if (!held[i] && realP >= MILESTONE_T[i] - 0.01) cand = i;
              }
            } else {
              // gentle scroll — stop at the one just crossed
              for (let i = 0; i < MILESTONE_T.length; i++) {
                if (
                  !held[i] &&
                  prevRealP < MILESTONE_T[i] - 0.002 &&
                  realP >= MILESTONE_T[i] - 0.002
                ) {
                  cand = i;
                  break;
                }
              }
            }
            if (cand >= 0) {
              prevRealP = realP;
              capture(cand);
              return;
            }
          }
          prevRealP = realP;
        },
      },
    });

    tl.to(
      walker,
      {
        motionPath: {
          path: svgPath,
          align: svgPath,
          alignOrigin: [0.5, 0.9],
          autoRotate: false,
        },
        ease: "none",
      },
      0
    );

    if (tl.scrollTrigger) recalcHold(tl.scrollTrigger);
    applyCamera(tl.scrollTrigger?.progress ?? 0);
    archAt(tl.scrollTrigger?.progress ?? 0);

    return () => {
      audioRef.current?.setSectionActive(false);
      if (holdTimer) window.clearTimeout(holdTimer);
      if (captureSafety) window.clearTimeout(captureSafety);
      if (idleRaf) cancelAnimationFrame(idleRaf);
      unlock?.();
      tl.scrollTrigger?.kill();
      tl.kill();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="journey"
      className="relative bg-white"
      style={{ height: "560vh" }}
    >
      <div className="relative z-10 bg-white pt-28" data-hdr>
        <Header />
      </div>

      <div className="sticky top-0 h-screen w-full overflow-hidden bg-white">
        <div
          className="absolute inset-x-0 bottom-0 flex justify-center"
          style={{ top: NAV_OFFSET }}
        >
          <div
            ref={roadRef}
            className="relative"
            style={{ width: COL_WIDTH, height: STAGE_HEIGHT, willChange: "transform" }}
          >
            <BoardBackdrop />

            {/* Road + walker live in the path strip's own pixel coordinate space,
                offset below the LEAD runway. */}
            <div
              className="absolute left-1/2 -translate-x-1/2"
              style={{ width: ROAD_WIDTH, height: ROAD_HEIGHT, top: LEAD }}
            >
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage: "url(/assets/journey/path-strip.webp)",
                  backgroundRepeat: "no-repeat",
                  backgroundSize: `${ROAD_WIDTH}px ${ROAD_HEIGHT}px`,
                  backgroundPosition: "top center",
                }}
              />

              {RESOLVED_MILESTONES.map((m) => (
                <img
                  key={`marker-${m.tag}`}
                  src={m.marker}
                  alt=""
                  className="absolute z-10 w-[64px] drop-shadow-md"
                  style={{
                    left: m.x,
                    top: m.absY,
                    transform: "translate(-50%, -84%)",
                  }}
                />
              ))}

              {/* invisible motion track — the painted road art carries the visual */}
              <svg
                className="pointer-events-none absolute inset-0 h-full w-full"
                viewBox={`0 0 ${ROAD_WIDTH} ${ROAD_HEIGHT}`}
                preserveAspectRatio="none"
                fill="none"
                aria-hidden
              >
                <path ref={svgPathRef} d={PATH_D} fill="none" stroke="none" />
              </svg>

              <div
                ref={walkerRef}
                className="absolute left-0 top-0 z-20"
                style={{ willChange: "transform", opacity: 0 }}
              >
                <JourneyWalker ref={gaitRef} />
              </div>
            </div>

            {/* Milestone cards flank the road across the full 1280 column */}
            {RESOLVED_MILESTONES.map((m, i) => (
              <MilestoneStop
                key={m.tag}
                m={m}
                speaking={audio?.currentLine === i}
                onReplay={() => audio?.playLine(i)}
                registerRef={(el) => {
                  stopRefs.current[i] = el;
                }}
              />
            ))}
          </div>
        </div>

        {/* Fixed coordinate ruler framing the scrolling board */}
        <BoardFrame rankRef={rankRef} />

        {/* Gate — Figma node 1118:3103 "image 2557". Fixed just beneath the
            navbar, centred over the mouth of the path. Not parented to the
            panned road, so the crown is never clipped by the sticky frame or
            the navbar; it holds dead still through the intro + pin, then fades
            once the boy is on his way (see archAt). */}
        <img
          ref={archRef}
          src={JOURNEY_ARCH.src}
          alt=""
          aria-hidden
          className="pointer-events-none absolute z-0 w-auto -translate-x-1/2 drop-shadow-[0_20px_30px_rgba(0,0,0,0.18)]"
          style={{
            left: `calc(50% + ${ARCH_OFFSET_X}px)`,
            top: NAV_OFFSET + 8,
            height: "min(304px, 42vh)",
          }}
        />

        {heldMilestone !== null && (
          <div className="pointer-events-none absolute bottom-8 left-1/2 z-30 -translate-x-1/2">
            <div className="flex items-center gap-3 rounded-full border border-[#e6e6e6] bg-white/95 py-2 pl-3 pr-4 shadow-[0_6px_20px_rgba(14,18,27,0.12)] backdrop-blur">
              <span className="flex h-4 items-end gap-[2px]" aria-hidden>
                <span className="w-[3px] origin-bottom animate-[eq_0.7s_ease-in-out_infinite] rounded-full bg-[#ff6800]" style={{ height: 8 }} />
                <span className="w-[3px] origin-bottom animate-[eq_0.7s_ease-in-out_infinite_0.15s] rounded-full bg-[#ff6800]" style={{ height: 15 }} />
                <span className="w-[3px] origin-bottom animate-[eq_0.7s_ease-in-out_infinite_0.3s] rounded-full bg-[#ff6800]" style={{ height: 11 }} />
              </span>
              <span className="text-[13px] font-medium tracking-[-0.1px] text-[#00063d]">
                Milestone {heldMilestone + 1} · listening
              </span>
              <span className="hidden text-[12px] text-[#9a9aa5] sm:inline">scroll to skip</span>
            </div>
            <div className="mx-3 mt-1.5 h-[3px] overflow-hidden rounded-full bg-[#eee]">
              <span
                key={heldMilestone}
                className="block h-full bg-[#ff8633]"
                style={{ animation: "hold-progress 7s linear forwards" }}
              />
            </div>
          </div>
        )}

        {audio && audio.enabled && audio.needsUnlock && sectionOn && (
          <div className="absolute inset-x-0 top-6 z-40 flex justify-center px-4">
            <button
              type="button"
              onClick={() => {
                audio.prime();
                if (heldRef.current !== null) audio.playLine(heldRef.current);
              }}
              className="flex items-center gap-2.5 rounded-full bg-[linear-gradient(101deg,#ff8633_5%,#ff6800_96%)] py-2.5 pl-3 pr-5 text-[14px] font-semibold text-white shadow-[0_10px_26px_-6px_rgba(255,104,0,0.6)] transition-transform hover:scale-[1.03]"
            >
              <span className="flex h-7 w-7 animate-pulse items-center justify-center rounded-full bg-white/25">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M11 5 6 9H3v6h3l5 4V5Z" fill="currentColor" />
                  <path d="M15.5 8.5a5 5 0 0 1 0 7M18 6a9 9 0 0 1 0 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </span>
              Tap to play the journey with sound
            </button>
          </div>
        )}

        {audio && (
          <button
            type="button"
            onClick={audio.toggle}
            aria-label={audio.enabled ? "Mute journey sound" : "Unmute journey sound"}
            aria-pressed={audio.enabled}
            className="absolute bottom-6 left-6 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-[#e6e6e6] bg-white/90 text-[#00063d] shadow-[0_2px_10px_rgba(14,18,27,0.14)] backdrop-blur transition-colors hover:bg-white"
          >
            {audio.enabled ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M11 5 6 9H3v6h3l5 4V5Z" fill="currentColor" />
                <path d="M15.5 8.5a5 5 0 0 1 0 7M18 6a9 9 0 0 1 0 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M11 5 6 9H3v6h3l5 4V5Z" fill="currentColor" />
                <path d="m16 9 5 6M21 9l-5 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            )}
          </button>
        )}

        <img
          src="/assets/bot/bot-mascot.png"
          alt=""
          className="animate-bot-float pointer-events-none absolute bottom-6 right-6 z-20 hidden h-20 w-20 lg:block"
        />
      </div>
    </section>
  );
}

export default function Journey() {
  const [mode, setMode] = useState<"pending" | "pinned" | "static">("pending");

  useEffect(() => {
    const mqReduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mqDesktop = window.matchMedia("(min-width: 1024px)");
    const update = () =>
      setMode(mqReduce.matches || !mqDesktop.matches ? "static" : "pinned");
    update();
    mqReduce.addEventListener("change", update);
    mqDesktop.addEventListener("change", update);
    return () => {
      mqReduce.removeEventListener("change", update);
      mqDesktop.removeEventListener("change", update);
    };
  }, []);

  if (mode === "pending") return null;
  return mode === "static" ? <StaticJourney /> : <PinnedJourney />;
}
