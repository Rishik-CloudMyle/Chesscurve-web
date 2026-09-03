"use client";

import { useEffect, useState } from "react";

/**
 * Sound for the Journey scroll section:
 *  - a little-boy voice line per milestone (ElevenLabs TTS, /assets/journey/audio)
 *  - a short, playful looped music bed while the section is on screen
 *  - a light sparkle when the boy reaches a milestone
 *
 * The ElevenLabs Music API needs a paid plan, so the music bed is a seamless
 * loop rendered in-code with the Web Audio API. Browsers block audio until a
 * user gesture, so nothing plays until the first pointerdown / keydown / touch.
 */

const VOICE_SRC = (i: number) => `/assets/journey/audio/milestone-${i + 1}.mp3`;
const LS_KEY = "chesscurve:journey-sound";
const MUSIC_LEVEL = 0.5;
const MUSIC_DUCK = 0.45; // multiplier while a voice line plays

class JourneyAudio {
  enabled = true;
  unlocked = false;
  currentLine = -1;

  private sectionActive = false;
  private ctx: AudioContext | null = null;
  private musicGain: GainNode | null = null;
  private musicSrc: AudioBufferSourceNode | null = null;
  private musicBuf: AudioBuffer | null = null;
  private duck = 1;
  private voices: (HTMLAudioElement | null)[] = Array(8).fill(null);
  private listeners = new Set<() => void>();
  private gestureEvents = [
    "pointerdown",
    "mousedown",
    "click",
    "keydown",
    "touchstart",
    "touchend",
    "wheel",
    "scroll",
  ];
  private onGesture = () => this.tryUnlock();

  constructor() {
    try {
      this.enabled = localStorage.getItem(LS_KEY) !== "off";
    } catch {
      /* private mode */
    }
    this.gestureEvents.forEach((e) =>
      window.addEventListener(e, this.onGesture, { passive: true, capture: true })
    );
  }

  get needsUnlock() {
    return !this.unlocked;
  }

  /** Called by the "tap for sound" prompt — same path as a passive gesture. */
  prime() {
    this.tryUnlock();
  }

  subscribe(fn: () => void) {
    this.listeners.add(fn);
    return () => {
      this.listeners.delete(fn);
    };
  }

  private emit() {
    this.listeners.forEach((f) => f());
  }

