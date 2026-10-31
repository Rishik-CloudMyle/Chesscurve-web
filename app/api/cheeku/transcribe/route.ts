import {
  MAX_RECORDING_BYTES,
  TRANSCRIBES_PER_WINDOW,
  TRANSCRIBE_MODEL,
  TRANSCRIBE_PROMPT,
  SESSION_WINDOW_MS,
} from "@/lib/cheeku/config";
import { apiKey, clientIp, fail, fetchRetry, limiter, sameSite } from "@/lib/cheeku/server";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Turns one recorded voice question into text.
 *
 * The browser records the visitor's whole question locally and posts it here
 * (multipart field "audio"). Transcribing the COMPLETE recording in one pass
 * is far more accurate than live streaming recognition — the model sees the
 * full sentence, so Hindi / Telugu / Hinglish and names come out right — and
 * the exact text returned is what Cheeku then answers, so what the visitor
 * sees in the chat is what Cheeku understood.
 *
 * Responses: 200 { text } · 400 bad audio · 413 too long · 503 not configured
 * · 429 too many · 403 wrong origin · 502 OpenAI unreachable or refused.
 */

const TRANSCRIBE_URL = "https://api.openai.com/v1/audio/transcriptions";
const allow = limiter(TRANSCRIBES_PER_WINDOW, SESSION_WINDOW_MS);

const EXT: Record<string, string> = {
  "audio/webm": "webm",
  "audio/ogg": "ogg",
  "audio/mp4": "mp4",
  "audio/mpeg": "mp3",
  "audio/wav": "wav",
  "audio/x-m4a": "m4a",
};

export async function POST(req: Request) {
  const key = apiKey();
  if (!key) return fail("not_configured", 503);
  if (!sameSite(req)) return fail("forbidden", 403);
  if (!allow(clientIp(req))) return fail("rate_limited", 429);

  let audio: File | null = null;
  let language: string | null = null;
  try {
    const form = await req.formData();
    const v = form.get("audio");
    audio = v instanceof File ? v : null;
    // the assistant's language menu; only plain ISO-639-1 codes are passed on
    const l = form.get("language");
    language = typeof l === "string" && /^[a-z]{2}$/.test(l) ? l : null;
  } catch {
    /* not multipart */
  }
  if (!audio || audio.size === 0) return fail("bad_audio", 400);
  if (audio.size > MAX_RECORDING_BYTES) return fail("too_long", 413);

  // the API picks the decoder from the file name, so give it a matching extension
  const base = (audio.type || "audio/webm").split(";")[0].trim();
  const ext = EXT[base] ?? "webm";

  const body = new FormData();
  body.append("file", new File([await audio.arrayBuffer()], `question.${ext}`, { type: base }));
  body.append("model", TRANSCRIBE_MODEL);
  body.append("prompt", TRANSCRIBE_PROMPT);
  body.append("response_format", "json");
  body.append("temperature", "0");
  body.append("include[]", "logprobs"); // confidence per token — see heardNoise()
  if (language) body.append("language", language); // visitor picked a language

  const upstream = await fetchRetry(
    TRANSCRIBE_URL,
    { method: "POST", headers: { Authorization: `Bearer ${key}` }, body },
    "transcribe",
  );
  if (!upstream) return fail("upstream", 502);

  const data = (await upstream.json().catch(() => null)) as { text?: string; logprobs?: { logprob?: number }[] } | null;
  if (!upstream.ok || typeof data?.text !== "string") {
    console.error("[cheeku] transcription refused:", upstream.status, JSON.stringify(data).slice(0, 400));
    return fail(upstream.status === 400 ? "bad_audio" : "upstream", upstream.status === 400 ? 400 : 502);
  }

  // a cough, click or breath comes back as an invented question — answer it with "nothing heard"
  const text = heardNoise(data.logprobs) ? "" : data.text.trim();
  return NextResponse.json({ ok: true, text }, { headers: { "Cache-Control": "no-store" } });
}

/**
 * gpt-4o-transcribe never returns "nothing": given only a click, a cough, a
 * breath or room hiss it invents a sentence — and with our ChessCurve prompt
 * a plausible one ("What is the duration of each class?", "What is the fee for
 * the classes?"), which Cheeku then answered, sometimes in another language.
 * Those inventions are low-confidence throughout. Measured (scratch tests,
 * 15 noise clips vs 42 real questions in English / Hindi / Hinglish / Telugu /
 * Tenglish / Tamil / Kannada / Malayalam, clean, quiet and noisy):
 *   noise:  mean token logprob −0.47 … −0.96, worst token −1.75 … −2.4
 *   speech: mean  0.00 … −0.78 (one-word "haan"), worst token  0.00 … −1.22
 * Both must be low to count as noise, so a short real "haan" (low mean, no
 * very unsure token) still gets through.
 */
function heardNoise(logprobs: { logprob?: number }[] | undefined): boolean {
  const lp = (logprobs ?? []).map((t) => t.logprob).filter((v): v is number => typeof v === "number");
  if (!lp.length) return false; // no confidence data: trust the text
  const mean = lp.reduce((a, b) => a + b, 0) / lp.length;
  return mean < -0.4 && Math.min(...lp) < -1.5;
}
