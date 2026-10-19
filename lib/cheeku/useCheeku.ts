"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { IDLE_TIMEOUT_MS, MAX_SESSION_MS } from "./config";

/**
 * Cheeku's live connection: one OpenAI Realtime session over WebRTC.
 *
 * - Lazy: nothing connects (or costs anything) until the visitor sends a
 *   message or turns the mic on.
 * - One audio transceiver is created up front with no track, so the mic can be
 *   switched on or off later with replaceTrack() — no renegotiation — and a
 *   visitor who only types still hears the spoken reply.
 * - Half-duplex: the mic is gated while Cheeku speaks, so Cheeku's own voice
 *   from the speakers is never heard as the visitor (which made it answer
 *   itself / cut in mid-conversation). The visitor can tap the mic to
 *   interrupt.
 * - Every connect attempt carries a generation number; teardown bumps it, so a
 *   slow attempt that finishes after the chat was closed shuts itself down
 *   instead of reviving a hidden, billed session.
 * - Events arrive on the "oai-events" data channel; transcripts of both sides
 *   are folded into `messages` by item id so they render in order.
 * - The `submit_enquiry` tool call is executed here: the lead goes through the
 *   site's own /api/leads route, exactly like the sign-up pop-up.
 * - The connection closes itself after IDLE_TIMEOUT_MS of silence or
 *   MAX_SESSION_MS in total; the transcript stays on screen and the next
 *   message simply opens a new session.
 */

export type CheekuStatus = "idle" | "connecting" | "ready" | "listening" | "thinking" | "speaking";

export type CheekuMessage = {
  id: string;
  role: "user" | "assistant" | "note";
  text: string;
  pending?: boolean;
};

type ServerEvent = {
  type: string;
  item_id?: string;
  audio_start_ms?: number;
  audio_end_ms?: number;
  delta?: string;
  transcript?: string;
  text?: string;
  name?: string;
  call_id?: string;
  arguments?: string;
  error?: { message?: string; code?: string };
  response?: { status?: string; status_details?: { error?: { message?: string } } };
};

const CALLS_URL = "https://api.openai.com/v1/realtime/calls";

/** how long the mic stays gated after Cheeku stops, for speaker tail / room echo */
const UNGATE_MS = 350;
/** a "disconnected" peer often recovers by itself (mobile network handoff) */
const DISCONNECT_GRACE_MS = 5_000;
/** after the visitor stops, wait this long for them to carry on before replying */
const PATIENCE_MS = 600;
/** longest we hold a reply for a slow transcript (it pins the reply language) */
const TRANSCRIPT_WAIT_MS = 1_200;
/** speech shorter than this is a click, cough or breath — not a turn */
const MIN_TURN_MS = 350;
/** Ungate only after Cheeku's audio has actually been quiet on the speakers
    this long (measured), never sooner than UNGATE_MS and never later than
    UNGATE_MAX_MS. */
const QUIET_NEEDED_MS = 300;
const UNGATE_MAX_MS = 2_500;

/* Speech-to-text "hears" these in noise, echo and silence. Fillers are always
   noise; the polite closers only when very short (a real "thank you!" from a
   parent is usually longer and is still answered). */
