import { NextResponse } from "next/server";
import { ensureSchema, getPool } from "@/lib/db";

// needs the Node runtime for `pg`, and must never be statically cached
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const SOURCES = new Set(["founder_modal", "reserve_form", "newsletter"]);

/** Trim, collapse empties to null, and cap length so a bad client can't write junk. */
function clean(value: unknown, max = 200): string | null {
  if (typeof value !== "string") return null;
  const v = value.trim();
  return v ? v.slice(0, max) : null;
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

  // A lead is only useful with a way to reach the person.
  const whatsapp = clean(body.whatsapp, 40);
  const email = clean(body.email, 200);
  if (!whatsapp && !email) {
    return NextResponse.json(
      { ok: false, error: "whatsapp or email required" },
      { status: 400 },
    );
  }

  const row = [
    source,
    clean(body.parentName),
    whatsapp,
    email,
    clean(body.country, 80),
    clean(body.childName),
    clean(body.childAge, 40),
    clean(body.chessLevel, 40),
    clean(body.fideRating, 40),
    clean(body.preferredLanguage, 40),
    clean(body.semester, 40),
    clean(body.plan, 80),
    clean(body.page, 200),
  ];

  try {
    await ensureSchema();
    const { rows } = await getPool().query(
      `INSERT INTO leads
         (source, parent_name, whatsapp, email, country, child_name, child_age,
          chess_level, fide_rating, preferred_language, semester, plan, page)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13)
       RETURNING id`,
      row,
    );
    return NextResponse.json({ ok: true, id: rows[0].id });
  } catch (err) {
    // Log for the server, but never leak connection details to the client.
    console.error("[leads] insert failed:", err);
    return NextResponse.json({ ok: false, error: "could not save" }, { status: 500 });
  }
}
