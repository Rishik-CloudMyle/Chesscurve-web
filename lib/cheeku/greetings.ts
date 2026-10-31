/**
 * Cheeku's first message on a new call — like an ElevenLabs agent's
 * "first message", spoken the moment the call starts. Each line is pre-recorded
 * in Cheeku's own voice (public/assets/cheeku/greeting-<code>.mp3, made with
 * OpenAI TTS by scripts/make-greetings.mjs), so it plays instantly instead of
 * waiting several seconds for the live model's first reply.
 *
 * Keyed by the language-menu code; "auto" uses English. If you change a line,
 * re-record its audio so the two match.
 */
export const GREETINGS: Record<string, string> = {
  en: "Hi! I'm Cheeku from ChessCurve. How can I help you today?",
  hi: "नमस्ते! मैं चेसकर्व से चीकू हूँ। आज मैं आपकी क्या मदद कर सकता हूँ?",
  te: "నమస్తే! నేను చెస్‌కర్వ్ నుండి చీకూ. ఈరోజు మీకు ఎలా సహాయం చేయగలను?",
  ta: "வணக்கம்! நான் ChessCurve-இன் சீக்கு. இன்று உங்களுக்கு எப்படி உதவலாம்?",
  kn: "ನಮಸ್ಕಾರ! ನಾನು ಚೆಸ್‌ಕರ್ವ್‌ನ ಚೀಕು. ಇಂದು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ?",
  ml: "നമസ്കാരം! ഞാൻ ChessCurve-ലെ ചീക്കു. ഇന്ന് ഞാൻ നിങ്ങളെ എങ്ങനെ സഹായിക്കണം?",
  mr: "नमस्कार! मी चेसकर्व्हचा चीकू. आज मी तुम्हाला कशी मदत करू?",
  bn: "নমস্কার! আমি ChessCurve-এর চীকু। আজ আমি আপনাকে কীভাবে সাহায্য করতে পারি?",
  gu: "નમસ્તે! હું ચેસકર્વનો ચીકુ છું. આજે હું તમારી કેવી રીતે મદદ કરી શકું?",
  pa: "ਸਤ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਂ ਚੈੱਸਕਰਵ ਦਾ ਚੀਕੂ ਹਾਂ। ਅੱਜ ਮੈਂ ਤੁਹਾਡੀ ਕਿਵੇਂ ਮਦਦ ਕਰ ਸਕਦਾ ਹਾਂ?",
};

export const greetingFor = (code: string) => {
  const key = code in GREETINGS ? code : "en";
  return { text: GREETINGS[key], audio: `/assets/cheeku/greeting-${key}.mp3` };
};
