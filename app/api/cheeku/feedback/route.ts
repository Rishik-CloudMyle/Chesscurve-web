import { NextResponse } from "next/server";
import { clientIp, fail, limiter, sameSite } from "@/lib/cheeku/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Cheeku's end-of-conversation rating ("How was this conversation?", 1–5
 * stars, as in the ElevenLabs widget). Nothing personal is sent — just the
 * stars and the page — and it is written to the server log, where the team
 * can read it from the hosting console.
 */

const allow = limiter(30, 10 * 60_000);

export async function POST(req: Request) {
  if (!sameSite(req)) return fail("forbidden", 403);
  if (!allow(clientIp(req))) return fail("rate_limited", 429);
  const body = (await req.json().catch(() => null)) as { rating?: unknown; page?: unknown } | null;
  const rating = Number(body?.rating);
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) return fail("bad_rating", 400);
  const page = typeof body?.page === "string" ? body.page.slice(0, 120) : "";
  console.info(`[cheeku] feedback: ${rating}/5 on ${page || "?"}`);
  return NextResponse.json({ ok: true });
}
