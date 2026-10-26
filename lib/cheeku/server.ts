import { NextResponse } from "next/server";

/**
 * Shared guards for Cheeku's server routes (session + transcribe): the
 * ChessCurve key, same-site check, per-visitor rate limit and a network retry.
 * Server-only: imported by app/api/cheeku/* route handlers, never by components.
 */

/** Only ChessCurve's own variable — never a generic OPENAI_API_KEY that may
 *  exist on a machine for some other project. */
export const apiKey = () => process.env.CHEEKU_OPENAI_API_KEY || "";

export const fail = (error: string, status: number) => NextResponse.json({ ok: false, error }, { status });

/** Only this site's own pages may call (blocks other sites spending the key
 *  through a visitor's browser). Requests without an Origin header (same-origin
 *  GETs, curl) are allowed; a mismatched or "null" origin is not. */
export function sameSite(req: Request): boolean {
  const origin = req.headers.get("origin");
  // proxies may send a comma-separated list; the first entry is the client-facing host
  const host = (req.headers.get("x-forwarded-host") ?? req.headers.get("host") ?? "").split(",")[0].trim();
  if (!origin || !host) return true;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export const clientIp = (req: Request) =>
  (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "local";

/** Best-effort per-instance limiter: stops one tab or script calling in a loop.
 *  Each serverless instance keeps its own window. */
export function limiter(max: number, windowMs: number) {
  const recent = new Map<string, number[]>();
  return (ip: string): boolean => {
    const now = Date.now();
    const hits = (recent.get(ip) ?? []).filter((t) => now - t < windowMs);
    const ok = hits.length < max;
    if (ok) hits.push(now);
    recent.set(ip, hits);
    if (recent.size > 5_000) recent.clear(); // bound memory on a long-lived instance
    return ok;
  };
}

/** fetch with one quick retry on a network-level failure (DNS hiccup, dropped
 *  connection) — not on an HTTP error, which the server actually answered. */
export async function fetchRetry(url: string, init: RequestInit, label: string): Promise<Response | null> {
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      return await fetch(url, { ...init, cache: "no-store", signal: AbortSignal.timeout(20_000) });
    } catch (err) {
      const code = (err as { cause?: { code?: string } })?.cause?.code ?? "";
      console.error(`[cheeku] ${label}: OpenAI unreachable (attempt ${attempt}/2)${code ? ` — ${code}` : ""}`, err);
      if (attempt < 2) await new Promise((r) => setTimeout(r, 400));
    }
  }
  return null;
}
