import { NextResponse } from "next/server";
import { sendToTelecrm, type WebsiteLead } from "@/lib/telecrm";

// needs the Node runtime for outbound fetch with a timeout, and must never be cached
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Lead capture. The three capture points (reserve form, founder modal, footer
 * newsletter) all POST here; this route forwards them to the ChessCurve API.
 *
 * It stays a server-side proxy rather than having the browser call
 * prod.chesscurve.com directly: no CORS to negotiate, the upstream host is not
 * exposed in client bundles, and if the contract changes it changes in one
 * place. The client components are unchanged — they already send exactly the
 * bodies the API documents.
 *
 * Every lead with a phone number is ALSO sent to TeleCRM (lib/telecrm.ts) for
 * the sales team — Cheeku's enquiries included, since they come through here.
 *
 * This replaced a direct Postgres write (lib/db.ts). That connection — and the
 * DATABASE_URL it used — is no longer part of the lead path.
 */

const LEADS_API =
  process.env.LEADS_API_URL ?? "https://prod.chesscurve.com/api/landing-leads";

const TIMEOUT_MS = 10_000;

const SOURCES = new Set(["founder_modal", "reserve_form", "newsletter", "contact_form"]);

/** Trim, drop empties, and cap length so a bad client can't post junk upstream. */
function clean(value: unknown, max = 200): string | undefined {
  if (typeof value !== "string") return undefined;
  const v = value.trim();
  return v ? v.slice(0, max) : undefined;
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid json" }, { status: 400 });
  }

  const source = clean(body.source, 40);
  if (!source || !SOURCES.has(source)) {
    return NextResponse.json({ ok: false, error: "unknown source" }, { status: 400 });
  }

  // A lead is only useful with a way to reach the person. Cheap local guard so
  // an obviously empty submission never leaves our server.
  const whatsapp = clean(body.whatsapp, 40);
  const email = clean(body.email, 200);
  if (!whatsapp && !email) {
    return NextResponse.json({ ok: false, error: "whatsapp or email required" }, { status: 400 });
  }

  // Only the documented fields, and only the ones actually present — the API
  // takes a different subset per source.
  const payload: Record<string, string> = { source };
  const fields: [string, unknown, number][] = [
    ["parentName", body.parentName, 200],
    ["whatsapp", whatsapp, 40],
    ["email", email, 200],
    ["country", body.country, 80],
    ["childName", body.childName, 200],
    ["childAge", body.childAge, 40],
    ["chessLevel", body.chessLevel, 40],
    ["fideRating", body.fideRating, 40],
    ["preferredLanguage", body.preferredLanguage, 40],
    ["semester", body.semester, 40],
    ["city", body.city, 80],
    ["altWhatsapp", clean(body.altWhatsapp, 40)?.replace(/[^\d+]/g, ""), 20],
    ["plan", body.plan, 80],
    ["enquiryType", body.enquiryType, 60],
    ["preferredTime", body.preferredTime, 80],
    ["message", body.message, 1500],
    ["page", body.page, 200],
  ];
  for (const [key, raw, max] of fields) {
    const v = clean(raw, max);
    if (v !== undefined) payload[key] = v;
  }

  // TeleCRM gets the lead in parallel with the ChessCurve API, so the sales
  // team sees it without adding to the visitor's wait.
  const telecrm = sendToTelecrm({ ...payload, source } as WebsiteLead).then((r) => {
    if (!r.ok && !r.skipped) console.error("[leads] TeleCRM did not take the lead:", r.status ?? "", r.detail ?? "");
    return r;
  });

  // The API's reserve_form contract has no country (the form only gained the
  // question for TeleCRM's phone code) — keep its body exactly as documented.
  const upstreamPayload = { ...payload };
  if (source === "reserve_form") delete upstreamPayload.country;
  // The sign-up pop-up gained child / city / level questions for the sales
  // team (TeleCRM); the API still gets exactly the fields it always had.
  // The API has no contact-page contract: it gets the contact as a pop-up lead
  // (name / WhatsApp / country); the message itself goes to TeleCRM.
  if (source === "contact_form") upstreamPayload.source = "founder_modal";
  if (source === "founder_modal" || source === "contact_form") {
    for (const key of Object.keys(upstreamPayload)) {
      if (!["source", "parentName", "whatsapp", "country", "plan", "page"].includes(key)) delete upstreamPayload[key];
    }
  }
  delete upstreamPayload.city;
  delete upstreamPayload.enquiryType;
  delete upstreamPayload.preferredTime;
  delete upstreamPayload.message;
  delete upstreamPayload.altWhatsapp;

  let upstream: Response;
  try {
    upstream = await fetch(LEADS_API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(upstreamPayload),
      cache: "no-store",
      // a hanging upstream must not hang the visitor's submit button
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
  } catch (err) {
    console.error("[leads] upstream unreachable:", err);
    // the lead still counts as saved if TeleCRM has it — the sales team will call
    if ((await telecrm).ok) return NextResponse.json({ ok: true }, { status: 200 });
    return NextResponse.json({ ok: false, error: "could not save" }, { status: 502 });
  }
  const telecrmResult = await telecrm;

  const text = await upstream.text();
  let data: unknown = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    /* upstream returned something that isn't JSON — handled below */
  }

  if (upstream.ok) {
    const id = data && typeof data === "object" ? (data as { id?: unknown }).id : undefined;
    return NextResponse.json({ ok: true, id }, { status: 200 });
  }

  // 400 is a validation error and its message is meant for the visitor;
  // anything else is an upstream fault we should not attribute to them.
  if (upstream.status === 400) {
    const message =
      (data && typeof data === "object" && typeof (data as { message?: unknown }).message === "string"
        ? (data as { message: string }).message
        : null) ?? "Please check the details and try again.";
    console.warn("[leads] upstream rejected:", message);
    return NextResponse.json({ ok: false, error: message }, { status: 400 });
  }

  console.error("[leads] upstream error:", upstream.status, text.slice(0, 300));
  if (telecrmResult.ok) return NextResponse.json({ ok: true }, { status: 200 }); // saved in TeleCRM
  return NextResponse.json({ ok: false, error: "could not save" }, { status: 502 });
}