const FILLER = /^(h+m+|m+h*|u+h+|u+m+|a+h+|o+h+|you|thank you for watching\.?)$/;
const PHANTOM_SHORT = /^(thank you|thanks|bye|bye bye)$/;
function isNoise(text: string, ms: number): boolean {
  const t = text.toLowerCase().replace(/[.!?,।'"…\s]+/g, " ").trim();
  if (!t) return true;
  if (ms > 0 && ms < MIN_TURN_MS) return true;
  if (FILLER.test(t)) return true;
  return PHANTOM_SHORT.test(t) && ms > 0 && ms < 900;
}

const FRIENDLY: Record<string, string> = {
  not_configured: "Cheeku's voice is being set up and will be live very soon. Meanwhile, tap “Sign up” above and our team will call you.",
  rate_limited: "Cheeku is chatting with a lot of families right now. Please try again in a few minutes.",
  forbidden: "Cheeku can only be used on chesscurve.com.",
  upstream: "Cheeku couldn't connect just now. Please check your internet and try again.",
  dropped: "The connection dropped. Check your internet, then type or tap the mic to reconnect.",
  failed: "Cheeku couldn't answer that one. Please try again.",
};

/* Indian scripts → the language to answer in. Devanagari is shared by Hindi and
   Marathi, so that hint lets the model pick between them. Latin script (English,
   Hinglish, Tenglish…) gets no hint: the instructions already mirror the mix. */
const SCRIPTS: [RegExp, string][] = [
  [/\p{Script=Telugu}/u, "Telugu"],
  [/\p{Script=Tamil}/u, "Tamil"],
  [/\p{Script=Kannada}/u, "Kannada"],
  [/\p{Script=Malayalam}/u, "Malayalam"],
  [/\p{Script=Bengali}/u, "Bengali"],
  [/\p{Script=Gujarati}/u, "Gujarati"],
  [/\p{Script=Gurmukhi}/u, "Punjabi"],
  [/\p{Script=Oriya}/u, "Odia"],
  [/\p{Script=Arabic}/u, "Urdu"],
  [/\p{Script=Devanagari}/u, "Hindi (or Marathi, if that is what the visitor is speaking)"],
];
const languageOf = (text: string) => SCRIPTS.find(([re]) => re.test(text))?.[1];

let seq = 0;
const localId = () => `local-${Date.now()}-${++seq}`;

export function useCheeku() {
  const [status, setStatusState] = useState<CheekuStatus>("idle");
  const [messages, setMessages] = useState<CheekuMessage[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [micOn, setMicOn] = useState(false);
  const [muted, setMuted] = useState(false);

  const pcRef = useRef<RTCPeerConnection | null>(null);
  const dcRef = useRef<RTCDataChannel | null>(null);
  const senderRef = useRef<RTCRtpSender | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const micRef = useRef<MediaStream | null>(null);
  const connectingRef = useRef<Promise<boolean> | null>(null);
  const genRef = useRef(0); // bumped by teardown; stale connect attempts check it
  const statusRef = useRef<CheekuStatus>("idle");
  const micOnRef = useRef(false);
  const mutedRef = useRef(false);
  const speakingRef = useRef(false);
  const startingMicRef = useRef(false);
  const responseActiveRef = useRef(false);
  const pendingCreateRef = useRef(false); // a response.create waiting for the active one to finish
  const idleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const sessionTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const ungateTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const disconnectTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const replyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  /** spoken turns committed but not yet answered, by item id (text null = transcript pending) */
  const turnsRef = useRef(new Map<string, { at: number; ms: number; text: string | null }>());
  const userSpeakingRef = useRef(false); // between speech_started and speech_stopped
  const speechStartMsRef = useRef(0);
  const lastTurnMsRef = useRef(0); // length of the last stretch of speech
  const lastLangRef = useRef<string | undefined>(undefined);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const endRef = useRef<(note?: string) => void>(() => {});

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

  /** ask for a reply now, or as soon as the one in progress is done */
  const requestResponse = useCallback(() => {
    if (responseActiveRef.current) pendingCreateRef.current = true;
    else send({ type: "response.create" });
  }, [send]);

  /** Answer now, pinning the reply language when a script made it unambiguous
   *  (the model otherwise drifts to English). */
  const respondTo = useCallback(
    (text: string) => {
      const lang = languageOf(text) ?? lastLangRef.current;
      if (lang) {
        lastLangRef.current = lang;
        send({
          type: "conversation.item.create",
          item: {
            type: "message",
            role: "system",
            content: [{ type: "input_text", text: `The visitor is speaking ${lang}. Reply ONLY in ${lang} (keep names like ChessCurve as they are).` }],
          },
        });
      }
      requestResponse();
    },
    [requestResponse, send],
  );

  /* Reply pipeline for speech (create_response is off server-side).
     Each committed turn waits PATIENCE_MS from the moment the visitor stops
     — in parallel with its transcription — so a parent who pauses between
     sentences is answered once, for the whole thought. If they start talking
     again the reply is held for that turn too. A slow transcript delays the
     reply by at most TRANSCRIPT_WAIT_MS; then Cheeku answers anyway, in the
     last language it saw. Noise turns are dropped before they get here. */
  const tryReply = useCallback(() => {
    if (replyTimer.current) clearTimeout(replyTimer.current);
    if (userSpeakingRef.current) return; // their next commit reschedules this
    const turns = [...turnsRef.current.values()];
    if (!turns.length) return;
    const waiting = turns.find((t) => t.text === null && Date.now() - t.at < TRANSCRIPT_WAIT_MS);
    if (waiting) {
      replyTimer.current = setTimeout(tryReply, 100);
      return;
    }
    turnsRef.current.clear();
    const latest = [...turns].reverse().find((t) => t.text)?.text ?? "";
    respondTo(latest);
  }, [respondTo]);

  const bumpIdle = useCallback(() => {
    if (idleTimer.current) clearTimeout(idleTimer.current);
    idleTimer.current = setTimeout(
      () => endRef.current("Chat paused after a quiet spell. Type or tap the mic to carry on."),
      IDLE_TIMEOUT_MS,
    );
  }, []);

  const settle = useCallback(() => setStatus(micOnRef.current ? "listening" : "ready"), [setStatus]);

  /* iOS Safari only plays audio that was started inside a tap. Create (and
     "play") the element synchronously at the start of a tap handler, before
     any await, so replies are audible for visitors who only type too. */
  const primeAudio = useCallback(() => {
    if (!audioRef.current) {
      const audio = new Audio();
      audio.autoplay = true;
      audio.setAttribute("playsinline", "");
      audioRef.current = audio;
    }
    audioRef.current.muted = mutedRef.current;
    audioRef.current.play().catch(() => {});
    // the echo gate measures Cheeku's playback level; an AudioContext must also
    // be started inside a tap on iOS/Safari
    if (!audioCtxRef.current && typeof AudioContext !== "undefined") {
      try {
        audioCtxRef.current = new AudioContext();
      } catch {
        /* no Web Audio — the gate falls back to a fixed delay */
      }
    }
    audioCtxRef.current?.resume().catch(() => {});
  }, []);

  /* Half-duplex gate. Skipped while muted: nobody can hear Cheeku, so there's
     no echo to keep out and the visitor shouldn't lose their mic. */
  const gateMic = useCallback(
    (closed: boolean) => {
      speakingRef.current = closed;
      if (ungateTimer.current) clearTimeout(ungateTimer.current);
      const track = micRef.current?.getAudioTracks()[0];
      if (!track) return;
      if (closed) {
        if (!mutedRef.current) track.enabled = false;
        return;
      }
      const release = () => {
        send({ type: "input_audio_buffer.clear" }); // drop any echo captured meanwhile
        if (micRef.current?.getAudioTracks()[0] === track) track.enabled = micOnRef.current;
      };
      if (mutedRef.current) return release(); // nothing playing aloud, nothing to echo

      // "Stopped" means the server finished sending — the speakers can still be
      // playing the last words. Reopen the mic only once Cheeku's own audio has
      // measurably gone quiet (or a fixed delay when Web Audio isn't available).
      const started = Date.now();
      let quietSince = 0;
      const an = analyserRef.current;
      const buf = an ? new Float32Array(an.fftSize) : null;
      const tick = () => {
        const now = Date.now();
        let quiet = true;
        if (an && buf) {
          an.getFloatTimeDomainData(buf);
          let sum = 0;
          for (let i = 0; i < buf.length; i++) sum += buf[i] * buf[i];
          quiet = Math.sqrt(sum / buf.length) < 0.01;
        }
        quietSince = quiet ? quietSince || now : 0;
        const waited = now - started;
        const settled = an ? quietSince > 0 && now - quietSince >= QUIET_NEEDED_MS : waited >= 600;
        if ((settled && waited >= UNGATE_MS) || waited >= UNGATE_MAX_MS) release();
        else ungateTimer.current = setTimeout(tick, 50);
      };
      ungateTimer.current = setTimeout(tick, 50);
    },
    [send],
  );

  /* ---------------- tool: submit an enquiry ---------------- */

  const runTool = useCallback(
    async (ev: ServerEvent) => {
      let output: Record<string, unknown> = { ok: false, error: "unknown tool" };
      if (ev.name === "submit_enquiry") {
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
      requestResponse();
    },
    [note, requestResponse, send],
  );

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
        case "input_audio_buffer.speech_started":
          userSpeakingRef.current = true;
          speechStartMsRef.current = ev.audio_start_ms ?? 0;
          if (replyTimer.current) clearTimeout(replyTimer.current); // still talking — hold the reply
          bumpIdle();
          setStatus("listening");
          break;
        case "input_audio_buffer.speech_stopped":
          userSpeakingRef.current = false;
          lastTurnMsRef.current =
            ev.audio_end_ms != null ? Math.max(0, ev.audio_end_ms - speechStartMsRef.current) : 0;
          break;
        case "input_audio_buffer.committed": {
          userSpeakingRef.current = false;
          if (!ev.item_id) break;
          const id = ev.item_id;
          turnsRef.current.set(id, { at: Date.now(), ms: lastTurnMsRef.current, text: null });
          // placeholder so the visitor's words sit above Cheeku's reply
          setMessages((m) => (m.some((x) => x.id === id) ? m : [...m, { id, role: "user", text: "…", pending: true }]));
          setStatus("thinking");
          // patience starts now, while the transcript is still being produced
          if (replyTimer.current) clearTimeout(replyTimer.current);
          replyTimer.current = setTimeout(tryReply, PATIENCE_MS);
          break;
        }
        case "conversation.item.input_audio_transcription.completed": {
          const id = ev.item_id ?? "";
          const text = (ev.transcript ?? "").trim();
          const turn = turnsRef.current.get(id);
          if (isNoise(text, turn?.ms ?? 0)) {
            // a cough, "hmm", a phantom "thank you": no bubble, no reply, and
            // removed from the conversation so Cheeku never answers it later
            turnsRef.current.delete(id);
            setMessages((m) => m.filter((x) => x.id !== id));
            if (id) send({ type: "conversation.item.delete", item_id: id });
            if (!turnsRef.current.size && statusRef.current === "thinking") settle();
            break;
          }
          if (turn) turn.text = text;
          setMessages((m) => m.map((x) => (x.id === id ? { ...x, text, pending: false } : x)));
          break; // tryReply (already scheduled) picks it up
        }
        case "conversation.item.input_audio_transcription.failed": {
          const turn = turnsRef.current.get(ev.item_id ?? "");
          if (turn) turn.text = ""; // no transcript, but the model still heard the audio
          setMessages((m) => m.filter((x) => x.id !== ev.item_id));
          break;
        }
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
          gateMic(true);
          setStatus("speaking");
          break;
        case "output_audio_buffer.stopped":
        case "output_audio_buffer.cleared":
          gateMic(false);
          bumpIdle();
          settle();
          break;
        case "response.function_call_arguments.done":
          void runTool(ev);
          break;
        case "response.done":
          responseActiveRef.current = false;
          if (ev.response?.status === "failed") {
            setError(ev.response.status_details?.error?.message ?? FRIENDLY.failed);
          }
          if (pendingCreateRef.current) {
            pendingCreateRef.current = false;
            send({ type: "response.create" });
          } else if (statusRef.current === "thinking") {
            // a muted or text-only reply never fires output_audio_buffer.stopped
            settle();
          }
          break;
        case "error": {
          const code = ev.error?.code ?? "";
          if (code === "response_cancel_not_active") break; // harmless: nothing to cancel
          if (code === "conversation_already_has_active_response") {
            pendingCreateRef.current = true; // retry when the current one ends
            break;
          }
          console.warn("[cheeku]", code, ev.error?.message);
          setError(FRIENDLY.failed);
          if (statusRef.current === "thinking") settle();
          break;
        }
      }
    },
    [bumpIdle, gateMic, runTool, send, setStatus, settle, tryReply],
  );

  /* ---------------- connection ---------------- */

  const teardown = useCallback(() => {
    genRef.current++; // any connect attempt still in flight is now stale
    for (const t of [idleTimer, sessionTimer, ungateTimer, disconnectTimer, replyTimer]) if (t.current) clearTimeout(t.current);
    turnsRef.current.clear();
    userSpeakingRef.current = false;
    speakingRef.current = false;
    responseActiveRef.current = false;
    pendingCreateRef.current = false;
    micRef.current?.getTracks().forEach((t) => t.stop());
    micRef.current = null;
    dcRef.current?.close();
    pcRef.current?.close();
    dcRef.current = null;
    pcRef.current = null;
    senderRef.current = null;
    if (audioRef.current) audioRef.current.srcObject = null;
    analyserRef.current = null;
    connectingRef.current = null;
    micOnRef.current = false;
    setMicOn(false);
    setStatus("idle");
  }, [setStatus]);

  const end = useCallback(
    (closing?: string) => {
      const wasLive = !!pcRef.current || !!connectingRef.current;
      teardown();
      if (wasLive && closing) note(closing);
    },
    [note, teardown],
  );
  endRef.current = end;

  const connect = useCallback((): Promise<boolean> => {
    if (dcRef.current?.readyState === "open") return Promise.resolve(true);
    if (connectingRef.current) return connectingRef.current;

    const my = genRef.current;
    const stale = () => genRef.current !== my;
    let pc: RTCPeerConnection | null = null;
    const self: { attempt?: Promise<boolean> } = {};

    const attempt: Promise<boolean> = (async () => {
      setError(null);
      setStatus("connecting");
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
          // level meter for the echo gate (not connected to the speakers — the
          // <audio> element does the playing)
          const ctx = audioCtxRef.current;
          if (ctx) {
            try {
              const an = ctx.createAnalyser();
              an.fftSize = 512;
              ctx.createMediaStreamSource(e.streams[0]).connect(an);
              analyserRef.current = an;
            } catch {
              analyserRef.current = null;
            }
          }
        };

        senderRef.current = thisPc.addTransceiver("audio", { direction: "sendrecv" }).sender;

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

        sessionTimer.current = setTimeout(
          () => endRef.current("This chat reached its time limit. Type or tap the mic to start a fresh one."),
          MAX_SESSION_MS,
        );
        bumpIdle();
        setStatus("ready");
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
  }, [bumpIdle, onEvent, setStatus, teardown]);

  /* ---------------- public actions ---------------- */

  /** Stop Cheeku mid-answer (the visitor wants to talk or asked something new). */
  const interrupt = useCallback(() => {
    if (!speakingRef.current && !responseActiveRef.current) return;
    pendingCreateRef.current = false;
    if (responseActiveRef.current) send({ type: "response.cancel" });
    send({ type: "output_audio_buffer.clear" }); // WebRTC: stop what's already playing
    gateMic(false);
    settle();
  }, [gateMic, send, settle]);

  const sendText = useCallback(
    async (text: string) => {
      const t = text.trim();
      if (!t) return;
      primeAudio(); // inside the tap — keeps iOS audio unlocked
      setMessages((m) => [...m, { id: localId(), role: "user", text: t }]);
      if (!(await connect())) return;
      interrupt(); // a new question replaces an answer still in progress
      bumpIdle();
      send({ type: "conversation.item.create", item: { type: "message", role: "user", content: [{ type: "input_text", text: t }] } });
      respondTo(t);
      setStatus("thinking");
    },
    [bumpIdle, connect, interrupt, primeAudio, respondTo, send, setStatus],
  );

  const startMic = useCallback(async () => {
    if (startingMicRef.current || micRef.current) return; // double-tap guard
    startingMicRef.current = true;
    primeAudio();
    setError(null);
    try {
      if (!navigator.mediaDevices?.getUserMedia) {
        setError("Voice needs a secure (https) page in a modern browser. You can still type your question.");
        return;
      }
      let stream: MediaStream;
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
        });
      } catch (err) {
        const name = err instanceof DOMException ? err.name : "";
        setError(
          name === "NotAllowedError" || name === "SecurityError"
            ? "Microphone access is blocked. Allow the mic for this site in your browser settings, or type your question below."
            : name === "NotFoundError"
              ? "No microphone was found on this device. You can type your question below."
              : "Couldn't start the microphone. You can type your question below.",
        );
        return;
      }
      const my = genRef.current;
      if (!(await connect()) || genRef.current !== my) {
        stream.getTracks().forEach((t) => t.stop());
        return;
      }
      micRef.current = stream;
      const track = stream.getAudioTracks()[0];
      // turned on while Cheeku is mid-sentence: stay gated until it finishes
      if (speakingRef.current && !mutedRef.current) track.enabled = false;
      await senderRef.current?.replaceTrack(track);
      micOnRef.current = true;
      setMicOn(true);
      if (!speakingRef.current) setStatus("listening");
      bumpIdle();
    } finally {
      startingMicRef.current = false;
    }
  }, [bumpIdle, connect, primeAudio, setStatus]);

  const stopMic = useCallback(async () => {
    await senderRef.current?.replaceTrack(null);
    micRef.current?.getTracks().forEach((t) => t.stop());
    micRef.current = null;
    micOnRef.current = false;
    setMicOn(false);
    if (statusRef.current === "listening") setStatus(pcRef.current ? "ready" : "idle");
  }, [setStatus]);

  const toggleMute = useCallback(() => {
    mutedRef.current = !mutedRef.current;
    if (audioRef.current) audioRef.current.muted = mutedRef.current;
    setMuted(mutedRef.current);
    // muting mid-answer: no echo any more, so give the visitor their mic back now
    const track = micRef.current?.getAudioTracks()[0];
    if (track && speakingRef.current) track.enabled = mutedRef.current ? micOnRef.current : false;
  }, []);

  useEffect(() => () => teardown(), [teardown]);

  return {
    status,
    messages,
    error,
    micOn,
    muted,
    live: status !== "idle" && status !== "connecting",
    /** open the connection ahead of time (chat opened) so the first words aren't lost */
    warmUp: () => void connect(),
    sendText,
    startMic,
    stopMic,
    interrupt,
    toggleMute,
    end: () => end("Conversation ended. Type or tap the mic any time to start again."),
    dismissError: () => setError(null),
  };
}
