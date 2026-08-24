"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { Container, Eyebrow, Heading } from "../ui";
import Reveal from "@/lib/Reveal";
import JourneyWalker from "../journey/JourneyWalker";
import { JOURNEY_MILESTONES, JOURNEY_ARCH } from "@/lib/journeyMilestones";
import { buildJourneyPath, type PathPoint } from "@/lib/journeyPath";
import { ROAD_CENTERLINE, ROAD_TILE_HEIGHT } from "@/lib/journeyRoadCurve";

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

const ROAD_WIDTH = 854;
const ROAD_TILE_REPEATS = 3;
const ROAD_HEIGHT = ROAD_TILE_HEIGHT * ROAD_TILE_REPEATS;
const CARD_LEAD = 0.02;
const REVEAL_SPAN = 0.09;
/** Approx height of the sticky navbar, so pinned content never renders under it. */
const NAV_OFFSET = 96;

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
// walker and the visible SVG stroke both trace the actual painted road
// instead of an invented curve.
const FULL_CENTERLINE: PathPoint[] = [];
for (let tile = 0; tile < ROAD_TILE_REPEATS; tile++) {
  for (let i = 0; i < ROAD_CENTERLINE.length; i += 3) {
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
const ARCH_X = roadXAt(ARCH_ABS_Y);
const ARCH_T = tAtY(ARCH_ABS_Y);
const MILESTONE_T = RESOLVED_MILESTONES.map((m) => m.t);

function Header() {
  return (
    <Reveal className="mx-auto flex max-w-[688px] flex-col items-center gap-4 px-6 text-center">
      <Eyebrow>
        <img src="/assets/student-pride/graduation-cap.png" alt="" className="h-6 w-6" />
        Student learning journey
      </Eyebrow>
      <Heading emphasis="Graduate with pride.">Learn with purpose.</Heading>
      <p className="text-lg leading-7 tracking-[-0.18px] text-ink-soft">
        One journey. Eight milestones. A lifetime of learning.
      </p>
    </Reveal>
  );
}

function MilestoneStop({
  m,
  index,
  registerRef,
}: {
  m: (typeof RESOLVED_MILESTONES)[number];
  index: number;
  registerRef: (el: HTMLDivElement | null) => void;
}) {
  const cardSide = m.side;
  const top = m.absY;

  return (
    <div
      ref={registerRef}
      className="absolute flex w-full items-center justify-between gap-6 px-8"
      style={{ top, transform: "translateY(-50%)", opacity: 0 }}
    >
      {cardSide === "right" && (
        <img src={m.scene} alt="" className="h-auto w-[38%] max-w-[300px] drop-shadow-lg" />
      )}

      <div className="flex w-[42%] max-w-[320px] flex-col gap-3 rounded-2xl border border-line bg-white p-5 text-left shadow-lg">
        <span className="inline-flex w-fit items-center rounded-full bg-paper-muted px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-orange">
          {m.tag}
        </span>
        <p className="text-lg font-semibold tracking-tight text-navy">
          {String(index + 1).padStart(2, "0")}. {m.title}
        </p>
        <p className="text-sm leading-6 text-ink-soft">{m.body}</p>
      </div>

      {cardSide === "left" && (
        <img src={m.scene} alt="" className="h-auto w-[38%] max-w-[300px] drop-shadow-lg" />
      )}
    </div>
  );
}

function StaticJourney() {
  return (
    <section id="journey" className="bg-white py-20">
      <Header />
      <Container className="mt-14 flex flex-col gap-6">
        {JOURNEY_MILESTONES.map((m, i) => (
          <Reveal key={m.tag} className="flex flex-col items-center gap-5 rounded-2xl border border-line bg-paper-muted p-6 sm:flex-row sm:text-left">
            <img src={m.scene} alt="" className="h-auto w-full max-w-[220px] shrink-0" />
            <div className="flex flex-col gap-2">
              <span className="inline-flex w-fit items-center rounded-full bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-orange">
                {m.tag}
              </span>
              <p className="text-lg font-semibold tracking-tight text-navy">
                {String(i + 1).padStart(2, "0")}. {m.title}
              </p>
              <p className="text-sm leading-6 text-ink-soft">{m.body}</p>
            </div>
          </Reveal>
        ))}
      </Container>
    </section>
  );
}

function PinnedJourney() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const roadRef = useRef<HTMLDivElement>(null);
  const walkerRef = useRef<HTMLDivElement>(null);
  const svgPathRef = useRef<SVGPathElement>(null);
  const stopRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const road = roadRef.current;
    const walker = walkerRef.current;
    const svgPath = svgPathRef.current;
    if (!section || !road || !walker || !svgPath) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: 1.2,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const p = self.progress;
          walker.style.opacity = `${clamp01((p - ARCH_T) / 0.03)}`;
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
        },
      },
    });

    tl.to(road, { y: () => -(ROAD_HEIGHT - (window.innerHeight - NAV_OFFSET)), ease: "none" }, 0);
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

    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
    };
  }, []);

  return (
    <section ref={sectionRef} id="journey" className="relative bg-white" style={{ height: "560vh" }}>
      <div className="relative z-10 pt-20">
        <Header />
      </div>
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-gradient-to-b from-[#f2fbf6] to-[#e4f5ea]">
        <div
          className="absolute inset-x-0 bottom-0 flex justify-center"
          style={{ top: NAV_OFFSET }}
        >
          <div
            ref={roadRef}
            className="relative"
            style={{ width: ROAD_WIDTH, height: ROAD_HEIGHT, willChange: "transform" }}
          >
            <div
              className="absolute inset-0 opacity-90"
              style={{
                backgroundImage: "url(/assets/journey/journey-terrain-strip.webp)",
                backgroundRepeat: "repeat-y",
                backgroundSize: `${ROAD_WIDTH}px auto`,
                backgroundPosition: "top center",
                WebkitMaskImage:
                  "linear-gradient(to bottom, transparent 0, black 80px, black calc(100% - 80px), transparent 100%)",
                maskImage:
                  "linear-gradient(to bottom, transparent 0, black 80px, black calc(100% - 80px), transparent 100%)",
              }}
            />

            <img
              src={JOURNEY_ARCH.src}
              alt=""
              className="absolute w-[300px] drop-shadow-xl"
              style={{
                left: ARCH_X,
                top: ARCH_ABS_Y,
                transform: "translate(-50%, -58%)",
              }}
            />

            {RESOLVED_MILESTONES.map((m) => (
              <img
                key={`marker-${m.tag}`}
                src={m.marker}
                alt=""
                className="absolute z-10 w-[56px] drop-shadow-md"
                style={{
                  left: m.x,
                  top: m.absY,
                  transform: "translate(-50%, -88%)",
                }}
              />
            ))}

            <svg
              className="absolute inset-0 h-full w-full"
              viewBox={`0 0 ${ROAD_WIDTH} ${ROAD_HEIGHT}`}
              preserveAspectRatio="none"
              fill="none"
            >
              <path
                d={PATH_D}
                stroke="#F8E6C4"
                strokeWidth={3}
                strokeLinecap="round"
                strokeDasharray="2 16"
                opacity={0.8}
              />
              <path ref={svgPathRef} d={PATH_D} fill="none" stroke="none" />
            </svg>

            {RESOLVED_MILESTONES.map((m, i) => (
              <MilestoneStop
                key={m.tag}
                m={m}
                index={i}
                registerRef={(el) => {
                  stopRefs.current[i] = el;
                }}
              />
            ))}

            <div
              ref={walkerRef}
              className="absolute left-0 top-0 z-10"
              style={{ willChange: "transform", opacity: 0 }}
            >
              <JourneyWalker />
            </div>
          </div>
        </div>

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
    const update = () => setMode(mqReduce.matches || !mqDesktop.matches ? "static" : "pinned");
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