  private ensureCtx() {
    if (this.ctx) return this.ctx;
    const Ctor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!Ctor) return null;
    this.ctx = new Ctor();
    return this.ctx;
  }

  private tryUnlock() {
    if (this.unlocked) return;
    const ctx = this.ensureCtx();
    if (!ctx) return;
    if (!this.musicGain) {
      const g = ctx.createGain();
      g.gain.value = 0;
      g.connect(ctx.destination);
      this.musicGain = g;
      renderPlayfulLoop(ctx)
        .then((buf) => {
          this.musicBuf = buf;
          if (this.sectionActive && this.enabled && this.unlocked)
            this.rampMusic(true);
        })
        .catch(() => {});
    }
    // an AudioContext created outside a real gesture starts "suspended";
    // resume() only sticks when called from a genuine activation.
    ctx
      .resume()
      .then(() => {
        if (ctx.state === "running" && !this.unlocked) {
          this.unlocked = true;
          this.gestureEvents.forEach((e) =>
            window.removeEventListener(e, this.onGesture, { capture: true })
          );
          if (this.sectionActive && this.enabled) this.rampMusic(true);
          this.emit();
        }
      })
      .catch(() => {});
  }

  private startMusicNode() {
    if (!this.ctx || !this.musicGain || !this.musicBuf || this.musicSrc) return;
    const src = this.ctx.createBufferSource();
    src.buffer = this.musicBuf;
    src.loop = true;
    src.connect(this.musicGain);
    src.start();
    this.musicSrc = src;
  }

  private stopMusicNode() {
    if (this.musicSrc) {
      try {
        this.musicSrc.stop();
      } catch {
        /* already stopped */
      }
      this.musicSrc.disconnect();
      this.musicSrc = null;
    }
  }

  private rampMusic(on: boolean) {
    if (!this.ctx || !this.musicGain) return;
    if (on && !this.musicBuf) return; // loop still rendering; retried on ready
    if (this.ctx.state === "suspended") this.ctx.resume().catch(() => {});
    if (on) this.startMusicNode();
    const g = this.musicGain.gain;
    const t = this.ctx.currentTime;
    g.cancelScheduledValues(t);
    g.setTargetAtTime(on ? MUSIC_LEVEL * this.duck : 0, t, on ? 0.6 : 0.4);
    if (!on) window.setTimeout(() => this.stopMusicNode(), 900);
  }

  private setDuck(mult: number) {
    this.duck = mult;
    if (this.sectionActive && this.enabled && this.ctx && this.musicGain) {
      const g = this.musicGain.gain;
      g.cancelScheduledValues(this.ctx.currentTime);
      g.setTargetAtTime(MUSIC_LEVEL * mult, this.ctx.currentTime, 0.25);
    }
  }

  private getVoice(i: number) {
    let a = this.voices[i];
    if (!a) {
      a = new Audio(VOICE_SRC(i));
      a.preload = "auto";
      a.volume = 1;
      this.voices[i] = a;
    }
    return a;
  }

  /** Reach a milestone: sparkle, then speak. Returns the line length in ms. */
  playLine(i: number): number {
    if (!this.enabled || !this.unlocked || i < 0 || i > 7) return 0;
    this.voices.forEach((v, j) => {
      if (v && j !== i) {
        v.pause();
        v.currentTime = 0;
      }
    });
    this.sparkle();
    const a = this.getVoice(i);
    a.currentTime = 0;
    a.play().catch(() => {});
    this.currentLine = i;
    this.setDuck(MUSIC_DUCK);
    this.emit();
    a.onended = () => {
      if (this.currentLine === i) this.currentLine = -1;
      this.setDuck(1);
      this.emit();
    };
    const d = Number.isFinite(a.duration) && a.duration > 0 ? a.duration : 7;
    return d * 1000;
  }

  stopLine() {
    this.voices.forEach((v) => {
      if (v) {
        v.pause();
        v.currentTime = 0;
      }
    });
    if (this.currentLine !== -1) {
      this.currentLine = -1;
      this.setDuck(1);
      this.emit();
    }
  }

  /** Short rising arpeggio when the boy arrives at a milestone. */
  sparkle() {
    if (!this.enabled || !this.ctx) return;
    const ctx = this.ctx;
    if (ctx.state === "suspended") ctx.resume().catch(() => {});
    const now = ctx.currentTime;
    [0, 1, 2, 3].forEach((k) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "triangle";
      o.frequency.value = [587.33, 739.99, 880, 1174.66][k]; // D5 F#5 A5 D6
      const t = now + k * 0.06;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.16, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0008, t + 0.34);
      o.connect(g).connect(ctx.destination);
      o.start(t);
      o.stop(t + 0.36);
    });
  }

  setSectionActive(active: boolean) {
    if (this.sectionActive === active) return;
    this.sectionActive = active;
    if (active) {
      this.tryUnlock(); // in case the ctx exists but is suspended
      if (this.enabled && this.unlocked) this.rampMusic(true);
      this.emit(); // let the section show the "tap for sound" prompt if needed
    } else {
      this.rampMusic(false);
      this.stopLine();
      this.emit();
    }
  }

  toggle() {
    this.setEnabled(!this.enabled);
  }

  setEnabled(on: boolean) {
    this.enabled = on;
    try {
      localStorage.setItem(LS_KEY, on ? "on" : "off");
    } catch {
      /* ignore */
    }
    if (!on) {
      this.stopLine();
      this.rampMusic(false);
    } else if (this.sectionActive && this.unlocked) {
      this.rampMusic(true);
    }
    this.emit();
  }
}

/* ------------------------------------------------------------------ *
 * Playful 4-bar music bed, rendered once to a seamless loop buffer.
 * ------------------------------------------------------------------ */
