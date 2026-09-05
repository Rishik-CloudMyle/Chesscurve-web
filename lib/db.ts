import { Pool } from "pg";

/**
 * Postgres pool, reused across hot reloads and warm serverless invocations.
 *
 * Each Vercel lambda gets its own pool, and RDS caps total connections, so the
 * pool is deliberately tiny with a short idle timeout — a lead insert is a
 * single fast query, not something that needs concurrency per instance.
 */

const globalForDb = globalThis as unknown as { ccPool?: Pool };

export function getPool(): Pool {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not set");

  if (!globalForDb.ccPool) {
    globalForDb.ccPool = new Pool({
      connectionString: url,
      max: 2,
      idleTimeoutMillis: 10_000,
      connectionTimeoutMillis: 8_000,
      // RDS terminates non-TLS connections. We don't ship the RDS CA bundle, so
      // the cert chain isn't verified — the traffic is still encrypted. Supply
      // the bundle and flip this to true if you want full verification.
      ssl: { rejectUnauthorized: false },
    });
  }
  return globalForDb.ccPool;
}

/** Created on first write so a fresh database needs no manual migration step. */
let ensured: Promise<void> | null = null;

export function ensureSchema(): Promise<void> {
  if (!ensured) {
    ensured = getPool()
      .query(
        `CREATE TABLE IF NOT EXISTS leads (
          id                 bigserial PRIMARY KEY,
          source             text        NOT NULL,
          parent_name        text,
          whatsapp           text,
          email              text,
          country            text,
          child_name         text,
          child_age          text,
          chess_level        text,
          fide_rating        text,
          preferred_language text,
          semester           text,
          plan               text,
          page               text,
          created_at         timestamptz NOT NULL DEFAULT now()
        );
        CREATE INDEX IF NOT EXISTS leads_created_at_idx ON leads (created_at DESC);
        CREATE INDEX IF NOT EXISTS leads_source_idx     ON leads (source);`,
      )
      .then(() => undefined)
      .catch((err) => {
        // don't cache a failed attempt — the next request should retry
        ensured = null;
        throw err;
      });
  }
  return ensured;
}
