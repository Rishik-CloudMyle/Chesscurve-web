"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  IDLE_TIMEOUT_MS,
  MAX_RECORDING_MS,
  MAX_SESSION_MS,
  NO_SPEECH_TIMEOUT_MS,
  SILENCE_TO_SEND_MS,
} from "./config";
import { chosenLanguage, replyLanguage } from "./language";
import { greetingFor } from "./greetings";

/**
 * Cheeku's brain on the page. Three ways to talk to Cheeku, all of which reach
 * the model as TEXT (so what the visitor sees is exactly what Cheeku answers):
 *
 *  1. TYPE           → sent as-is; Cheeku writes back.
 *  2. DICTATE (mic)  → the mic next to Send records one utterance, it is
 *                      transcribed and dropped into the message box for the
 *                      visitor to edit and send — like ChatGPT's mic.
 *  3. VOICE MODE     → the Cheeku button opens a hands-free call (the orb
 *                      screen): listen → transcribe → Cheeku answers OUT LOUD →
 *                      listen again, until the visitor ends it — like
 *                      ChatGPT's voice mode.
 *
 * Voice is recorded locally and the COMPLETE utterance is transcribed in one
 * pass (/api/cheeku/transcribe) — far more accurate than live streaming,
 * especially for Hindi, Telugu and mixed speech — and the mic is never open
 * while Cheeku speaks, so there is no echo.
 *
 * Replies come from one OpenAI Realtime session over WebRTC (receive-only
 * audio + the "oai-events" data channel): opened ahead of time, each reply
 * pinned to the language of THIS message, the `submit_enquiry` tool run via
 * /api/leads, earlier conversation replayed into a renewed session, and the
 * session closed after IDLE_TIMEOUT_MS of quiet or MAX_SESSION_MS in total.
 * Every connect attempt carries a generation number so a slow attempt that
 * finishes after the chat was closed shuts itself down.
 */

export type ReplyMode = "text" | "audio";

export type CheekuStatus =
  | "idle"
  | "connecting"
  | "ready"
  | "listening" // voice mode: recording the visitor
  | "transcribing" // voice mode: turning the recording into text
  | "thinking"
  | "speaking";

/** state of the composer's dictation mic */
export type Dictation = "idle" | "recording" | "transcribing";

export type CheekuMessage = {
  id: string;
  role: "user" | "assistant" | "note";
  text: string;
  pending?: boolean;
};

type ServerEvent = {
  type: string;
  item_id?: string;
  delta?: string;
  transcript?: string;
  text?: string;
  name?: string;
  call_id?: string;
  arguments?: string;
  error?: { message?: string; code?: string };
  response?: {
    status?: string;
    status_details?: { error?: { message?: string } };
    output?: { type: string; content?: { text?: string; transcript?: string }[] }[];
  };
};

/** one stop of a guided tour (several questions asked at once) */
type TourStep = { target: string; faq_question?: string; question?: string };
type Tour = {
  steps: TourStep[]; // stops still to show
  total: number;
  done: number; // stops shown so far
  answered: boolean; // Cheeku has answered the stop on screen
  mode: ReplyMode;
};

type Purpose = "dictate" | "voice";

const CALLS_URL = "https://api.openai.com/v1/realtime/calls";
/** a "disconnected" peer often recovers by itself (mobile network handoff) */
const DISCONNECT_GRACE_MS = 5_000;
/** shortest recording worth sending (a mis-tap is shorter) */
const MIN_RECORDING_MS = 400;
/** voice mode: pause the mic if nobody speaks for this long (saves battery, no cost) */
/** voice call, like ElevenLabs' turn timeout: this long without the visitor
 *  speaking → Cheeku checks in ("are you still there?"); a second time in a
 *  row → the call ends ("The agent ended the conversation") */
const TURN_TIMEOUT_MS = 8_000;
/** longest single spoken turn on a call (dictation keeps MAX_RECORDING_MS) */
const MAX_TURN_MS = 20_000;
/** talk to interrupt: the visitor's voice must be this loud (RMS, after the
 *  browser's echo cancellation) for BARGE_MS to stop Cheeku */
const BARGE_LEVEL = 0.035;
const BARGE_MS = 300;
/** voice mode: gap after Cheeku stops before listening again (speaker tail) */
const RELISTEN_DELAY_MS = 350;
/** guided tour: pause after Cheeku finishes speaking one part before showing the next */
const TOUR_GAP_MS = 250;
/** longest wait for a page change before Cheeku is told to answer (the page
 *  keeps moving in the background) — every ms here is silence on the call */
const TOUR_SHOW_WAIT_MS = 250;
/** guided tour, typed: time to read one written part before the page moves on */
const readingMs = (text: string) => Math.min(10_000, Math.max(3_000, text.split(/\s+/).length * 280));

/* Speech-to-text can "hear" these in near-silence. A recording whose whole
   transcript is one of them is treated as "didn't catch that". */
