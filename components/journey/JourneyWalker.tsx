"use client";

import { forwardRef, useImperativeHandle, useRef } from "react";

export type WalkerPose = {
  /** Position of the anchor (feet), in fraction (0–1) of the container. */
  xPct: number;
  yPct: number;
  scale: number;
  /** Degrees, positive = leaning right. */
  lean: number;
  /** 0 (standing tall) – 1 (fully settled/seated squash). */
  settle: number;
  /** Extra vertical bob while walking, in px. */
  bob: number;
};

export type JourneyWalkerHandle = {
  update: (pose: WalkerPose) => void;
  setOpacity: (opacity: number) => void;
};

/**
 * Moves the real illustrated boy sprite (single pose, exported straight from
 * Figma) along the path with transform-only motion — slide, lean into the
 * direction of travel, a walking bob, and a squash/settle when he arrives at
 * a milestone — instead of a hand-rigged skeleton that never matched the art.
 * Updated imperatively via direct style writes so scroll stays 1:1, no React
 * re-render per frame.
 */
const JourneyWalker = forwardRef<JourneyWalkerHandle>(function JourneyWalker(_props, ref) {
  const rootRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);
  const figureRef = useRef<HTMLImageElement>(null);

  useImperativeHandle(ref, () => ({
    update(pose) {
      const root = rootRef.current;
      if (root) {
        root.style.left = `${pose.xPct * 100}%`;
        root.style.top = `${pose.yPct * 100}%`;
      }
      if (figureRef.current) {
        const squashY = 1 - pose.settle * 0.16;
        const squashX = 1 + pose.settle * 0.1;
        figureRef.current.style.transform = `translateY(${-pose.bob}px) scale(${pose.scale * squashX}, ${pose.scale * squashY}) rotate(${pose.lean}deg)`;
        figureRef.current.style.transformOrigin = "50% 100%";
      }
      if (shadowRef.current) {
        const shadowScale = 1 + pose.settle * 0.22 - Math.min(0.35, pose.bob * 0.03);
        shadowRef.current.style.transform = `scaleX(${shadowScale})`;
        shadowRef.current.style.opacity = `${0.28 - Math.min(0.12, pose.bob * 0.01)}`;
      }
    },
    setOpacity(opacity) {
      if (rootRef.current) rootRef.current.style.opacity = `${opacity}`;
    },
  }));

  return (
    <div ref={rootRef} className="absolute z-20 -translate-x-1/2 -translate-y-full" style={{ width: "9%", minWidth: 40, maxWidth: 78 }}>
      <div
        ref={shadowRef}
        className="absolute bottom-0 left-1/2 h-[14%] w-[70%] -translate-x-1/2 translate-y-1/3 rounded-full bg-black/40 blur-[3px]"
        style={{ willChange: "transform, opacity" }}
      />
      <img
        ref={figureRef}
        src="/assets/journey/boy-sprite.png"
        alt=""
        draggable={false}
        className="pointer-events-none relative block w-full select-none drop-shadow-[0_6px_8px_rgba(0,0,0,0.18)]"
        style={{ willChange: "transform" }}
      />
    </div>
  );
});

export default JourneyWalker;
