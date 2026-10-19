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
  delta?: string;
  transcript?: string;
  text?: string;
  name?: string;
  call_id?: string;
  arguments?: string;
  error?: { message?: string };
  response?: { status?: string; status_details?: { error?: { message?: string } } };
};

const CALLS_URL = "https://api.openai.com/v1/realtime/calls";

const FRIENDLY: Record<string, string> = {
  not_configured: "Cheeku's voice is being set up and will be live very soon. Meanwhile, tap “Sign up” above and our team will call you.",
  rate_limited: "Cheeku is chatting with a lot of families right now. Please try again in a few minutes.",
  forbidden: "Cheeku can only be used on chesscurve.com.",
  upstream: "Cheeku couldn't connect just now. Please check your internet and try again.",
};

let seq = 0;
const localId = () => `local-${Date.now()}-${++seq}`;

export function useCheeku() {
  const [status, setStatus] = useState<CheekuStatus>("idle");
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
  const idleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const sessionTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const micOnRef = useRef(false);
  const mutedRef = useRef(false);
  const endRef = useRef<(note?: string) => void>(() => {});

  const note = useCallback((text: string) => {
    setMessages((m) => [...m, { id: localId(), role: "note", text }]);
  }, []);

  const send = useCallback((event: object) => {
    const dc = dcRef.current;
    if (dc?.readyState === "open") dc.send(JSON.stringify(event));
  }, []);

  const bumpIdle = useCallback(() => {
    if (idleTimer.current) clearTimeout(idleTimer.current);
    idleTimer.current = setTimeout(
      () => endRef.current("Chat paused after a quiet spell. Type or tap the mic to carry on."),
      IDLE_TIMEOUT_MS,
    );
  }, []);

  const settle = useCallback(() => setStatus(micOnRef.current ? "listening" : "ready"), []);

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
      send({ type: "response.create" });
    },
    [note, send],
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
          bumpIdle();
          setStatus("listening");
          break;
        case "input_audio_buffer.committed":
          // placeholder so the visitor's words sit above Cheeku's reply
          if (ev.item_id) {
            const id = ev.item_id;
            setMessages((m) => (m.some((x) => x.id === id) ? m : [...m, { id, role: "user", text: "…", pending: true }]));
          }
          setStatus("thinking");
          break;
        case "conversation.item.input_audio_transcription.completed": {
          const text = (ev.transcript ?? "").trim();
          setMessages((m) =>
            text
              ? m.map((x) => (x.id === ev.item_id ? { ...x, text, pending: false } : x))
              : m.filter((x) => x.id !== ev.item_id),
          );
          break;
        }
        case "conversation.item.input_audio_transcription.failed":
          setMessages((m) => m.filter((x) => x.id !== ev.item_id));
          break;
        case "response.created":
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
          setStatus("speaking");
          break;
        case "output_audio_buffer.stopped":
        case "output_audio_buffer.cleared":
          bumpIdle();
          settle();
          break;
        case "response.function_call_arguments.done":
          void runTool(ev);
          break;
        case "response.done":
          if (ev.response?.status === "failed") {
            setError(ev.response.status_details?.error?.message ?? "Cheeku couldn't answer that one. Please try again.");
          }
          // a muted or text-only reply never fires output_audio_buffer.stopped
          setStatus((s) => (s === "thinking" ? (micOnRef.current ? "listening" : "ready") : s));
          break;
        case "error":
          console.warn("[cheeku]", ev.error?.message);
          break;
      }
    },
    [bumpIdle, runTool, settle],
  );

  /* ---------------- connection ---------------- */

  const teardown = useCallback(() => {
    if (idleTimer.current) clearTimeout(idleTimer.current);
    if (sessionTimer.current) clearTimeout(sessionTimer.current);
    micRef.current?.getTracks().forEach((t) => t.stop());
    micRef.current = null;
    dcRef.current?.close();
    pcRef.current?.close();
    dcRef.current = null;
    pcRef.current = null;
    senderRef.current = null;
    if (audioRef.current) audioRef.current.srcObject = null;
    connectingRef.current = null;
    micOnRef.current = false;
    setMicOn(false);
    setStatus("idle");
  }, []);

  const end = useCallback(
    (closing?: string) => {
      const wasLive = !!pcRef.current;
      teardown();
      if (wasLive && closing) note(closing);
    },
    [note, teardown],
  );
  endRef.current = end;

  const connect = useCallback((): Promise<boolean> => {
    if (dcRef.current?.readyState === "open") return Promise.resolve(true);
    if (connectingRef.current) return connectingRef.current;

    const attempt = (async () => {
      setError(null);
      setStatus("connecting");
      try {
        const res = await fetch("/api/cheeku/session", { method: "POST" });
        const data = await res.json().catch(() => null);
        if (!res.ok || !data?.value) throw new Error(data?.error ?? "upstream");

        const pc = new RTCPeerConnection();
        pcRef.current = pc;

        const audio = audioRef.current ?? new Audio();
        audio.autoplay = true;
        audio.muted = mutedRef.current;
        audioRef.current = audio;
        pc.ontrack = (e) => {
          audio.srcObject = e.streams[0];
        };

        senderRef.current = pc.addTransceiver("audio", { direction: "sendrecv" }).sender;

        const dc = pc.createDataChannel("oai-events");
        dcRef.current = dc;
        dc.onmessage = onEvent;
        const opened = new Promise<void>((resolve, reject) => {
          dc.onopen = () => resolve();
          setTimeout(() => reject(new Error("upstream")), 15_000);
        });

        pc.onconnectionstatechange = () => {
          if (pc.connectionState === "failed" || pc.connectionState === "disconnected") {
            if (pcRef.current !== pc) return;
            teardown();
            setError("The connection dropped. Check your internet, then type or tap the mic to reconnect.");
          }
        };

        const offer = await pc.createOffer();
        await pc.setLocalDescription(offer);
        const sdp = await fetch(CALLS_URL, {
          method: "POST",
          body: offer.sdp,
          headers: { Authorization: `Bearer ${data.value}`, "Content-Type": "application/sdp" },
        });
        if (!sdp.ok) throw new Error("upstream");
        await pc.setRemoteDescription({ type: "answer", sdp: await sdp.text() });
        await opened;

        sessionTimer.current = setTimeout(
          () => endRef.current("This chat reached its time limit. Type or tap the mic to start a fresh one."),
          MAX_SESSION_MS,
        );
        bumpIdle();
        setStatus("ready");
        return true;
      } catch (err) {
        teardown();
        const code = err instanceof Error ? err.message : "upstream";
        setError(FRIENDLY[code] ?? FRIENDLY.upstream);
        return false;
      } finally {
        connectingRef.current = null;
      }
    })();
    connectingRef.current = attempt;
    return attempt;
  }, [bumpIdle, onEvent, teardown]);

  /* ---------------- public actions ---------------- */

  const sendText = useCallback(
    async (text: string) => {
      const t = text.trim();
      if (!t) return;
      setMessages((m) => [...m, { id: localId(), role: "user", text: t }]);
      if (!(await connect())) return;
      bumpIdle();
      send({ type: "conversation.item.create", item: { type: "message", role: "user", content: [{ type: "input_text", text: t }] } });
      send({ type: "response.create" });
      setStatus("thinking");
    },
    [bumpIdle, connect, send],
  );

  const startMic = useCallback(async () => {
    setError(null);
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
    if (!(await connect())) {
      stream.getTracks().forEach((t) => t.stop());
      return;
    }
    micRef.current = stream;
    await senderRef.current?.replaceTrack(stream.getAudioTracks()[0]);
    micOnRef.current = true;
    setMicOn(true);
    setStatus("listening");
    bumpIdle();
  }, [bumpIdle, connect]);

  const stopMic = useCallback(async () => {
    await senderRef.current?.replaceTrack(null);
    micRef.current?.getTracks().forEach((t) => t.stop());
    micRef.current = null;
    micOnRef.current = false;
    setMicOn(false);
    setStatus((s) => (s === "listening" ? (pcRef.current ? "ready" : "idle") : s));
  }, []);

  const toggleMute = useCallback(() => {
    mutedRef.current = !mutedRef.current;
    if (audioRef.current) audioRef.current.muted = mutedRef.current;
    setMuted(mutedRef.current);
  }, []);

  useEffect(() => () => teardown(), [teardown]);

  return {
    status,
    messages,
    error,
    micOn,
    muted,
    live: status !== "idle" && status !== "connecting",
    sendText,
    startMic,
    stopMic,
    toggleMute,
    end: () => end("Conversation ended. Type or tap the mic any time to start again."),
    dismissError: () => setError(null),
  };
}