const PHANTOM = /^(h+m+|m+h*|u+h+|u+m+|a+h+|o+h+|you|thank you for watching|thanks for watching|subtitles by.*)$/;
function isPhantom(text: string): boolean {
  const t = text.toLowerCase().replace(/[.!?,।'"…\s]+/g, " ").trim();
  return !t || PHANTOM.test(t);
}

/** recording container the browser supports (Chrome/Firefox: WebM-Opus; Safari: MP4/AAC) */
function pickMime(): string {
  if (typeof MediaRecorder === "undefined") return "";
  for (const m of ["audio/webm;codecs=opus", "audio/webm", "audio/mp4", "audio/ogg;codecs=opus"]) {
    if (MediaRecorder.isTypeSupported?.(m)) return m;
  }
  return "";
}

const rms = (an: AnalyserNode, buf: Float32Array<ArrayBuffer>) => {
  an.getFloatTimeDomainData(buf);
  let sum = 0;
  for (let i = 0; i < buf.length; i++) sum += buf[i] * buf[i];
  return Math.sqrt(sum / buf.length);
};

const FRIENDLY: Record<string, string> = {
  not_configured: "Cheeku's voice is being set up and will be live very soon. Meanwhile, tap “Book Your Free Demo” at the top of the page and our team will call you.",
  rate_limited: "Cheeku is chatting with a lot of families right now. Please try again in a few minutes.",
  forbidden: "Cheeku can only be used on chesscurve.com.",
  upstream: "Cheeku couldn't connect just now. Please check your internet and try again.",
  dropped: "The connection dropped. Check your internet, then type or tap the mic to reconnect.",
  failed: "Cheeku couldn't answer that one. Please try again.",
  no_speech: "I didn't hear anything. Tap the mic and speak a little closer, or type your question.",
  not_caught: "Sorry, I didn't catch that. Please try again, or type your question.",
  bad_audio: "That recording didn't come through. Please try again.",
  too_long: "That was a long one! Please ask in a shorter message.",
  mic_blocked: "Microphone access is blocked. Allow the mic for this site in your browser settings, or type your question.",
  no_mic: "No microphone was found on this device. You can type your question instead.",
  mic_failed: "Couldn't start the microphone. You can type your question instead.",
  no_voice_support: "Voice needs a secure (https) page in a modern browser. You can still type your question.",
};

let seq = 0;
const localId = () => `local-${Date.now()}-${++seq}`;

type Recording = {
  purpose: Purpose;
  stream: MediaStream;
  recorder: MediaRecorder;
  chunks: Blob[];
  meter: ReturnType<typeof setInterval>;
  source: MediaStreamAudioSourceNode | null;
  startedAt: number;
};

export type ShowOnSite = (target: string, faqQuestion?: string) => Promise<{ ok: boolean; showing?: string; reason?: string }>;

export function useCheeku(
  opts: {
    onDictation?: (text: string) => void;
    /** carries out the show_on_site tool (navigate + scroll + highlight) */
    onShow?: ShowOnSite;
  } = {},
) {
  const [status, setStatusState] = useState<CheekuStatus>("idle");
  const [messages, setMessages] = useState<CheekuMessage[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [dictation, setDictation] = useState<Dictation>("idle");
  const [voiceMode, setVoiceMode] = useState(false);
  const [voicePaused, setVoicePaused] = useState(false); // voice mode with the mic switched off
  const [micLevel, setMicLevel] = useState(0); // 0–1 visitor loudness while recording
  const [outLevel, setOutLevel] = useState(0); // 0–1 Cheeku's loudness while speaking (voice mode)
  const [muted, setMuted] = useState(false);
  // language menu: "auto" follows each message, otherwise pinned (see chosenLanguage)
  const [language, setLanguageState] = useState("auto");

  const pcRef = useRef<RTCPeerConnection | null>(null);
  const dcRef = useRef<RTCDataChannel | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const outAnalyserRef = useRef<AnalyserNode | null>(null);
  const outMeterRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const connectingRef = useRef<Promise<boolean> | null>(null);
  const genRef = useRef(0); // bumped by teardown; stale connect attempts check it
  const statusRef = useRef<CheekuStatus>("idle");
  const mutedRef = useRef(false);
  const languageRef = useRef("auto");
  const speakingRef = useRef(false); // Cheeku's audio is playing
  const silenceStreakRef = useRef(0); // voice call: turns in a row with no speech
  const onSilenceRef = useRef<() => void>(() => {});
  const greetRef = useRef<() => void>(() => {});
  const greetAudioRef = useRef<HTMLAudioElement | null>(null); // the pre-recorded first message
  const bargeRef = useRef<{ timer: ReturnType<typeof setInterval>; src: MediaStreamAudioSourceNode } | null>(null);
  const bargeInRef = useRef<() => void>(() => {});
  const stopBargeInRef = useRef<() => void>(() => {});
  const responseActiveRef = useRef(false);
  const pendingCreateRef = useRef<ReplyMode | null>(null); // a reply waiting for the active one to finish
  const lastModeRef = useRef<ReplyMode>("text");
  const messagesRef = useRef<CheekuMessage[]>([]);
  const skipReplayIdRef = useRef<string | null>(null); // the message about to be sent itself
  const recRef = useRef<Recording | null>(null);
  const startingMicRef = useRef(false);
  /* Voice mode keeps ONE mic stream for the whole call instead of opening and
     closing the mic every turn: each open/close switches Bluetooth earphones
     between music and "call" quality and makes Windows duck other sounds —
     both heard as Cheeku's voice breaking up. Released when the call ends or
     the visitor switches the mic off. */
  const voiceStreamRef = useRef<MediaStream | null>(null);
  const voiceModeRef = useRef(false);
  const voicePausedRef = useRef(false);
  const phantomStreakRef = useRef(0);
  const tourRef = useRef<Tour | null>(null);
  const toolBusyRef = useRef(0); // tools still running (e.g. a page still opening)
  const tourTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const relistenTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const idleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const sessionTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const disconnectTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const endRef = useRef<(note?: string) => void>(() => {});
  const handleRef = useRef<(blob: Blob, purpose: Purpose) => void>(() => {});
  const startRecRef = useRef<(purpose: Purpose) => void>(() => {});
  const onDictationRef = useRef(opts.onDictation);
  onDictationRef.current = opts.onDictation;
  const onShowRef = useRef(opts.onShow);
  onShowRef.current = opts.onShow;

  /** status lives in a ref too, so callbacks never act on a stale value */
  const setStatus = useCallback((s: CheekuStatus) => {
    statusRef.current = s;
    setStatusState(s);
  }, []);

  const note = useCallback((text: string) => {
    setMessages((m) => [...m, { id: localId(), role: "note", text }]);
  }, []);

  const send = useCallback((event: object) => {
    const dc = dcRef.current;
    if (dc?.readyState === "open") dc.send(JSON.stringify(event));
  }, []);

  const settle = useCallback(() => {
    const voiceRec = recRef.current?.purpose === "voice";
    setStatus(voiceRec ? "listening" : pcRef.current ? "ready" : "idle");
  }, [setStatus]);

  const bumpIdle = useCallback(() => {
    if (idleTimer.current) clearTimeout(idleTimer.current);
    idleTimer.current = setTimeout(
      () => endRef.current("Chat paused after a quiet spell. Type or tap the mic to carry on."),
      IDLE_TIMEOUT_MS,
    );
  }, []);

  /** voice mode: listen again once Cheeku has finished (unless paused / ended) */
  const scheduleRelisten = useCallback((delay = RELISTEN_DELAY_MS) => {
    if (relistenTimer.current) clearTimeout(relistenTimer.current);
    relistenTimer.current = setTimeout(() => {
      if (
        voiceModeRef.current &&
        !voicePausedRef.current &&
        !recRef.current &&
        !speakingRef.current &&
        !responseActiveRef.current &&
        !tourRef.current && // mid-tour: the next part comes first
        !toolBusyRef.current &&
        statusRef.current !== "transcribing"
      ) {
        startRecRef.current("voice");
      }
    }, delay);
  }, []);

  /** ask for a reply (text or voice) now, or as soon as the one in progress is done */
  const requestResponse = useCallback(
    (mode: ReplyMode) => {
      lastModeRef.current = mode;
      if (responseActiveRef.current) pendingCreateRef.current = mode;
      else send({ type: "response.create", response: { output_modalities: [mode] } });
    },
    [send],
  );

  /** Put the visitor's message in the conversation and answer it, in the
   *  language of THIS message (an earlier language never sticks). */
  const ask = useCallback(
    (text: string, mode: ReplyMode) => {
      send({ type: "conversation.item.create", item: { type: "message", role: "user", content: [{ type: "input_text", text }] } });
      const lang = chosenLanguage(languageRef.current) ?? replyLanguage(text);
      if (lang) {
        send({
          type: "conversation.item.create",
          item: {
            type: "message",
            role: "system",
            content: [
              {
                type: "input_text",
                text: `Language for this reply: ${lang.name}. ${lang.instruction} Keep names like ChessCurve, Cheeku and Smart Start as they are.`,
              },
            ],
          },
        });
      }
      requestResponse(mode);
      setStatus("thinking");
      bumpIdle();
    },
    [bumpIdle, requestResponse, send, setStatus],
  );

  /* ---------------- guided tour (several questions at once) ----------------
     show_on_site can carry the sections for the visitor's OTHER questions
     ("then"). Cheeku answers one question per stop; when that part has been
     spoken (or, typed, had time to be read) the next section is put on
     screen and Cheeku is told which question to answer next — so the page
     follows what Cheeku is saying. Any new question, interruption or the end
     of the call cancels the tour. */

  const cancelTour = useCallback(() => {
    tourRef.current = null;
    if (tourTimer.current) clearTimeout(tourTimer.current);
    tourTimer.current = null;
  }, []);

  /** show the next stop and ask Cheeku to answer its question */
  const nextStop = useCallback(async () => {
    const tour = tourRef.current;
    const step = tour?.steps.shift();
    if (!tour || !step) return cancelTour();
    tour.done++;
    tour.answered = false;
    setStatus("thinking");
    // Open the next section and ask for the next part at the same time: Cheeku
    // takes ~0.7 s to start talking, so waiting for a page change first left a
    // long silence between parts. Past TOUR_SHOW_WAIT_MS the reply is asked
    // for anyway (the page keeps moving in the background).
    type Shown = Awaited<ReturnType<ShowOnSite>>;
    const showing: Promise<Shown> = onShowRef.current
      ? onShowRef.current(step.target, step.faq_question).catch(() => ({ ok: false, reason: "couldn't open that part of the website" }))
      : Promise.resolve({ ok: false, reason: "can't show pages here" });
    const shown: Shown = await Promise.race([
      showing,
      new Promise<Shown>((r) => setTimeout(() => r({ ok: true, showing: "the next section (opening now)" }), TOUR_SHOW_WAIT_MS)),
    ]);
    if (tourRef.current !== tour) return; // cancelled while the page was moving
    const question = step.question ? `the visitor's question "${step.question}"` : "the visitor's next question";
    send({
      type: "conversation.item.create",
      item: {
        type: "message",
        role: "system",
        content: [
          {
            type: "input_text",
            text:
              `Guided tour, part ${tour.done} of ${tour.total}: ` +
              (shown.ok ? `now on screen: ${shown.showing}. ` : `that section couldn't be shown (${shown.reason}), so don't mention the page. `) +
              `Answer ONLY ${question} now, in 1–2 short sentences, in the same language as your previous answer. Don't call show_on_site. ` +
              (tour.steps.length ? "Don't answer the remaining questions yet — they come next." : "This is the last part: you may end with one short next step."),
          },
        ],
      },
    });
    requestResponse(tour.mode);
    bumpIdle();
  }, [bumpIdle, cancelTour, requestResponse, send, setStatus]);

  /** A reply (and its audio) has finished. Mid-tour, move on to the next stop
   *  after `waitMs`. Returns "next", "finished" (the last part was just
   *  answered) or "none" (no tour, or this wasn't the answer to a stop). */
  const tourTurnEnded = useCallback(
    (waitMs: number): "next" | "finished" | "none" => {
      const tour = tourRef.current;
      if (!tour?.answered || speakingRef.current || responseActiveRef.current || pendingCreateRef.current) return "none";
      if (!tour.steps.length) {
        cancelTour();
        return "finished";
      }
      tour.answered = false;
      if (tourTimer.current) clearTimeout(tourTimer.current);
      tourTimer.current = setTimeout(() => {
        if (tourRef.current !== tour) return;
        // audio started late: the end of it will move the tour on instead
        if (speakingRef.current || responseActiveRef.current) return void (tour.answered = true);
        void nextStop();
      }, waitMs);
      return "next";
    },
    [cancelTour, nextStop],
  );

  /* iOS Safari only plays audio (and runs an AudioContext) that was started
     inside a tap. Create both synchronously at the start of a tap handler. */
  const primeAudio = useCallback(() => {
    if (!audioRef.current) {
      const audio = new Audio();
      audio.autoplay = true;
      audio.setAttribute("playsinline", "");
      audioRef.current = audio;
    }
    audioRef.current.muted = mutedRef.current;
    audioRef.current.play().catch(() => {});
    if (!audioCtxRef.current && typeof AudioContext !== "undefined") {
      try {
        audioCtxRef.current = new AudioContext();
      } catch {
        /* no Web Audio — recording still works, without auto-stop or orb motion */
      }
    }
    audioCtxRef.current?.resume().catch(() => {});
  }, []);

  /** level meter on Cheeku's own voice, for the voice-mode orb */
  const ensureOutMeter = useCallback(() => {
    const ctx = audioCtxRef.current;
    const stream = audioRef.current?.srcObject;
    if (!outAnalyserRef.current && ctx && stream instanceof MediaStream) {
      try {
        const an = ctx.createAnalyser();
        an.fftSize = 512;
        ctx.createMediaStreamSource(stream).connect(an); // metering only; <audio> plays it
        outAnalyserRef.current = an;
      } catch {
        /* orb just won't pulse with Cheeku's voice */
      }
    }
    if (!outMeterRef.current) {
      const buf = new Float32Array(512);
      // Smoothed (quick to rise, slow to fall) so the orb swells gently with
      // Cheeku's voice instead of jittering on every syllable.
      let smooth = 0;
      outMeterRef.current = setInterval(() => {
        const an = outAnalyserRef.current;
        const raw = an && speakingRef.current ? Math.min(1, rms(an, buf) * 6) : 0;
        smooth = raw > smooth ? smooth * 0.6 + raw * 0.4 : smooth * 0.88 + raw * 0.12;
        setOutLevel(smooth < 0.01 ? 0 : smooth);
      }, 60);
    }
  }, []);

  const stopOutMeter = useCallback(() => {
    if (outMeterRef.current) clearInterval(outMeterRef.current);
    outMeterRef.current = null;
    setOutLevel(0);
  }, []);

  /* ---------------- tool: submit an enquiry ---------------- */

  const runTool = useCallback(
    async (ev: ServerEvent) => {
      let output: Record<string, unknown> = { ok: false, error: "unknown tool" };
      if (ev.name === "show_on_site") {
        // open the page and point at the section while Cheeku explains it
        let args: { target?: string; faq_question?: string; question?: string; then?: TourStep[] } = {};
        try {
          args = JSON.parse(ev.arguments || "{}");
        } catch {
          /* malformed — reported back below */
        }
        const more = (Array.isArray(args.then) ? args.then : [])
          .filter((s) => s && typeof s.target === "string" && s.target !== args.target)
          .slice(0, 4);
        const tour = tourRef.current;
        if (tour && !more.length && tour.steps[0]?.target === args.target) {
          // Cheeku moved the tour on by itself: count that stop as shown
          tour.steps.shift();
          tour.done++;
          tour.answered = false;
        } else if (tour) cancelTour();
        // don't hold Cheeku's answer for a slow page change (see nextStop)
        const showing = onShowRef.current && args.target
          ? onShowRef.current(args.target, args.faq_question).catch(() => ({ ok: false, reason: "couldn't open that part of the website" }))
          : Promise.resolve({ ok: false, reason: "can't show pages here" });
        output = await Promise.race([
          showing,
          new Promise<Record<string, unknown>>((r) => setTimeout(() => r({ ok: true, showing: "that part of the website (opening now)" }), TOUR_SHOW_WAIT_MS)),
        ]);
        if (more.length) {
          const total = more.length + 1;
          tourRef.current = { steps: more, total, done: 1, answered: false, mode: lastModeRef.current };
          output.note =
            `${output.ok ? `Part 1 of ${total} is on screen.` : `Part 1 of ${total} couldn't be shown, so don't mention the page.`} ` +
            `Answer ONLY the visitor's first question${args.question ? ` ("${args.question}")` : ""} now, in 1–2 short sentences. ` +
            "Don't answer the other questions yet: each one will be put on screen for you, in turn, when you finish.";
        } else if (output.ok) {
          output.note = "It is on screen now. Answer the visitor briefly; don't call show_on_site again for it.";
        }
      } else if (ev.name === "submit_enquiry") {
        let args: Record<string, string> = {};
        try {
          args = JSON.parse(ev.arguments || "{}");
        } catch {
          /* malformed arguments — reported back below */
        }
        try {
          const res = await fetch("/api/leads", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              source: "founder_modal",
              parentName: args.parentName,
              whatsapp: (args.whatsapp ?? "").replace(/[^\d]/g, ""),
              country: args.country,
              plan: "cheeku-assistant",
              page: window.location.pathname,
            }),
          });
          const data = await res.json().catch(() => null);
          output = res.ok ? { ok: true } : { ok: false, error: data?.error ?? "could not save" };
          if (res.ok) note("✓ Your details were sent to the ChessCurve team.");
        } catch {
          output = { ok: false, error: "network error" };
        }
      }
      send({ type: "conversation.item.create", item: { type: "function_call_output", call_id: ev.call_id, output: JSON.stringify(output) } });
      // the response that called the tool may still be open — queue, don't collide
      requestResponse(lastModeRef.current);
    },
    [cancelTour, note, requestResponse, send],
  );

  /* ---------------- talk to interrupt ----------------
     While Cheeku speaks on a call, the call's open mic is watched: sustained
     speech clearly above the echo the browser leaves after its echo
     cancellation stops Cheeku and starts listening (ElevenLabs' "Talk to
     interrupt"). The echo estimate starts from the first moments of Cheeku's
     speech and keeps adapting on quieter frames. */

  const stopBargeIn = useCallback(() => {
    const b = bargeRef.current;
    if (!b) return;
    clearInterval(b.timer);
    b.src.disconnect();
    bargeRef.current = null;
  }, []);

  const startBargeIn = useCallback(() => {
    stopBargeIn();
    const stream = voiceStreamRef.current;
    const ctx = audioCtxRef.current;
    if (!voiceModeRef.current || voicePausedRef.current || !stream || !ctx) return;
    let src: MediaStreamAudioSourceNode;
    let an: AnalyserNode;
    try {
      src = ctx.createMediaStreamSource(stream);
      an = ctx.createAnalyser();
      an.fftSize = 1024;
      src.connect(an);
    } catch {
      return;
    }
    const buf = new Float32Array(an.fftSize);
    const t0 = Date.now();
    let echo = 0.004;
    let voiced = 0;
    const timer = setInterval(() => {
      const level = rms(an, buf);
      if (Date.now() - t0 < 250) {
        echo = Math.max(echo, level); // calibrate on the first moments
        return;
      }
      if (level > Math.max(BARGE_LEVEL, echo * 3)) {
        voiced += 50;
        if (voiced >= BARGE_MS) {
          stopBargeIn();
          bargeInRef.current();
        }
      } else {
        voiced = Math.max(0, voiced - 50);
        echo = echo * 0.97 + level * 0.03;
      }
    }, 50);
    bargeRef.current = { timer, src };
  }, [stopBargeIn]);
  stopBargeInRef.current = stopBargeIn;

  /* ---------------- server events ---------------- */

  const onEvent = useCallback(
    (raw: MessageEvent) => {
      let ev: ServerEvent;
      try {
        ev = JSON.parse(raw.data);
      } catch {
        return;
      }
      switch (ev.type) {
        case "response.created":
          responseActiveRef.current = true;
          setStatus("thinking");
          break;
        case "response.output_audio_transcript.delta":
        case "response.output_text.delta": {
          const id = ev.item_id ?? "assistant";
          const delta = ev.delta ?? "";
          setMessages((m) =>
            m.some((x) => x.id === id)
              ? m.map((x) => (x.id === id ? { ...x, text: x.text + delta } : x))
              : [...m, { id, role: "assistant", text: delta }],
          );
          break;
        }
        case "response.output_audio_transcript.done":
        case "response.output_text.done": {
          const id = ev.item_id ?? "assistant";
          const text = ev.transcript ?? ev.text ?? "";
          setMessages((m) =>
            m.some((x) => x.id === id)
              ? m.map((x) => (x.id === id ? { ...x, text } : x))
              : [...m, { id, role: "assistant", text }],
          );
          break;
        }
        case "output_audio_buffer.started":
          speakingRef.current = true;
          // e.g. the greeting while the mic had just opened: nothing said yet
          if (recRef.current?.purpose === "voice") finishRecording(false);
          setStatus("speaking");
          startBargeIn();
          break;
        case "output_audio_buffer.stopped":
        case "output_audio_buffer.cleared":
          speakingRef.current = false;
          stopBargeIn();
          bumpIdle();
          settle();
          // mid-tour: show the next part; otherwise (voice mode) back to listening
          if (ev.type === "output_audio_buffer.cleared" || tourTurnEnded(TOUR_GAP_MS) !== "next") scheduleRelisten();
          break;
        case "response.function_call_arguments.done":
          toolBusyRef.current++;
          void runTool(ev).finally(() => toolBusyRef.current--);
          break;
        case "response.done":
          responseActiveRef.current = false;
          if (ev.response?.status === "failed") {
            setError(ev.response.status_details?.error?.message ?? FRIENDLY.failed);
          }
          if (pendingCreateRef.current) {
            const mode = pendingCreateRef.current;
            pendingCreateRef.current = null;
            send({ type: "response.create", response: { output_modalities: [mode] } });
            break;
          }
          {
            // did this reply actually say something (not just call a tool)?
            const said = (ev.response?.output ?? [])
              .filter((o) => o.type === "message")
              .flatMap((o) => o.content ?? [])
              .map((c) => c.text ?? c.transcript ?? "")
              .join(" ")
              .trim();
            const tour = tourRef.current;
            if (tour && said && ev.response?.status === "completed") tour.answered = true;
            else if (tour && ev.response?.status !== "completed" && ev.response?.status !== undefined) cancelTour();
            const wasThinking = statusRef.current === "thinking";
            if (wasThinking) settle(); // a text reply never fires output_audio_buffer.stopped
            // typed: give the visitor time to read; spoken: the end of the audio moves on
            const step = speakingRef.current ? "none" : tourTurnEnded(tour?.mode === "text" ? readingMs(said) : TOUR_GAP_MS);
            if (step === "finished" || (step === "none" && wasThinking)) {
              scheduleRelisten(900); // voice mode: keep the call going
            }
          }
          break;
        case "error": {
          const code = ev.error?.code ?? "";
          if (code === "response_cancel_not_active") break; // harmless: nothing to cancel
          if (code === "conversation_already_has_active_response") {
            pendingCreateRef.current = lastModeRef.current; // retry when the current one ends
            break;
          }
          console.warn("[cheeku]", code, ev.error?.message);
          setError(FRIENDLY.failed);
          if (statusRef.current === "thinking") settle();
          break;
        }
      }
    },
    [bumpIdle, cancelTour, runTool, scheduleRelisten, send, setStatus, settle, tourTurnEnded],
  );

  /* ---------------- connection ---------------- */

  /** Close the live session (the transcript stays on screen). */
  const teardown = useCallback(() => {
    genRef.current++; // any connect attempt still in flight is now stale
    cancelTour();
    stopBargeIn();
    greetAudioRef.current?.pause();
    greetAudioRef.current = null;
    for (const t of [idleTimer, sessionTimer, disconnectTimer, relistenTimer]) if (t.current) clearTimeout(t.current);
    speakingRef.current = false;
    responseActiveRef.current = false;
    pendingCreateRef.current = null;
    dcRef.current?.close();
    pcRef.current?.close();
    dcRef.current = null;
    pcRef.current = null;
    outAnalyserRef.current = null;
    if (audioRef.current) audioRef.current.srcObject = null;
    connectingRef.current = null;
    settle();
  }, [cancelTour, settle]);

  const connect = useCallback((): Promise<boolean> => {
    if (dcRef.current?.readyState === "open") return Promise.resolve(true);
    if (connectingRef.current) return connectingRef.current;

    const my = genRef.current;
    const stale = () => genRef.current !== my;
    let pc: RTCPeerConnection | null = null;
    const self: { attempt?: Promise<boolean> } = {};

    const attempt: Promise<boolean> = (async () => {
      setError(null);
      if (!recRef.current) setStatus("connecting");
      let openTimer: ReturnType<typeof setTimeout> | undefined;
      try {
        const res = await fetch("/api/cheeku/session", { method: "POST" });
        const data = await res.json().catch(() => null);
        if (stale()) return false;
        if (!res.ok || !data?.value) throw new Error(data?.error ?? "upstream");

        pc = new RTCPeerConnection();
        pcRef.current = pc;
        const thisPc = pc;

        const audio = audioRef.current ?? new Audio();
        audio.autoplay = true;
        audio.setAttribute("playsinline", "");
        audio.muted = mutedRef.current;
        audioRef.current = audio;
        thisPc.ontrack = (e) => {
          audio.srcObject = e.streams[0];
          audio.play().catch(() => {});
          outAnalyserRef.current = null; // new stream — re-meter it
          if (voiceModeRef.current) ensureOutMeter();
        };

        // receive-only: Cheeku's voice comes in; the visitor's never streams out
        thisPc.addTransceiver("audio", { direction: "recvonly" });

        const dc = thisPc.createDataChannel("oai-events");
        dcRef.current = dc;
        dc.onmessage = onEvent;
        const opened = new Promise<void>((resolve, reject) => {
          dc.onopen = () => {
            clearTimeout(openTimer);
            resolve();
          };
          openTimer = setTimeout(() => reject(new Error("upstream")), 15_000);
        });
        opened.catch(() => {}); // handled where awaited; never an unhandled rejection

        thisPc.onconnectionstatechange = () => {
          if (pcRef.current !== thisPc) return;
          const s = thisPc.connectionState;
          if (s === "connected") {
            if (disconnectTimer.current) clearTimeout(disconnectTimer.current);
          } else if (s === "failed") {
            teardown();
            setError(FRIENDLY.dropped);
          } else if (s === "disconnected") {
            if (disconnectTimer.current) clearTimeout(disconnectTimer.current);
            disconnectTimer.current = setTimeout(() => {
              if (pcRef.current === thisPc && thisPc.connectionState !== "connected") {
                teardown();
                setError(FRIENDLY.dropped);
              }
            }, DISCONNECT_GRACE_MS);
          }
        };

        const offer = await thisPc.createOffer();
        await thisPc.setLocalDescription(offer);
        const sdp = await fetch(CALLS_URL, {
          method: "POST",
          body: offer.sdp,
          headers: { Authorization: `Bearer ${data.value}`, "Content-Type": "application/sdp" },
        });
        if (stale()) {
          thisPc.close();
          return false;
        }
        if (!sdp.ok) throw new Error("upstream");
        await thisPc.setRemoteDescription({ type: "answer", sdp: await sdp.text() });
        await opened;
        if (stale()) {
          thisPc.close();
          return false;
        }

        // A renewed session starts blank: hand it the conversation so far.
        const history = messagesRef.current.filter(
          (m) =>
            (m.role === "user" || m.role === "assistant") &&
            !m.pending &&
            m.text.trim() &&
            m.id !== skipReplayIdRef.current,
        );
        if (history.length) {
          const lines = history
            .slice(-12)
            .map((m) => `${m.role === "user" ? "Visitor" : "Cheeku"}: ${m.text}`)
            .join("\n");
          send({
            type: "conversation.item.create",
            item: {
              type: "message",
              role: "system",
              content: [
                {
                  type: "input_text",
                  text: `Earlier in this chat (the connection was renewed; continue naturally and don't greet again):\n${lines}`,
                },
              ],
            },
          });
        }

        sessionTimer.current = setTimeout(
          () => endRef.current("This chat reached its time limit. Type or tap the mic to start a fresh one."),
          MAX_SESSION_MS,
        );
        bumpIdle();
        if (statusRef.current === "connecting") setStatus("ready");
        return true;
      } catch (err) {
        clearTimeout(openTimer);
        if (stale()) {
          (pc as RTCPeerConnection | null)?.close();
          return false;
        }
        teardown();
        const code = err instanceof Error ? err.message : "upstream";
        setError(FRIENDLY[code] ?? FRIENDLY.upstream);
        return false;
      } finally {
        if (connectingRef.current === self.attempt) connectingRef.current = null;
      }
    })();
    self.attempt = attempt;
    connectingRef.current = attempt;
    return attempt;
  }, [bumpIdle, ensureOutMeter, onEvent, send, setStatus, teardown]);

  /* ---------------- recording (dictation + voice mode) ---------------- */

  const releaseVoiceMic = useCallback(() => {
    voiceStreamRef.current?.getTracks().forEach((t) => t.stop());
    voiceStreamRef.current = null;
  }, []);

  /** Stop recording; `sendIt` processes it, otherwise it's discarded. */
  const finishRecording = useCallback(
    (sendIt: boolean, reason?: string) => {
      const r = recRef.current;
      if (!r) return;
      recRef.current = null;
      clearInterval(r.meter);
      r.source?.disconnect();
      setMicLevel(0);
      const use = sendIt && Date.now() - r.startedAt >= MIN_RECORDING_MS;
      if (r.purpose === "dictate") setDictation(use ? "transcribing" : "idle");
      const done = () => {
        // the voice call's shared mic stays open between turns
        if (r.stream !== voiceStreamRef.current) r.stream.getTracks().forEach((t) => t.stop());
        if (use && r.chunks.length) {
          handleRef.current(new Blob(r.chunks, { type: r.recorder.mimeType || "audio/webm" }), r.purpose);
        }
      };
      if (r.recorder.state !== "inactive") {
        r.recorder.onstop = done; // fires after the final chunk is delivered
        r.recorder.stop();
      } else done();
      if (reason) setError(FRIENDLY[reason] ?? reason);
      if (r.purpose === "voice" && !use) settle();
    },
    [settle],
  );

  const startRecording = useCallback(
    async (purpose: Purpose) => {
      if (recRef.current || startingMicRef.current) return; // double-tap guard
      startingMicRef.current = true;
      setError(null);
      try {
        if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
          setError(FRIENDLY.no_voice_support);
          return;
        }
        let stream: MediaStream;
        const kept = voiceStreamRef.current;
        try {
          stream =
            purpose === "voice" && kept?.getAudioTracks().some((t) => t.readyState === "live")
              ? kept
              : await navigator.mediaDevices.getUserMedia({
                  audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true, channelCount: 1 },
                });
          if (purpose === "voice" && stream !== kept) {
            kept?.getTracks().forEach((t) => t.stop());
            voiceStreamRef.current = stream;
          }
        } catch (err) {
          const name = err instanceof DOMException ? err.name : "";
          setError(
            name === "NotAllowedError" || name === "SecurityError"
              ? FRIENDLY.mic_blocked
              : name === "NotFoundError"
                ? FRIENDLY.no_mic
                : FRIENDLY.mic_failed,
          );
          if (purpose === "voice") {
            voicePausedRef.current = true;
            setVoicePaused(true);
          }
          return;
        }
        // ended / paused while the permission prompt was up
        if (purpose === "voice" && (!voiceModeRef.current || voicePausedRef.current)) {
          releaseVoiceMic();
          return;
        }
        // Cheeku is already talking (the greeting beat the permission prompt):
        // listen for an interruption instead; the turn starts when it finishes
        if (purpose === "voice" && speakingRef.current) {
          startBargeIn();
          return;
        }

        void connect(); // warm the reply session in parallel — recording never waits

        const mime = pickMime();
        const recorder = new MediaRecorder(stream, mime ? { mimeType: mime, audioBitsPerSecond: 64_000 } : undefined);
        const chunks: Blob[] = [];
        recorder.ondataavailable = (e) => {
          if (e.data.size) chunks.push(e.data);
        };

        // Level meter + auto-send. Speech = clearly louder than the room's
        // background noise, which is tracked continuously (not just at the
        // start: in voice mode the mic reopens right after Cheeku stops, and
        // a speaker tail in those first moments used to set the bar so high
        // that a normal voice never counted). The estimate drops at once when
        // the room goes quiet and creeps up only slowly, and only on non-speech
        // moments. After the visitor has spoken, SILENCE_TO_SEND_MS of quiet
        // ends the recording.
        const ctx = audioCtxRef.current;
        let analyser: AnalyserNode | null = null;
        let source: MediaStreamAudioSourceNode | null = null;
        if (ctx) {
          try {
            source = ctx.createMediaStreamSource(stream);
            analyser = ctx.createAnalyser();
            analyser.fftSize = 1024;
            source.connect(analyser);
          } catch {
            analyser = null;
          }
        }
        const buf = analyser ? new Float32Array(analyser.fftSize) : null;
        const startedAt = Date.now();
        const noSpeechMs = purpose === "voice" ? TURN_TIMEOUT_MS : NO_SPEECH_TIMEOUT_MS;
        const maxMs = purpose === "voice" ? MAX_TURN_MS : MAX_RECORDING_MS;
        let floor = 0.003; // background noise estimate (RMS)
        let shown = 0; // smoothed level for the UI
        let voicedMs = 0;
        let heard = false;
        const recent: number[] = []; // the last ~3s of levels, for the room level
        let lastVoice = startedAt;
        const meter = setInterval(() => {
          const now = Date.now();
          const elapsed = now - startedAt;
          if (elapsed >= maxMs) return finishRecording(true);
          if (!analyser || !buf) return; // no meter: the visitor taps to finish
          const level = rms(analyser, buf);
          shown = shown * 0.55 + Math.min(1, level * 14) * 0.45;
          setMicLevel(shown);
          // speech bar: 2.5× the background, but never above what a soft voice
          // on a laptop mic reaches (0.03), nor so low that hiss counts (0.006)
          const threshold = Math.min(0.03, Math.max(0.006, floor * 2.5));
          if (level < floor) floor = floor * 0.5 + level * 0.5; // room got quieter: follow at once
          else if (level < threshold) floor = floor * 0.98 + level * 0.02; // slow creep, non-speech only
          if (elapsed < 150) return; // let the mic settle
          // The room's own level = the quietest fifth of the last ~3s. Steady
          // noise (a fan, traffic, a TV) is learned however loud it is — the
          // floor above can't climb past the soft-voice cap, so such noise used
          // to count as talking and held the mic open until the time cap. Being
          // relative to the room, not to the voice, it also survives the
          // browser's auto-gain turning the mic down mid-sentence.
          recent.push(level);
          if (recent.length > 60) recent.shift();
          const room = [...recent].sort((a, b) => a - b)[Math.floor(recent.length * 0.2)];
          if (level > Math.max(threshold, room * 2.2)) {
            voicedMs += 50;
            // a click, tap or short cough is shorter; anything that still slips
            // through is caught by the transcriber's confidence check (server)
            if (voicedMs >= 300) heard = true;
            lastVoice = now;
          } else if (heard && level > Math.max(threshold * 0.6, room * 1.6)) {
            lastVoice = now; // trailing-off syllables still count as talking
          } else if (!heard) {
            voicedMs = Math.max(0, voicedMs - 25);
          }
          if (heard && now - lastVoice >= SILENCE_TO_SEND_MS) finishRecording(true);
          else if (!heard && elapsed >= noSpeechMs) {
            if (purpose === "voice") {
              // nobody spoke: Cheeku checks in, and ends the call the second time
              finishRecording(false);
              onSilenceRef.current();
            } else finishRecording(false, "no_speech");
          }
        }, 50);

        recorder.start(250);
        recRef.current = { purpose, stream, recorder, chunks, meter, source, startedAt };
        if (purpose === "voice") setStatus("listening");
        else setDictation("recording");
        bumpIdle();
      } finally {
        startingMicRef.current = false;
      }
    },
    [bumpIdle, connect, finishRecording, releaseVoiceMic, setStatus],
  );
  startRecRef.current = (purpose) => void startRecording(purpose);

  /** transcribe one recording → text, or an error code */
  const transcribe = useCallback(async (blob: Blob): Promise<{ text: string } | { error: string }> => {
    try {
      const ext = blob.type.includes("mp4") ? "mp4" : blob.type.includes("ogg") ? "ogg" : "webm";
      const form = new FormData();
      form.append("audio", blob, `question.${ext}`);
      if (languageRef.current !== "auto") form.append("language", languageRef.current);
      const res = await fetch("/api/cheeku/transcribe", { method: "POST", body: form });
      const data = await res.json().catch(() => null);
      if (!res.ok || typeof data?.text !== "string") return { error: data?.error ?? "upstream" };
      return { text: data.text.trim() };
    } catch {
      return { error: "upstream" };
    }
  }, []);

  /** what happens to a finished recording */
  const handleRecording = useCallback(
    async (blob: Blob, purpose: Purpose) => {
      if (purpose === "dictate") {
        const r = await transcribe(blob);
        setDictation("idle");
        if ("error" in r) return setError(FRIENDLY[r.error] ?? FRIENDLY.not_caught);
        if (isPhantom(r.text)) return setError(FRIENDLY.not_caught);
        onDictationRef.current?.(r.text); // into the message box, for the visitor to send
        return;
      }

      // voice mode: show what was heard, then Cheeku answers it out loud
      if (!voiceModeRef.current) return;
      const id = localId();
      skipReplayIdRef.current = id;
      setMessages((m) => [...m, { id, role: "user", text: "…", pending: true }]);
      setStatus("transcribing");
      const r = await transcribe(blob);
      if (!voiceModeRef.current) {
        setMessages((m) => m.filter((x) => x.id !== id)); // call ended meanwhile
        return;
      }
      if ("error" in r || isPhantom(r.text)) {
        setMessages((m) => m.filter((x) => x.id !== id));
        // only noise (a cough, a click — the server returns no text): not a turn, just keep listening
        if (!("error" in r) && !r.text) {
          settle();
          scheduleRelisten(100);
          return;
        }
        // a cough / "hmm" / a blip: keep the call going quietly (a couple of times)
        if (!("error" in r) && phantomStreakRef.current < 2) {
          phantomStreakRef.current++;
          settle();
          scheduleRelisten(100);
          return;
        }
        phantomStreakRef.current = 0;
        setError("error" in r ? (FRIENDLY[r.error] ?? FRIENDLY.not_caught) : FRIENDLY.not_caught);
        settle();
        scheduleRelisten(600);
        return;
      }
      phantomStreakRef.current = 0;
      silenceStreakRef.current = 0;
      setMessages((m) => m.map((x) => (x.id === id ? { ...x, text: r.text, pending: false } : x)));
      if (!(await connect()) || !voiceModeRef.current) return;
      cancelTour(); // a new question replaces any tour in progress
      if (speakingRef.current || responseActiveRef.current) {
        if (responseActiveRef.current) send({ type: "response.cancel" });
        send({ type: "output_audio_buffer.clear" });
        pendingCreateRef.current = null;
      }
      ask(r.text, "audio");
    },
    [ask, cancelTour, connect, scheduleRelisten, send, setStatus, settle, transcribe],
  );
  handleRef.current = (blob, purpose) => void handleRecording(blob, purpose);

  /* ---------------- public actions ---------------- */

  /** Stop Cheeku mid-answer. */
  const interrupt = useCallback(() => {
    cancelTour();
    const g = greetAudioRef.current;
    if (g) {
      greetAudioRef.current = null;
      g.pause();
      speakingRef.current = false;
    }
    if (!speakingRef.current && !responseActiveRef.current) return;
    pendingCreateRef.current = null;
    if (responseActiveRef.current) send({ type: "response.cancel" });
    send({ type: "output_audio_buffer.clear" }); // WebRTC: stop what's already playing
    speakingRef.current = false;
    settle();
  }, [cancelTour, send, settle]);

  const sendText = useCallback(
    async (text: string) => {
      const t = text.trim();
      if (!t) return;
      const id = localId();
      skipReplayIdRef.current = id;
      setMessages((m) => [...m, { id, role: "user", text: t }]);
      silenceStreakRef.current = 0;
      if (!(await connect())) return;
      interrupt();
      if (voiceModeRef.current) {
        // typed during a voice call: drop what the mic was catching, answer out loud
        if (recRef.current?.purpose === "voice") finishRecording(false);
        ask(t, "audio");
      } else ask(t, "text"); // typed question → written answer, no voice
    },
    [ask, connect, finishRecording, interrupt],
  );

  /** composer mic: tap to dictate, tap again (or pause) to drop the words into the box */
  const toggleDictation = useCallback(() => {
    if (recRef.current?.purpose === "dictate") return finishRecording(true);
    if (recRef.current || dictation === "transcribing") return;
    primeAudio(); // inside the tap (iOS)
    void startRecording("dictate");
  }, [dictation, finishRecording, primeAudio, startRecording]);

  /** open the voice-mode call screen and start listening */
  const enterVoiceMode = useCallback(() => {
    primeAudio(); // inside the tap (iOS)
    if (recRef.current?.purpose === "dictate") finishRecording(false);
    voiceModeRef.current = true;
    voicePausedRef.current = false;
    phantomStreakRef.current = 0;
    setVoiceMode(true);
    setVoicePaused(false);
    setError(null);
    interrupt();
    ensureOutMeter();
    silenceStreakRef.current = 0;
    // Like an ElevenLabs agent's "first message", Cheeku greets a new call at
    // once — a pre-recorded line in Cheeku's voice (lib/cheeku/greetings.ts),
    // started inside the tap so iOS allows it. The mic opens meanwhile, but
    // only listens for an interruption until the greeting ends.
    const fresh = !messagesRef.current.some((m) => m.role === "user" || m.role === "assistant");
    if (fresh) {
      const g = greetingFor(languageRef.current);
      const a = new Audio(g.audio);
      a.muted = mutedRef.current;
      greetAudioRef.current = a;
      speakingRef.current = true;
      setStatus("speaking");
      setMessages((m) => [...m, { id: localId(), role: "assistant", text: g.text }]);
      const done = () => {
        if (greetAudioRef.current !== a) return; // interrupted
        greetAudioRef.current = null;
        speakingRef.current = false;
        stopBargeInRef.current();
        settle();
        scheduleRelisten();
      };
      a.onended = done;
      a.onerror = done;
      a.play().catch(done);
      void connect().then((ok) => {
        if (ok && voiceModeRef.current) greetRef.current();
      });
    }
    void startRecording("voice");
  }, [connect, ensureOutMeter, finishRecording, interrupt, primeAudio, scheduleRelisten, setStatus, settle, startRecording]);

  /** end the call: stop listening and stop Cheeku talking; the transcript stays */
  const exitVoiceMode = useCallback(() => {
    voiceModeRef.current = false;
    setVoiceMode(false);
    if (relistenTimer.current) clearTimeout(relistenTimer.current);
    if (recRef.current?.purpose === "voice") finishRecording(false);
    stopBargeIn();
    releaseVoiceMic();
    interrupt(); // also stops the greeting
    stopOutMeter();
    settle();
  }, [finishRecording, interrupt, releaseVoiceMic, settle, stopBargeIn, stopOutMeter]);

  /** voice mode: mic on/off */
  const toggleVoiceMic = useCallback(() => {
    if (!voicePausedRef.current) {
      voicePausedRef.current = true;
      setVoicePaused(true);
      if (relistenTimer.current) clearTimeout(relistenTimer.current);
      if (recRef.current?.purpose === "voice") finishRecording(false);
      stopBargeIn();
      releaseVoiceMic(); // "mic off" really frees the microphone
      return;
    }
    voicePausedRef.current = false;
    setVoicePaused(false);
    primeAudio();
    if (!speakingRef.current && !responseActiveRef.current) void startRecording("voice");
  }, [finishRecording, primeAudio, releaseVoiceMic, startRecording]);

  /** voice mode: tapping the orb — interrupt Cheeku / send now / resume */
  const tapOrb = useCallback(() => {
    primeAudio();
    if (speakingRef.current || responseActiveRef.current || tourRef.current) {
      interrupt(); // also stops a tour between parts
      voicePausedRef.current = false;
      setVoicePaused(false);
      void startRecording("voice");
    } else if (recRef.current?.purpose === "voice") {
      finishRecording(true); // "I'm done" — send now
    } else if (voicePausedRef.current) {
      toggleVoiceMic();
    }
  }, [finishRecording, interrupt, primeAudio, startRecording, toggleVoiceMic]);

  const toggleMute = useCallback(() => {
    mutedRef.current = !mutedRef.current;
    if (audioRef.current) audioRef.current.muted = mutedRef.current;
    setMuted(mutedRef.current);
  }, []);

  const end = useCallback(
    (closing?: string) => {
      const wasLive = !!pcRef.current || !!connectingRef.current || !!recRef.current;
      voiceModeRef.current = false;
      setVoiceMode(false);
      stopOutMeter();
      finishRecording(false);
      releaseVoiceMic();
      setDictation("idle");
      teardown();
      setStatus("idle");
      if (wasLive && closing) note(closing);
    },
    [finishRecording, note, releaseVoiceMic, setStatus, stopOutMeter, teardown],
  );
  endRef.current = end;

  /* ---------------- call turn-taking (ElevenLabs-style) ---------------- */

  /** a one-off instruction for the next reply, then the spoken reply */
  const sayNow = (instruction: string) => {
    send({
      type: "conversation.item.create",
      item: { type: "message", role: "system", content: [{ type: "input_text", text: instruction }] },
    });
    requestResponse("audio");
    setStatus("thinking");
  };
  const languageHint = () =>
    chosenLanguage(languageRef.current)?.instruction ??
    "Use the language of the visitor's latest message; if there is none yet, English.";

  // a new call: the greeting was played from a recording — tell the model
  greetRef.current = () =>
    send({
      type: "conversation.item.create",
      item: {
        type: "message",
        role: "system",
        content: [
          {
            type: "input_text",
            text: `A voice call has started and you (Cheeku) have ALREADY greeted the visitor out loud with: "${greetingFor(languageRef.current).text}". Don't greet again — just answer what they ask.`,
          },
        ],
      },
    });

  // TURN_TIMEOUT_MS of silence: check in once; the second time, end the call
  onSilenceRef.current = () => {
    if (!voiceModeRef.current) return;
    silenceStreakRef.current++;
    if (silenceStreakRef.current >= 2) {
      end("The agent ended the conversation");
      return;
    }
    void connect().then((ok) => {
      if (!ok || !voiceModeRef.current) return;
      sayNow(
        `The visitor has been quiet for a few seconds. In ONE short sentence, ask whether they are still there or if there is anything else you can help with. ${languageHint()}`,
      );
    });
  };

  // the visitor talked over Cheeku: stop and listen
  bargeInRef.current = () => {
    if (!voiceModeRef.current || voicePausedRef.current) return;
    interrupt();
    void startRecording("voice");
  };

  useEffect(() => {
    messagesRef.current = messages;
  }, [messages]);

  useEffect(
    () => () => {
      finishRecording(false);
      releaseVoiceMic();
      stopOutMeter();
      teardown();
    },
    [finishRecording, releaseVoiceMic, stopOutMeter, teardown],
  );

  return {
    status,
    messages,
    error,
    muted,
    live: status !== "idle" && status !== "connecting",
    // composer
    dictation,
    micLevel,
    toggleDictation,
    // voice mode
    voiceMode,
    voicePaused,
    outLevel,
    enterVoiceMode,
    exitVoiceMode,
    toggleVoiceMic,
    tapOrb,
    // shared
    warmUp: () => void connect(),
    sendText,
    interrupt,
    toggleMute,
    end: () => end("Conversation ended. Type or tap the mic any time to start again."),
    /** the visitor ended it (assistant's end button): close the session, note it */
    endConversation: () => end("You ended the conversation"),
    language,
    setLanguage: (code: string) => {
      languageRef.current = code;
      setLanguageState(code);
    },
    dismissError: () => setError(null),
  };
}
