import { NextResponse } from "next/server";
import {
  MAX_OUTPUT_TOKENS,
  REALTIME_MODEL,
  SESSIONS_PER_WINDOW,
  SESSION_WINDOW_MS,
  TRANSCRIBE_MODEL,
  TRANSCRIBE_PROMPT,
  VAD,
  VOICE,
} from "@/lib/cheeku/config";
import { CHEEKU_INSTRUCTIONS, CHEEKU_TOOLS } from "@/lib/cheeku/instructions";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Starts a Cheeku voice session.
 *
 * The browser never sees CHEEKU_OPENAI_API_KEY. This route uses it to mint a
 * short-lived client secret for one Realtime session — with Cheeku's
 * instructions, knowledge and tools fixed server-side so a visitor can't
 * rewrite them — and returns only that secret. The browser then connects to
 * OpenAI directly over WebRTC with it.
 *
 * Responses: 200 { value } · 503 not configured · 429 too many sessions ·
 * 403 wrong origin · 502 OpenAI unreachable or refused.
 */

const CLIENT_SECRETS_URL = "https://api.openai.com/v1/realtime/client_secrets";

// Best-effort per-instance limiter: enough to stop a single tab or script from
// minting sessions in a loop. Each serverless instance keeps its own window.
const recent = new Map<string, number[]>();

function allow(ip: string): boolean {
  const now = Date.now();
  const hits = (recent.get(ip) ?? []).filter((t) => now - t < SESSION_WINDOW_MS);
  if (hits.length >= SESSIONS_PER_WINDOW) {
    recent.set(ip, hits);
    return false;
  }
  hits.push(now);
  recent.set(ip, hits);
  if (recent.size > 5_000) recent.clear(); // bound memory on a long-lived instance
  return true;
}

export async function POST(req: Request) {
  // Only ChessCurve's own variable — deliberately NOT a generic OPENAI_API_KEY
  // that may exist on a machine for some other project.
  const apiKey = process.env.CHEEKU_OPENAI_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  // Only this site's own pages may start sessions (blocks other sites from
  // spending the key through a visitor's browser).
  const origin = req.headers.get("origin");
  // proxies may send a comma-separated list; the first entry is the client-facing host
  const host = (req.headers.get("x-forwarded-host") ?? req.headers.get("host") ?? "").split(",")[0].trim();
  if (origin && host) {
    let originHost = "";
    try {
      originHost = new URL(origin).host; // "null" (sandboxed pages) fails to parse → rejected
    } catch {
      /* unparseable origin */
    }
    if (originHost !== host) {
      return NextResponse.json({ ok: false, error: "forbidden" }, { status: 403 });
    }
  }

  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "local";
  if (!allow(ip)) {
    return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });
  }

  let upstream: Response;
  try {
    upstream = await fetch(CLIENT_SECRETS_URL, {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        session: {
          type: "realtime",
          model: process.env.CHEEKU_REALTIME_MODEL || REALTIME_MODEL,
          instructions: CHEEKU_INSTRUCTIONS,
          output_modalities: ["audio"],
          max_output_tokens: MAX_OUTPUT_TOKENS,
          audio: {
            input: {
              // laptop / phone mics: trims room noise before turn detection sees it
              noise_reduction: { type: "near_field" },
              // transcripts of what the visitor said, for the chat window
              transcription: { model: TRANSCRIBE_MODEL, prompt: TRANSCRIBE_PROMPT },
              // waits for the visitor to finish a thought, not just a pause
              // the browser creates each reply once the transcript is in (to pin the
              // reply language); barge-in still interrupts Cheeku server-side
              turn_detection: { type: "server_vad", ...VAD, create_response: false, interrupt_response: true },
            },
            output: { voice: process.env.CHEEKU_VOICE || VOICE },
          },
          tools: CHEEKU_TOOLS,
          tool_choice: "auto",
        },
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });
  } catch (err) {
    console.error("[cheeku] OpenAI unreachable:", err);
    return NextResponse.json({ ok: false, error: "upstream" }, { status: 502 });
  }

  const data = (await upstream.json().catch(() => null)) as { value?: string; error?: unknown } | null;
  if (!upstream.ok || !data?.value) {
    console.error("[cheeku] client secret refused:", upstream.status, JSON.stringify(data).slice(0, 400));
    return NextResponse.json({ ok: false, error: "upstream" }, { status: 502 });
  }

  return NextResponse.json({ ok: true, value: data.value }, { headers: { "Cache-Control": "no-store" } });
}
