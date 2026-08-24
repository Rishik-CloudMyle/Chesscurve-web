import { forwardRef } from "react";

/**
 * Sprite + ground shadow. Pure markup — GSAP's MotionPathPlugin owns all
 * position/rotation transforms on the wrapper this is rendered inside.
 */
const JourneyWalker = forwardRef<HTMLDivElement>(function JourneyWalker(_, ref) {
  return (
    <div ref={ref} className="relative flex flex-col items-center">
      <img
        src="/assets/journey/boy-sprite.png"
        alt=""
        className="h-[136px] w-auto drop-shadow-[0_8px_10px_rgba(0,0,0,0.25)]"
      />
      <div className="-mt-2 h-[14px] w-[64px] rounded-full bg-black/20 blur-[2px]" />
    </div>
  );
});

export default JourneyWalker;
