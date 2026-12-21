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

/** The assistant's language menu (like ElevenLabs'). "auto" follows each
 *  message; any other choice pins Cheeku's replies AND the speech-to-text
 *  language, which stops a short or accented phrase being heard as a
 *  neighbouring language (Telugu read as Kannada, Malayalam as Tamil). */
export type LanguageChoice = {
  code: string; // "auto" or an ISO-639-1 code for the transcriber
  name: string;
  native: string;
  flag: string | null; // ISO country code for /assets/flags
};

export const LANGUAGES: LanguageChoice[] = [
  { code: "auto", name: "Auto-detect", native: "Auto-detect", flag: null },
  { code: "en", name: "English", native: "English", flag: "gb" },
  { code: "hi", name: "Hindi", native: "हिन्दी", flag: "in" },
  { code: "te", name: "Telugu", native: "తెలుగు", flag: "in" },
  { code: "ta", name: "Tamil", native: "தமிழ்", flag: "in" },
  { code: "kn", name: "Kannada", native: "ಕನ್ನಡ", flag: "in" },
  { code: "ml", name: "Malayalam", native: "മലയാളം", flag: "in" },
  { code: "mr", name: "Marathi", native: "मराठी", flag: "in" },
  { code: "bn", name: "Bengali", native: "বাংলা", flag: "in" },
  { code: "gu", name: "Gujarati", native: "ગુજરાતી", flag: "in" },
  { code: "pa", name: "Punjabi", native: "ਪੰਜਾਬੀ", flag: "in" },
];

/** reply instruction for a language picked in the menu */
export function chosenLanguage(code: string): ReplyLanguage | null {
  const l = LANGUAGES.find((x) => x.code === code);
  if (!l || l.code === "auto") return null;
  return {
    name: l.name,
    instruction: `The visitor chose ${l.name} in the language menu. Reply ONLY in ${l.name}${
      l.code === "en" ? "" : ` (${l.native} script)`
    }, whatever language earlier messages used.`,
  };
}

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

/**
 * Voice calls: the language FAMILY of one transcribed sentence, or null when
 * the transcript can't be trusted for that. Speech-to-text sometimes writes a
 * language in the wrong script (Hindi as Urdu, Telugu as Kannada, Hindi in
 * English letters), so:
 *  - Hindi and Hinglish are one family ("Hindi"); Telugu and Tenglish too;
 *  - Arabic script (Urdu) is ignored — for this audience it is almost always
 *    Hindi misread, and it must never flip the call to Urdu;
 *  - only reasonably long sentences count (a name or "ok" says nothing).
 */
export function callLanguageOf(text: string, minWords = 4): string | null {
  const t = text.trim();
  if (t.split(/\s+/).filter(Boolean).length < minWords) return null;
  if (/\p{Script=Arabic}/u.test(t)) return null;
  const l = replyLanguage(t);
  if (!l) return null;
  if (l.name === "Hinglish" || l.name.startsWith("Hindi")) return "Hindi";
  if (l.name === "Tenglish") return "Telugu";
  return l.name;
}

/** the reply rule for a call language family */
export function callLanguageRule(family: string): string {
  if (family === "English") return "Speak ONLY English.";
  if (family === "Hindi")
    return "Speak Hindi (the visitor may mix in English words like a Hinglish speaker — mirror that mix, but stay in Hindi/Hinglish).";
  if (family === "Telugu")
    return "Speak Telugu (the visitor may mix in English words — mirror that mix, but stay in Telugu).";
  return `Speak ONLY ${family}.`;
}

/* Explicit requests to change language ("speak in Telugu", "Hindi mein baat
   karo", "తెలుగులో మాట్లాడండి"). Only phrasings that ASK for the language count —
   "do you teach in Telugu?" is a question about classes, not a request. */
const LANG_WORDS: [string, RegExp][] = [
  ["English", /english|ఇంగ్లీష్|अंग्रेज़ी|अंग्रेजी|ஆங்கில|ಇಂಗ್ಲಿಷ್|ഇംഗ്ലീഷ്/i],
  ["Hindi", /hindi|हिंदी|हिन्दी|హిందీ|ஹிந்தி|ಹಿಂದಿ|ഹിന്ദി/i],
  ["Telugu", /telugu|తెలుగు|तेलुगु|தெலுங்கு|ತೆಲುಗು|തെലുങ്ക്/i],
  ["Tamil", /tamil|தமிழ்|तमिल|తమిళ|ತಮಿಳು|തമിഴ്/i],
  ["Kannada", /kannada|ಕನ್ನಡ|कन्नड़|కన్నడ|கன்னட|കന്നഡ/i],
  ["Malayalam", /malayalam|മലയാളം|मलयालम|మలయాళ|மலையாள|ಮಲಯಾಳ/i],
  ["Marathi", /marathi|मराठी/i],
  ["Bengali", /bengali|bangla|বাংলা/i],
  ["Gujarati", /gujarati|ગુજરાતી/i],
  ["Punjabi", /punjabi|ਪੰਜਾਬੀ/i],
];
const ASKS_FOR_LANGUAGE =
  /\b(speak|talk|reply|respond|answer|say it|explain|tell me|continue|switch|change|use)\b|\b(mein|me|lo|loo|alli|il)\b.*\b(bolo|bolie|boliye|baat|karo|kijiye|matladu|matladandi|maatlaadi|pesu|pesungal|samsaarikku)\b|(में|मे)\s*(बोल|बात)|లో\s*మాట్లాడ|ಲ್ಲಿ\s*ಮಾತನಾಡ|ில்\s*பேசு|ത്തിൽ\s*സംസാരിക്ക/i;

export function explicitLanguageRequest(text: string): string | null {
  if (!ASKS_FOR_LANGUAGE.test(text)) return null;
  const hits = LANG_WORDS.filter(([, re]) => re.test(text)).map(([name]) => name);
  return hits.length === 1 ? hits[0] : null; // "in English or Hindi?" is not a request
}

/** Speech-to-text sometimes writes one of these in the other's script. */
const CONFUSABLE = [
  ["Telugu", "Kannada"],
  ["Tamil", "Malayalam"],
];
export const confusable = (a: string, b: string) => CONFUSABLE.some(([x, y]) => (a === x && b === y) || (a === y && b === x));
