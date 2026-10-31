// Records Cheeku's call greetings (lib/cheeku/greetings.ts) in Cheeku's voice
// with OpenAI TTS → public/assets/cheeku/greeting-<code>.mp3.
//
//   node scripts/make-greetings.mjs            (all languages)
//   node scripts/make-greetings.mjs en hi      (only these)
//
// Reads CHEEKU_OPENAI_API_KEY from .env.local. Re-run after changing a line.
import { mkdirSync, readFileSync, writeFileSync } from "fs";

const env = readFileSync(".env.local", "utf8");
const key = env.match(/^CHEEKU_OPENAI_API_KEY=(.+)$/m)?.[1]?.trim();
if (!key) throw new Error("CHEEKU_OPENAI_API_KEY missing in .env.local");
const voice = env.match(/^CHEEKU_VOICE=(.+)$/m)?.[1]?.trim() || "marin";

// the greetings file is TypeScript; pull the record out of it
const src = readFileSync("lib/cheeku/greetings.ts", "utf8");
const lines = Object.fromEntries(
  [...src.matchAll(/^\s+([a-z]{2}): "(.+)",$/gm)].map((m) => [m[1], m[2]]),
);
const only = process.argv.slice(2);
mkdirSync("public/assets/cheeku", { recursive: true });

for (const [code, text] of Object.entries(lines)) {
  if (only.length && !only.includes(code)) continue;
  const r = await fetch("https://api.openai.com/v1/audio/speech", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "gpt-4o-mini-tts",
      voice,
      input: text,
      instructions: "Warm, cheerful and friendly, like a helpful guide greeting a parent. Natural pace.",
      response_format: "mp3",
    }),
  });
  if (!r.ok) throw new Error(`${code}: TTS ${r.status} ${await r.text()}`);
  const out = `public/assets/cheeku/greeting-${code}.mp3`;
  writeFileSync(out, Buffer.from(await r.arrayBuffer()));
  console.log("wrote", out);
}
