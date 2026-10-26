"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  IDLE_TIMEOUT_MS,
  MAX_RECORDING_MS,
  MAX_SESSION_MS,
  NO_SPEECH_TIMEOUT_MS,
  SILENCE_TO_SEND_MS,
} from "./config";
import { replyLanguage } from "./language";

/**
 * Cheeku's brain on the page.
 *
 * TALKING TO CHEEKU — every question reaches the model as TEXT:
 *   - typed  → sent as-is; Cheeku writes back (no voice).
 *   - voice  → tap the mic: the browser records the whole question locally
 *              (starts instantly, nothing clipped), stops by itself after a
 *              short silence (or on a second tap), and the complete recording
 *              is transcribed in one pass by /api/cheeku/transcribe. That exact
 *              text is shown in the chat AND is what Cheeku answers — out loud.
 *   Why not stream the mic live? Streaming recognition hears a sentence in
 *   fragments, splits it at pauses and lets the model "hear" something other
 *   than the transcript on screen — the source of answers to things that were
 *   never said. Whole-recording transcription is markedly more accurate,
 *   especially for Hindi, Telugu and mixed speech, and the mic is never open
 *   while Cheeku speaks, so there is no echo.
 *
 * CHEEKU REPLYING — one OpenAI Realtime session over WebRTC (receive-only
 * audio + the "oai-events" data channel):
 *   - opened ahead of time when the chat opens, so replies start fast;
 *   - each reply carries a language note for THIS message (replyLanguage);
 *   - the `submit_enquiry` tool call is executed here via /api/leads;
 *   - a renewed session is given the earlier conversation, so context holds;
 *   - closes itself after IDLE_TIMEOUT_MS of quiet or MAX_SESSION_MS total.
 *   Every connect attempt carries a generation number; teardown bumps it, so a
 *   slow attempt that finishes after the chat was closed shuts itself down
 *   instead of reviving a hidden, billed session.
 */

export type ReplyMode = "text" | "audio";

export type CheekuStatus =
  | "idle"
  | "connecting"
  | "ready"
  | "listening" // recording the visitor's voice question
  | "transcribing" // turning the recording into text
  | "thinking"
  | "speaking";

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
  response?: { status?: string; status_details?: { error?: { message?: string } } };
};

const CALLS_URL = "https://api.openai.com/v1/realtime/calls";
/** a "disconnected" peer often recovers by itself (mobile network handoff) */
const DISCONNECT_GRACE_MS = 5_000;
/** shortest tap-to-stop recording worth sending (a mis-tap is shorter) */
const MIN_RECORDING_MS = 400;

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

const FRIENDLY: Record<string, string> = {
  not_configured: "Cheeku's voice is being set up and will be live very soon. Meanwhile, tap “Sign up” above and our team will call you.",
  rate_limited: "Cheeku is chatting with a lot of families right now. Please try again in a few minutes.",
  forbidden: "Cheeku can only be used on chesscurve.com.",
  upstream: "Cheeku couldn't connect just now. Please check your internet and try again.",
  dropped: "The connection dropped. Check your internet, then type or tap the mic to reconnect.",
  failed: "Cheeku couldn't answer that one. Please try again.",
  no_speech: "I didn't hear anything. Tap the mic and speak a little closer, or type your question.",
  not_caught: "Sorry, I didn't catch that. Tap the mic and try again, or type your question.",
  bad_audio: "That recording didn't come through. Tap the mic and try again.",
  too_long: "That was a long one! Please ask in a shorter message.",
};

let seq = 0;
const localId = () => `local-${Date.now()}-${++seq}`;

type Recording = {
  stream: MediaStream;
  recorder: MediaRecorder;
  chunks: Blob[];
  meter: ReturnType<typeof setInterval>;
  source: MediaStreamAudioSourceNode | null;
  startedAt: number;
};

