"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import JourneyWalker, { type JourneyWalkerHandle } from "../journey/JourneyWalker";
import { JOURNEY_MILESTONES, JOURNEY_START, type Waypoint } from "@/lib/journeyMilestones";

gsap.registerPlugin(ScrollTrigger);

const WAYPOINTS: Waypoint[] = [JOURNEY_START, ...JOURNEY_MILESTONES.map((m) => m.waypoint)];
const N = JOURNEY_MILESTONES.length;
const CHUNK = 1 / (N * 2);
const WALK_BOB_CYCLES = 4;

// Within a dwell (sit) chunk: the duo fades out early, holds hidden while the
// spotlight/card do the "reveal", then fades back in before the next walk.
const FADE_OUT_END = 0.22;
const FADE_IN_START = 0.72;

function smoothstep(t: number) {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}
function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

export default function JourneyPath() {
  const containerRef = useRef<HTMLDivElement>(null);
  const walkerRef = useRef<JourneyWalkerHandle>(null);
  const botRef = useRef<HTMLImageElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const pulseRef = useRef<HTMLDivElement>(null);
  const lastFacing = useRef(1);
  const pulseFiredFor = useRef(-1);
  const [activeMilestone, setActiveMilestone] = useState(-1);
  const [cardVisible, setCardVisible] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const trigger = ScrollTrigger.create({
      trigger: container,
      start: "top top+=80",
      end: "bottom bottom",
      scrub: 0.4,
      onUpdate: (self) => {
        const p = self.progress;
        const chunkIndex = Math.min(N * 2 - 1, Math.max(0, Math.floor(p / CHUNK)));
        const isWalk = chunkIndex % 2 === 0;
        const segIdx = Math.floor(chunkIndex / 2);
        const localT = Math.min(1, Math.max(0, (p - chunkIndex * CHUNK) / CHUNK));

        let x: number, y: number, facing: number, lean: number, settle: number, bob: number, charOpacity: number;

        if (isWalk) {
          const from = WAYPOINTS[segIdx];
          const to = WAYPOINTS[segIdx + 1];
          const eased = smoothstep(localT);
          x = lerp(from.x, to.x, eased);
          y = lerp(from.y, to.y, eased);
          facing = to.x >= from.x ? 1 : -1;
          lastFacing.current = facing;

          const standBlend = smoothstep(localT / 0.15);
          const settleOut = smoothstep((localT - 0.85) / 0.15);
          settle = lerp(1, 0, standBlend) * (1 - settleOut);
          lean = facing * 6 * Math.sin(Math.PI * localT);
          bob = Math.abs(Math.sin(localT * WALK_BOB_CYCLES * Math.PI)) * 4 * standBlend;
          charOpacity = 1;
        } else {
          const at = WAYPOINTS[segIdx + 1];
          x = at.x;
          y = at.y;
          facing = lastFacing.current;
          settle = smoothstep(localT / 0.3);
          lean = 0;
          bob = 0;
          if (localT < FADE_OUT_END) charOpacity = 1 - smoothstep(localT / FADE_OUT_END);
          else if (localT > FADE_IN_START) charOpacity = smoothstep((localT - FADE_IN_START) / (1 - FADE_IN_START));
          else charOpacity = 0;
        }

        walkerRef.current?.update({ xPct: x, yPct: y, scale: 1, lean, settle, bob });
        if (walkerRef.current) walkerRef.current.setOpacity(charOpacity);

        if (botRef.current) {
          botRef.current.style.left = `${(x + facing * 0.032) * 100}%`;
          botRef.current.style.top = `${(y - 0.045) * 100}%`;
          botRef.current.style.opacity = `${charOpacity}`;
        }

        if (spotlightRef.current) {
          spotlightRef.current.style.background = `radial-gradient(circle at ${x * 100}% ${y * 100}%, transparent 0%, transparent 15%, rgba(247,246,243,0.4) 38%, rgba(247,246,243,0.82) 62%)`;
        }

        const nextActive = chunkIndex === 0 ? -1 : Math.min(N - 1, Math.floor((chunkIndex - 1) / 2));
        setActiveMilestone((prev) => (prev === nextActive ? prev : nextActive));
        setCardVisible(self.isActive && nextActive >= 0);

        if (!isWalk && localT > 0.05 && pulseFiredFor.current !== chunkIndex) {
          pulseFiredFor.current = chunkIndex;
          const el = pulseRef.current;
          if (el) {
            el.style.left = `${x * 100}%`;
            el.style.top = `${y * 100}%`;
            gsap.fromTo(
              el,
              { opacity: 0.75, scale: 0.4 },
              { opacity: 0, scale: 2.6, duration: 0.9, ease: "power2.out" }
            );
          }
        }
      },
    });

    return () => trigger.kill();
  }, []);

  return (
    <section className="relative bg-white">
      <div ref={containerRef} className="relative mx-auto max-w-[1040px] px-4">
        <img
          src="/assets/journey/journey-bg-full.png"
          alt="Learn with purpose, graduate with pride — the ChessCurve student learning journey across eight milestones."
          className="pointer-events-none block w-full select-none"
          draggable={false}
        />

        <div ref={spotlightRef} className="pointer-events-none absolute inset-0 z-[5] transition-[background] duration-150" />

        <div
          ref={pulseRef}
          className="pointer-events-none absolute z-[6] h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0"
          style={{ boxShadow: "0 0 0 3px rgba(255,104,0,0.55)", background: "radial-gradient(circle, rgba(255,134,51,0.35), transparent 70%)" }}
        />

        <JourneyWalker ref={walkerRef} />

        <img
          ref={botRef}
          src="/assets/bot/bot-mascot.png"
          alt=""
          className="animate-bot-float pointer-events-auto absolute z-20 w-[7%] min-w-[28px] max-w-[52px] -translate-x-1/2 -translate-y-full cursor-pointer transition-transform duration-200 hover:scale-125"
        />
      </div>

      <div
        className="pointer-events-none fixed inset-x-0 bottom-6 z-30 flex justify-center px-2 transition-opacity duration-200"
        style={{ opacity: cardVisible ? 1 : 0, visibility: cardVisible ? "visible" : "hidden" }}
      >
        {activeMilestone >= 0 && (
          <div
            key={activeMilestone}
            className="pointer-events-auto w-full max-w-md animate-[card-in_0.35s_ease-out] rounded-2xl border-[1.5px] border-dashed border-[#d4d4d4] bg-white p-5 shadow-[0_8px_30px_-6px_rgba(0,0,0,0.25)]"
          >
            <span
              className="inline-flex items-center rounded px-2 py-1 text-[11px] font-semibold tracking-[0.4px] text-white"
              style={{ backgroundImage: "linear-gradient(101deg, #ff8633 5%, #ff6800 96%)" }}
            >
              {JOURNEY_MILESTONES[activeMilestone].tag}
            </span>
            <h3 className="mt-3 text-lg font-semibold text-navy">{JOURNEY_MILESTONES[activeMilestone].title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-ink-soft">{JOURNEY_MILESTONES[activeMilestone].body}</p>
            <span className="mt-3 block text-xs font-medium text-ink-faint">
              Milestone {activeMilestone + 1} / {JOURNEY_MILESTONES.length}
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
