import { forwardRef } from "react";

/**
 * The walking boy — the standalone "Boy" layer from the Figma roadmap
 * (qqTjYKoG3bSrRly3ckbpaT, node 5172:3960), plus the flying robot companion
 * ("image 2504" from the same frame) tucked by his head. A single illustrated
 * pose; the sense of walking comes from a procedural gait (vertical bob +
 * forward lean + step squash) applied to `ref` by Journey.tsx, while
 * MotionPathPlugin drives the wrapper this sits inside along the road.
 */
const JourneyWalker = forwardRef<HTMLDivElement>(function JourneyWalker(_, ref) {
  return (
    <div ref={ref} className="relative flex flex-col items-center will-change-transform">
      {/* robot companion — Figma roadmap "image 2504", floating by the boy's
          head (behind him, peeking past his right shoulder) */}
      <img
        src="/assets/journey/mascot.png"
        alt=""
        aria-hidden
        className="animate-bot-float pointer-events-none absolute top-[-18px] w-[74px] drop-shadow-[0_8px_10px_rgba(0,0,0,0.22)]"
        style={{ left: "calc(50% + 8px)" }}
      />
      <img
        src="/assets/journey/boy-sprite.png"
        alt=""
        className="relative h-[168px] w-auto drop-shadow-[0_12px_14px_rgba(0,0,0,0.28)]"
      />
      <div className="-mt-3 h-[16px] w-[70px] rounded-[50%] bg-black/25 blur-[3px]" />
    </div>
  );
});

export default JourneyWalker;