export function useCheeku() {
  const [status, setStatusState] = useState<CheekuStatus>("idle");
  const [messages, setMessages] = useState<CheekuMessage[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [micOn, setMicOn] = useState(false); // recording a voice question
  const [level, setLevel] = useState(0); // 0–1 mic loudness while recording
  const [muted, setMuted] = useState(false);

  const pcRef = useRef<RTCPeerConnection | null>(null);
  const dcRef = useRef<RTCDataChannel | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const connectingRef = useRef<Promise<boolean> | null>(null);
  const genRef = useRef(0); // bumped by teardown; stale connect attempts check it
  const statusRef = useRef<CheekuStatus>("idle");
  const mutedRef = useRef(false);
  const speakingRef = useRef(false); // Cheeku's audio is playing
  const responseActiveRef = useRef(false);
  const pendingCreateRef = useRef<ReplyMode | null>(null); // a reply waiting for the active one to finish
  const lastModeRef = useRef<ReplyMode>("text"); // mode of the visitor's latest question
  const messagesRef = useRef<CheekuMessage[]>([]); // for replaying context into a new session
  const skipReplayIdRef = useRef<string | null>(null); // the message about to be sent itself
  const recRef = useRef<Recording | null>(null);
  const startingMicRef = useRef(false);
  const idleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const sessionTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const disconnectTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const endRef = useRef<(note?: string) => void>(() => {});
  const askRef = useRef<(blob: Blob, auto: boolean) => void>(() => {});
  const startMicRef = useRef<() => void>(() => {});
  const autoRetryRef = useRef(0); // silent re-listens after a filler-only auto-send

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

  const settle = useCallback(
    () => setStatus(recRef.current ? "listening" : pcRef.current ? "ready" : "idle"),
    [setStatus],
  );

  const bumpIdle = useCallback(() => {
    if (idleTimer.current) clearTimeout(idleTimer.current);
    idleTimer.current = setTimeout(
      () => endRef.current("Chat paused after a quiet spell. Type or tap the mic to carry on."),
      IDLE_TIMEOUT_MS,
    );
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
      const lang = replyLanguage(text);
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

  /* iOS Safari only plays audio (and runs an AudioContext) that was started
     inside a tap. Create both synchronously at the start of a tap handler,
     before any await. */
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
        /* no Web Audio — recording still works, without auto-stop */
      }
    }
    audioCtxRef.current?.resume().catch(() => {});
  }, []);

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
      requestResponse(lastModeRef.current);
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
        case "response.created":
          responseActiveRef.current = true;
          if (!recRef.current) setStatus("thinking");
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
          if (!recRef.current) setStatus("speaking");
          break;
        case "output_audio_buffer.stopped":
        case "output_audio_buffer.cleared":
          speakingRef.current = false;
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
            const mode = pendingCreateRef.current;
            pendingCreateRef.current = null;
            send({ type: "response.create", response: { output_modalities: [mode] } });
          } else if (statusRef.current === "thinking") {
            settle(); // a text reply never fires output_audio_buffer.stopped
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
    [bumpIdle, runTool, send, setStatus, settle],
  );

  /* ---------------- connection ---------------- */

  /** Close the live session (the transcript stays on screen). Leaves any
   *  recording alone — it can still be sent once a new session is up. */
  const teardown = useCallback(() => {
    genRef.current++; // any connect attempt still in flight is now stale
    for (const t of [idleTimer, sessionTimer, disconnectTimer]) if (t.current) clearTimeout(t.current);
    speakingRef.current = false;
    responseActiveRef.current = false;
    pendingCreateRef.current = null;
    dcRef.current?.close();
    pcRef.current?.close();
    dcRef.current = null;
    pcRef.current = null;
    if (audioRef.current) audioRef.current.srcObject = null;
    connectingRef.current = null;
    setStatus(recRef.current ? "listening" : "idle");
  }, [setStatus]);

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

        // A renewed session (after an idle pause or a dropped connection) starts
        // blank: hand it the conversation so far, so voice and text keep context.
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
        if (!recRef.current && statusRef.current === "connecting") setStatus("ready");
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
  }, [bumpIdle, onEvent, send, setStatus, teardown]);

  /* ---------------- voice questions ---------------- */

  /** Stop recording; `sendIt` uploads the question, otherwise it's discarded. */
  const finishRecording = useCallback(
    /** auto: ended by the silence detector / time cap, not by the visitor's tap */
    (sendIt: boolean, reason?: string, auto = false) => {
      const r = recRef.current;
      if (!r) return;
      recRef.current = null;
      clearInterval(r.meter);
      r.source?.disconnect();
      setLevel(0);
      setMicOn(false);
      const long = Date.now() - r.startedAt >= MIN_RECORDING_MS;
      const done = () => {
        r.stream.getTracks().forEach((t) => t.stop());
        if (sendIt && long && r.chunks.length) {
          askRef.current(new Blob(r.chunks, { type: r.recorder.mimeType || "audio/webm" }), auto);
        }
      };
      if (r.recorder.state !== "inactive") {
        r.recorder.onstop = done; // fires after the final chunk is delivered
        r.recorder.stop();
      } else done();
      if (reason) setError(FRIENDLY[reason] ?? reason);
      if (!(sendIt && long)) settle();
    },
    [settle],
  );

  /** Upload the recording, show what was heard, and have Cheeku answer it aloud. */
  const transcribeAndAsk = useCallback(
    async (blob: Blob, auto: boolean) => {
      const my = genRef.current;
      const id = localId();
      skipReplayIdRef.current = id; // sent explicitly below, not via history replay
      setMessages((m) => [...m, { id, role: "user", text: "…", pending: true }]);
      setStatus("transcribing");
      const drop = (reason: string) => {
        setMessages((m) => m.filter((x) => x.id !== id));
        setError(FRIENDLY[reason] ?? FRIENDLY.not_caught);
        settle();
      };

      let text = "";
      try {
        const ext = blob.type.includes("mp4") ? "mp4" : blob.type.includes("ogg") ? "ogg" : "webm";
        const form = new FormData();
        form.append("audio", blob, `question.${ext}`);
        const res = await fetch("/api/cheeku/transcribe", { method: "POST", body: form });
        const data = await res.json().catch(() => null);
        if (!res.ok || typeof data?.text !== "string") return drop(data?.error ?? "upstream");
        text = data.text.trim();
      } catch {
        return drop("upstream");
      }
      if (isPhantom(text)) {
        // Only "hmm" / a cough was caught and the detector sent it: the visitor
        // is probably still gathering their thoughts — quietly keep listening
        // (once) instead of answering or complaining.
        if (auto && autoRetryRef.current < 1) {
          autoRetryRef.current++;
          setMessages((m) => m.filter((x) => x.id !== id));
          startMicRef.current();
          return;
        }
        return drop("not_caught");
      }
      autoRetryRef.current = 0;

      // exactly what Cheeku will answer
      setMessages((m) => m.map((x) => (x.id === id ? { ...x, text, pending: false } : x)));
      if (genRef.current !== my && !pcRef.current) return settle(); // chat was ended meanwhile
      if (!(await connect())) return;
      if (speakingRef.current || responseActiveRef.current) {
        if (responseActiveRef.current) send({ type: "response.cancel" });
        send({ type: "output_audio_buffer.clear" });
        pendingCreateRef.current = null;
      }
      ask(text, "audio");
    },
    [ask, connect, send, setStatus, settle],
  );
  askRef.current = (blob, auto) => void transcribeAndAsk(blob, auto);

  /* ---------------- public actions ---------------- */

  /** Stop Cheeku mid-answer (the visitor wants to talk or asked something new). */
  const interrupt = useCallback(() => {
    if (!speakingRef.current && !responseActiveRef.current) return;
    pendingCreateRef.current = null;
    if (responseActiveRef.current) send({ type: "response.cancel" });
    send({ type: "output_audio_buffer.clear" }); // WebRTC: stop what's already playing
    speakingRef.current = false;
    settle();
  }, [send, settle]);

  const sendText = useCallback(
    async (text: string) => {
      const t = text.trim();
      if (!t) return;
      const id = localId();
      skipReplayIdRef.current = id;
      setMessages((m) => [...m, { id, role: "user", text: t }]);
      if (!(await connect())) return;
      interrupt(); // a new question replaces an answer still in progress
      ask(t, "text"); // typed question → written answer, no voice
    },
    [ask, connect, interrupt],
  );

  const startMic = useCallback(async () => {
    if (recRef.current || startingMicRef.current) return; // double-tap guard
    startingMicRef.current = true;
    primeAudio(); // inside the tap (iOS)
    setError(null);
    interrupt(); // talking over Cheeku stops Cheeku
    try {
      if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
        setError("Voice needs a secure (https) page in a modern browser. You can still type your question.");
        return;
      }
      let stream: MediaStream;
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true, channelCount: 1 },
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

      void connect(); // warm the reply session in parallel — recording never waits for it

      const mime = pickMime();
      const recorder = new MediaRecorder(stream, mime ? { mimeType: mime, audioBitsPerSecond: 64_000 } : undefined);
      const chunks: Blob[] = [];
      recorder.ondataavailable = (e) => {
        if (e.data.size) chunks.push(e.data);
      };

      // Level meter + auto-send. The first 300ms calibrate the room's noise
      // floor; speech is anything clearly above it. After the visitor has
      // spoken, SILENCE_TO_SEND_MS of quiet sends the question.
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
      let floorSum = 0;
      let floorN = 0;
      let voicedMs = 0;
      let heard = false;
      let lastVoice = startedAt;
      const meter = setInterval(() => {
        const now = Date.now();
        const elapsed = now - startedAt;
        if (elapsed >= MAX_RECORDING_MS) return finishRecording(true, undefined, true);
        if (!analyser || !buf) return; // no meter: the visitor taps to send
        analyser.getFloatTimeDomainData(buf);
        let sum = 0;
        for (let i = 0; i < buf.length; i++) sum += buf[i] * buf[i];
        const rms = Math.sqrt(sum / buf.length);
        setLevel(Math.min(1, rms * 14));
        if (elapsed < 300) {
          floorSum += rms;
          floorN++;
          return;
        }
        const floor = floorN ? floorSum / floorN : 0.004;
        const threshold = Math.min(0.06, Math.max(0.012, floor * 3));
        if (rms > threshold) {
          voicedMs += 50;
          if (voicedMs >= 300) heard = true; // a click or mic tap is shorter
          lastVoice = now;
        } else if (!heard) {
          voicedMs = Math.max(0, voicedMs - 25);
        }
        if (heard && now - lastVoice >= SILENCE_TO_SEND_MS) finishRecording(true, undefined, true);
        else if (!heard && elapsed >= NO_SPEECH_TIMEOUT_MS) finishRecording(false, "no_speech");
      }, 50);

      recorder.start(250);
      recRef.current = { stream, recorder, chunks, meter, source, startedAt };
      setMicOn(true);
      setStatus("listening");
      bumpIdle();
    } finally {
      startingMicRef.current = false;
    }
  }, [bumpIdle, connect, finishRecording, interrupt, primeAudio, setStatus]);

  /** The visitor tapped the mic again: they're done — send what they said. */
  const stopMic = useCallback(() => {
    autoRetryRef.current = 0;
    finishRecording(true);
  }, [finishRecording]);
  startMicRef.current = () => void startMic();

  const toggleMute = useCallback(() => {
    mutedRef.current = !mutedRef.current;
    if (audioRef.current) audioRef.current.muted = mutedRef.current;
    setMuted(mutedRef.current);
  }, []);

  const end = useCallback(
    (closing?: string) => {
      const wasLive = !!pcRef.current || !!connectingRef.current || !!recRef.current;
      finishRecording(false);
      teardown();
      setStatus("idle");
      if (wasLive && closing) note(closing);
    },
    [finishRecording, note, setStatus, teardown],
  );
  endRef.current = end;

  useEffect(() => {
    messagesRef.current = messages;
  }, [messages]);

  useEffect(
    () => () => {
      finishRecording(false);
      teardown();
    },
    [finishRecording, teardown],
  );

  return {
    status,
    messages,
    error,
    micOn,
    level,
    muted,
    live: status !== "idle" && status !== "connecting",
    /** open the reply session ahead of time (chat opened) so answers start fast */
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
