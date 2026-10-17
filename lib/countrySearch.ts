import { COUNTRIES, type Country } from "./countries";

/**
 * Country search for the lead forms' picker. Matches what people actually
 * type — "usa", "uk", "uae", "ind", "+91" — not just a substring of the name.
 *
 * Every country gets search keys: its ISO code, the initials of a multi-word
 * name (United Arab Emirates → "uae", New Zealand → "nz"), and the hand-kept
 * aliases below (common short forms and former / alternate names). Results
 * are ranked:
 *   0  exact key        "uk" → United Kingdom, "in" → India
 *   1  name or alias starts with the query     "ind" → India, Indonesia
 *   2  a word in the name starts with it       "zea" → New Zealand
 *   3  name contains it anywhere               "stan" → Afghanistan, …
 *   4  calling code equals it — the main country first ("1" → United States,
 *      Canada, then the rest of +1)                "91", "+44"
 *   5  calling code starts with it                 "9" → +90, +91, …
 * Ties keep the list's alphabetical order. Accents and dots are ignored, so
 * "u.s.a" and "sao tome" both work.
 */

const ALIASES: Record<string, string[]> = {
  US: ["usa", "america", "united states of america"],
  GB: ["uk", "britain", "great britain", "england", "scotland", "wales", "northern ireland"],
  AE: ["uae", "emirates", "dubai", "abu dhabi"],
  IN: ["bharat", "hindustan"],
  SA: ["ksa"],
  KR: ["korea", "rok"],
  KP: ["dprk"],
  CD: ["drc", "democratic republic of the congo", "zaire"],
  CG: ["republic of the congo"],
  CN: ["prc"],
  CZ: ["czech republic"],
  TR: ["turkey"],
  CI: ["ivory coast"],
  MM: ["burma"],
  SZ: ["swaziland"],
  MK: ["macedonia"],
  NL: ["holland"],
  RU: ["russian federation"],
  VN: ["viet nam"],
  VA: ["holy see"],
  CV: ["cabo verde"],
  TL: ["east timor"],
  BA: ["bosnia"],
  PS: ["palestinian territories"],
  DE: ["deutschland"],
  ES: ["espana"],
  CH: ["swiss"],
  LK: ["ceylon"],
};

/** Where several countries share a calling code, these lead its results. */
const DIAL_LEADS: Record<string, string[]> = {
  "1": ["US", "CA"],
  "7": ["RU", "KZ"],
  "44": ["GB"],
  "61": ["AU"],
  "39": ["IT"],
  "47": ["NO"],
  "212": ["MA"],
  "262": ["RE"],
  "590": ["GP"],
  "599": ["CW"],
  "358": ["FI"],
};

const STOP = new Set(["and", "of", "the"]);

/** lower-case, accents and dots stripped, whitespace collapsed */
const norm = (s: string) =>
  s
    .normalize("NFD")
    .replace(/\p{M}/gu, "") // accents left over from NFD
    .toLowerCase()
    .replace(/[.'’()]/g, "")
    .replace(/[\s-]+/g, " ")
    .trim();

type Entry = { country: Country; name: string; words: string[]; keys: Set<string>; aliases: string[] };

const INDEX: Entry[] = COUNTRIES.map((country) => {
  const name = norm(country.name);
  const words = name.split(" ");
  const aliases = (ALIASES[country.iso] ?? []).map(norm);
  const significant = words.filter((w) => !STOP.has(w));
  const keys = new Set([country.iso.toLowerCase(), ...aliases]);
  if (significant.length > 1) keys.add(significant.map((w) => w[0]).join(""));
  return { country, name, words, keys, aliases };
});

export function searchCountries(query: string): Country[] {
  const raw = query.trim();
  const q = norm(raw.replace(/^\+/, ""));
  if (!q) return COUNTRIES;
  const digits = /^\d+$/.test(q);

  const ranked: { c: Country; tier: number; i: number }[] = [];
  const leads = DIAL_LEADS[q] ?? [];
  INDEX.forEach((e, i) => {
    let tier = -1;
    if (digits) {
      const code = e.country.dial.slice(1);
      // the main country for an exact code, then the rest of that code, then longer codes
      if (code === q) tier = leads.includes(e.country.iso) ? 4 + leads.indexOf(e.country.iso) / 10 : 4.5;
      else if (code.startsWith(q)) tier = 5;
    } else if (e.keys.has(q)) tier = 0;
    else if (e.name.startsWith(q) || e.aliases.some((a) => a.startsWith(q))) tier = 1;
    else if (e.words.some((w) => w.startsWith(q))) tier = 2;
    else if (e.name.includes(q)) tier = 3;
    if (tier >= 0) ranked.push({ c: e.country, tier, i });
  });
  ranked.sort((a, b) => a.tier - b.tier || a.i - b.i);
  return ranked.map((r) => r.c);
}
