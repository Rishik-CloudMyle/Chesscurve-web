/**
 * One-off image optimizer. Re-encodes the heavy PNGs under public/assets in
 * place (same path, same format) so nothing in the components needs to change —
 * just smaller files. Run with:  node scripts/optimize-images.mjs
 */
import { readdir, stat, readFile, writeFile } from "node:fs/promises";
import { join, extname } from "node:path";
import sharp from "sharp";

const ROOT = "public/assets";
const MIN_BYTES = 120 * 1024; // only touch files bigger than this

// join() yields backslashes on Windows, so every path is normalised to forward
// slashes before matching — without this the folder rules below silently never
// fire on Windows and everything falls through to the default cap.
const norm = (p) => p.replace(/\\/g, "/");

// Cap dimensions per folder/name so nothing is served far bigger than it renders.
function maxWidthFor(path) {
  const p = norm(path);
  if (/badge-1st|emoji-(lock|12)|graduation-cap|star|check-|blob-/.test(p)) return 320;
  // UI screenshots need 2x of their ~888px render box, so keep 1920 (the Next.js
  // deviceSize they're actually served at).
  if (/\/(ai-classroom\/tabs|comparison-table)\//.test(p)) return 1920;
  if (/\/(hero|prereg|scholarship|final-cta)\//.test(p)) return 1400;
  return 1200;
}

// Palette quantisation caps a PNG at 256 colours. That's fine for flat vector-ish
// graphics but it shreds antialiased text and soft gradients, so screenshots and
// photos must keep full RGB.
function allowsPalette(path) {
  return !/\/(ai-classroom\/tabs|comparison-table|hero|about|csr)\//.test(norm(path));
}

async function walk(dir) {
  const out = [];
  for (const name of await readdir(dir)) {
    const p = join(dir, name);
    const s = await stat(p);
    if (s.isDirectory()) out.push(...(await walk(p)));
    else if (s.isFile() && /\.(png|jpe?g)$/i.test(name)) out.push({ p, size: s.size });
  }
  return out;
}

const files = (await walk(ROOT)).filter((f) => f.size >= MIN_BYTES);
let before = 0;
let after = 0;

for (const { p, size } of files) {
  before += size;
  const ext = extname(p).toLowerCase();
  const input = await readFile(p);
  let img = sharp(input, { failOn: "none" });
  const meta = await img.metadata();
  const cap = maxWidthFor(p);
  if (meta.width && meta.width > cap) img = img.resize({ width: cap, withoutEnlargement: true });

  let buf;
  if (ext === ".png") {
    // palette quantisation keeps flat graphics tiny; screenshots/photos keep full RGB.
    if (allowsPalette(p)) {
      buf = await img.png({ palette: true, quality: 82, effort: 10, compressionLevel: 9 }).toBuffer();
      // if quantisation bloated a smooth-gradient photo, fall back to plain deflate
      if (buf.length > size) buf = await img.png({ compressionLevel: 9, effort: 10 }).toBuffer();
    } else {
      buf = await img.png({ compressionLevel: 9, effort: 10 }).toBuffer();
    }
  } else {
    buf = await img.jpeg({ quality: 80, mozjpeg: true }).toBuffer();
  }

  if (buf.length < size) {
    await writeFile(p, buf);
    after += buf.length;
    console.log(`${p}  ${(size / 1024) | 0}KB -> ${(buf.length / 1024) | 0}KB`);
  } else {
    after += size;
    console.log(`${p}  ${(size / 1024) | 0}KB  (kept)`);
  }
}

console.log(`\nTotal: ${(before / 1024 / 1024).toFixed(1)}MB -> ${(after / 1024 / 1024).toFixed(1)}MB`);
