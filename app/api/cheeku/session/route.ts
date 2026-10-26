import { NextResponse } from "next/server";
import { MAX_OUTPUT_TOKENS, REALTIME_MODEL, SESSIONS_PER_WINDOW, SESSION_WINDOW_MS, VOICE } from "@/lib/cheeku/config";
import { CHEEKU_INSTRUCTIONS, CHEEKU_TOOLS } from "@/lib/cheeku/instructions";
import { apiKey, clientIp, fail, fetchRetry, limiter, sameSite } from "@/lib/cheeku/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Starts a Cheeku session.
 *
 * The browser never sees CHEEKU_OPENAI_API_KEY. This route uses it to mint a
 * short-lived client secret for one Realtime session — with Cheeku's
 * instructions, knowledge and tools fixed server-side so a visitor can't
 * rewrite them — and returns only that secret. The browser then connects to
 * OpenAI directly over WebRTC with it.
 *
 * The session only SPEAKS: every visitor message arrives as text — typed, or
 * a voice question already transcribed by /api/cheeku/transcribe from the
 * complete recording. So there is no live audio input, no server-side turn
 * detection and no streaming transcription: Cheeku answers exactly the text
 * the visitor sees in the chat.
 *
 * Responses: 200 { value } · 503 not configured · 429 too many sessions ·
 * 403 wrong origin · 502 OpenAI unreachable or refused.
 */

const CLIENT_SECRETS_URL = "https://api.openai.com/v1/realtime/client_secrets";
const allow = limiter(SESSIONS_PER_WINDOW, SESSION_WINDOW_MS);

export async function POST(req: Request) {
  const key = apiKey();
  if (!key) return fail("not_configured", 503);
  if (!sameSite(req)) return fail("forbidden", 403);
  if (!allow(clientIp(req))) return fail("rate_limited", 429);

  const body = JSON.stringify({
    session: {
      type: "realtime",
      model: process.env.CHEEKU_REALTIME_MODEL || REALTIME_MODEL,
      instructions: CHEEKU_INSTRUCTIONS,
      output_modalities: ["audio"],
      max_output_tokens: MAX_OUTPUT_TOKENS,
      audio: {
        // no live mic stream: voice questions come in as transcribed text
        input: { turn_detection: null },
        output: { voice: process.env.CHEEKU_VOICE || VOICE },
      },
      tools: CHEEKU_TOOLS,
      tool_choice: "auto",
    },
  });

  const upstream = await fetchRetry(
    CLIENT_SECRETS_URL,
    { method: "POST", headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" }, body },
    "session",
  );
  if (!upstream) return fail("upstream", 502);

  const data = (await upstream.json().catch(() => null)) as { value?: string } | null;
  if (!upstream.ok || !data?.value) {
    console.error("[cheeku] client secret refused:", upstream.status, JSON.stringify(data).slice(0, 400));
    return fail("upstream", 502);
  }

  return NextResponse.json({ ok: true, value: data.value }, { headers: { "Cache-Control": "no-store" } });
}