function renderPlayfulLoop(liveCtx: AudioContext): Promise<AudioBuffer> {
  const sr = liveCtx.sampleRate;
  const bpm = 116;
  const beat = 60 / bpm;
  const bar = beat * 4;
  const bars = 4;
  const dur = bar * bars;
  const off = new OfflineAudioContext(2, Math.ceil(sr * dur), sr);

  const master = off.createGain();
  master.gain.value = 1;
  // gentle glue so the sparse pattern sits at a steady, audible level,
  // then a brickwall limiter so nothing clips
  const comp = off.createDynamicsCompressor();
  comp.threshold.value = -24;
  comp.knee.value = 24;
  comp.ratio.value = 3;
  comp.attack.value = 0.01;
  comp.release.value = 0.25;
  const makeup = off.createGain();
  makeup.gain.value = 1.2;
  const limiter = off.createDynamicsCompressor();
  limiter.threshold.value = -2;
  limiter.knee.value = 0;
  limiter.ratio.value = 20;
  limiter.attack.value = 0.003;
  limiter.release.value = 0.1;
  master.connect(comp);
  comp.connect(makeup);
  makeup.connect(limiter);
  limiter.connect(off.destination);

  const lp = off.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.value = 3200;
  lp.Q.value = 0.4;
  lp.connect(master);

  // D major, upbeat: D  G  Bm  A
  const progression = [
    { bass: 73.42, arp: [146.83, 185.0, 220.0, 293.66] }, // D
    { bass: 98.0, arp: [146.83, 196.0, 246.94, 293.66] }, // G
    { bass: 61.74, arp: [123.47, 185.0, 246.94, 293.66] }, // Bm
    { bass: 55.0, arp: [138.59, 164.81, 220.0, 277.18] }, // A
  ];
  const gate = [1, 1, 0, 1, 1, 0, 1, 1]; // bouncy 8th-note skip
  const pick = [0, 2, 1, 3, 2, 1, 3, 2];

  const pluck = (freq: number, t: number, vel: number) => {
    const o = off.createOscillator();
    const g = off.createGain();
    o.type = "triangle";
    o.frequency.value = freq;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.26 * vel, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0006, t + 0.32);
    o.connect(g).connect(lp);
    o.start(t);
    o.stop(t + 0.34);
  };
  const bass = (freq: number, t: number) => {
    const o = off.createOscillator();
    const g = off.createGain();
    o.type = "sine";
    o.frequency.value = freq;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.4, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0008, t + 0.5);
    o.connect(g).connect(master);
    o.start(t);
    o.stop(t + 0.54);
  };
  const bell = (freq: number, t: number) => {
    const o = off.createOscillator();
    const g = off.createGain();
    o.type = "sine";
    o.frequency.value = freq;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.05, t + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0004, t + 0.6);
    o.connect(g).connect(master);
    o.start(t);
    o.stop(t + 0.62);
  };

  for (let b = 0; b < bars; b++) {
    const chord = progression[b % progression.length];
    const barT = b * bar;
    bass(chord.bass, barT);
    bass(chord.bass, barT + beat * 2);
    bell(chord.arp[3] * 2, barT + beat * 0.5);
    for (let s = 0; s < 8; s++) {
      if (!gate[s]) continue;
      const t = barT + s * (beat / 2);
      const vel = s % 2 === 0 ? 1 : 0.7;
      pluck(chord.arp[pick[s]], t, vel);
      if (s === 6) pluck(chord.arp[3] * 2, t, 0.5); // little lift near the turn
    }
  }

  return off.startRendering();
}

let instance: JourneyAudio | null = null;
function get(): JourneyAudio | null {
  if (typeof window === "undefined") return null;
  if (!instance) instance = new JourneyAudio();
  return instance;
}

export type JourneyAudioApi = {
  enabled: boolean;
  unlocked: boolean;
  needsUnlock: boolean;
  currentLine: number;
  toggle: () => void;
  prime: () => void;
  playLine: (i: number) => number;
  stopLine: () => void;
  setSectionActive: (active: boolean) => void;
};

/** Subscribe a component to the shared Journey audio controller. */
export function useJourneyAudio(): JourneyAudioApi | null {
  const ctrl = get();
  const [, bump] = useState(0);

  useEffect(() => {
    if (!ctrl) return;
    return ctrl.subscribe(() => bump((n) => n + 1));
  }, [ctrl]);

  if (!ctrl) return null;
  return {
    enabled: ctrl.enabled,
    unlocked: ctrl.unlocked,
    needsUnlock: ctrl.needsUnlock,
    currentLine: ctrl.currentLine,
    toggle: () => ctrl.toggle(),
    prime: () => ctrl.prime(),
    playLine: (i) => ctrl.playLine(i),
    stopLine: () => ctrl.stopLine(),
    setSectionActive: (a) => ctrl.setSectionActive(a),
  };
}
