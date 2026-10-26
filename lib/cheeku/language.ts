/**
 * Which language Cheeku should reply in, judged from the visitor's LATEST
 * message only — never carried over from earlier messages, so a parent who
 * spoke Hindi and then types in English gets English back.
 *
 * 1. An Indian script decides it outright (Telugu script → Telugu, …).
 * 2. Latin script is English, unless it is clearly Hindi or Telugu typed in
 *    English letters (Hinglish / Tenglish) — then Cheeku mirrors that mix.
 */

const SCRIPTS: [RegExp, string][] = [
  [/\p{Script=Telugu}/u, "Telugu"],
  [/\p{Script=Tamil}/u, "Tamil"],
  [/\p{Script=Kannada}/u, "Kannada"],
  [/\p{Script=Malayalam}/u, "Malayalam"],
  [/\p{Script=Bengali}/u, "Bengali"],
  [/\p{Script=Gujarati}/u, "Gujarati"],
  [/\p{Script=Gurmukhi}/u, "Punjabi"],
  [/\p{Script=Oriya}/u, "Odia"],
  [/\p{Script=Arabic}/u, "Urdu"],
  [/\p{Script=Devanagari}/u, "Hindi (or Marathi, if that is what the visitor is using)"],
];

/* Common words that only appear in romanized Hindi / Telugu. Two or more hits
   (or one in a short message) marks the message as that mix. Kept to words
   that are not also English words. */
const HINGLISH = new Set(
  "hai hain kya kaise kaisa kitna kitni kitne mera meri mere mujhe aap aapka aapki apna tum tumhara nahi nahin haan haa ji acha accha theek thik karna karo kar raha rahi rahe chahiye chahte batao bataiye bata kab kahan kyun kyu kaun konsa kaunsa wala wali bhi sirf abhi beta beti bachcha bacche bache sakta sakti sakte hoga hogi hota hoti kuch bahut ka ki ke ko mein se toh".split(" "),
);
const TENGLISH = new Set(
  "enti ela meeru miru naaku naku maa mana cheppandi cheppu kavali kaavali ledu undi unnaru unnadi enduku ekkada eppudu evaru abbayi ammayi pillalu babu emi emiti chala bagundi avunu kaadu vaddu ikkada akkada nenu memu".split(" "),
);

export type ReplyLanguage = { name: string; instruction: string };

export function replyLanguage(text: string): ReplyLanguage | null {
  const t = text.trim();
  if (!t) return null;

  const script = SCRIPTS.find(([re]) => re.test(t))?.[1];
  if (script) return { name: script, instruction: `Reply ONLY in ${script}.` };

  if (!/[a-z]/i.test(t)) return null; // digits / emoji only — no signal
  const words = t.toLowerCase().match(/[a-z]+/g) ?? [];
  const hits = (set: Set<string>) => words.filter((w) => set.has(w)).length;
  const need = words.length <= 4 ? 1 : 2;
  const hi = hits(HINGLISH);
  const te = hits(TENGLISH);
  if (te >= need && te >= hi) {
    return { name: "Tenglish", instruction: "The visitor wrote Telugu in English letters (Tenglish). Reply the same way: Telugu in English letters." };
  }
  if (hi >= need) {
    return { name: "Hinglish", instruction: "The visitor wrote Hindi in English letters (Hinglish). Reply the same way: Hinglish in English letters." };
  }
  return { name: "English", instruction: "The visitor switched to / is using English. Reply ONLY in English, even if earlier messages were in another language." };
}
