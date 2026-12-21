import { NextResponse } from "next/server";
import {
  MAX_OUTPUT_TOKENS,
  REALTIME_MODEL,
  SESSIONS_PER_WINDOW,
  SESSION_WINDOW_MS,
  TRANSCRIBE_MODEL,
  TRANSCRIBE_PROMPT,
  VOICE,
  VOICE_EAGERNESS,
} from "@/lib/cheeku/config";
import { CHEEKU_CALL_INSTRUCTIONS, CHEEKU_INSTRUCTIONS, CHEEKU_TOOLS, voiceCallInstructions } from "@/lib/cheeku/instructions";
import { LANGUAGES } from "@/lib/cheeku/language";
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
 * Two kinds of session (request body { voice?: boolean, language?: string }):
 *  - chat  (default): Cheeku only SPEAKS/WRITES; visitor messages arrive as
 *    text, so there is no live audio input and no turn detection.
 *  - voice call: the visitor's mic streams live, like ChatGPT voice. OpenAI's
 *    semantic turn detection decides when they've finished (no fixed silence
 *    wait), talking over Cheeku interrupts it server-side, near-field noise
 *    reduction keeps room noise out, and the speech is transcribed alongside
 *    for the on-screen transcript. A language picked in the menu pins both
 *    the transcriber and the replies.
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

  const opts = (await req.json().catch(() => null)) as { voice?: unknown; language?: unknown } | null;
  const voice = opts?.voice === true;
  // only a language from the menu is accepted (never free text into the prompt)
  const pinned = LANGUAGES.find((l) => l.code !== "auto" && l.code === opts?.language) ?? null;

  const input = voice
    ? {
        noise_reduction: { type: "near_field" },
        transcription: {
          model: TRANSCRIBE_MODEL,
          prompt: TRANSCRIBE_PROMPT,
          ...(pinned ? { language: pinned.code } : {}),
        },
        turn_detection: {
          type: "semantic_vad",
          eagerness: VOICE_EAGERNESS,
          // The browser asks for each reply itself, once the visitor's words
          // are transcribed — so the reply language is decided from what was
          // actually said (and pure noise gets no reply at all).
          create_response: false,
          interrupt_response: true,
        },
      }
    : { turn_detection: null }; // chat: messages come in as text

  const body = JSON.stringify({
    session: {
      type: "realtime",
      model: process.env.CHEEKU_REALTIME_MODEL || REALTIME_MODEL,
      instructions: voice ? `${CHEEKU_CALL_INSTRUCTIONS}\n\n${voiceCallInstructions(pinned?.name ?? null)}` : CHEEKU_INSTRUCTIONS,
      output_modalities: ["audio"],
      max_output_tokens: MAX_OUTPUT_TOKENS,
      audio: {
        input,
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
