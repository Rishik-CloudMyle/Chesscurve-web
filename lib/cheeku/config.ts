/**
 * Cheeku assistant settings shared by the browser and the server route.
 *
 * Server-only secrets live in environment variables, never here:
 *   CHEEKU_OPENAI_API_KEY     ChessCurve's OpenAI key — required; enables the
 *                             assistant (a generic OPENAI_API_KEY is ignored)
 *   CHEEKU_REALTIME_MODEL     optional — defaults to REALTIME_MODEL below
 *   CHEEKU_VOICE              optional — defaults to VOICE below
 */

export const REALTIME_MODEL = "gpt-realtime-2.1";
export const VOICE = "marin";

/* ---------------- voice ----------------
   Voice CALL (the orb): the mic streams live over WebRTC and OpenAI's
   semantic turn detection decides when the visitor has finished — see
   app/api/cheeku/session. DICTATION (the composer mic): the whole question
   is recorded, then transcribed in one pass (/api/cheeku/transcribe) into the
   message box. */

/** Voice call turn detection: how quickly Cheeku answers once the visitor
 *  sounds finished. "high" = snappiest, like ChatGPT voice; a cut-off visitor
 *  simply keeps talking, which interrupts Cheeku. ("auto" / "medium" / "low"
 *  wait longer for slow or pausing speakers.) */
export const VOICE_EAGERNESS = "high";

/** Most accurate OpenAI speech-to-text; strong on Hindi, Telugu and other Indic speech. */
export const TRANSCRIBE_MODEL = "gpt-4o-transcribe";
/** Context for the transcriber: who is speaking, which languages, which names. */
export const TRANSCRIBE_PROMPT =
  "A parent or student asking ChessCurve, an online chess school, about its classes. " +
  "They may speak English, Hindi, Telugu, Tamil, Kannada, Malayalam, Marathi, Bengali, or mix languages (Hinglish). " +
  "Transcribe exactly what is said, in the language it is spoken. " +
  "Names and terms: ChessCurve, Cheeku, GM Abhijit Gupta, FIDE, FIDE rating, Graduation, Post-Graduation, " +
  "Smart Start, semester, demo, Group, Buddy, 1-on-1, Game Zone, WhatsApp.";

/** After the visitor has spoken, this much silence ends the recording and sends
 *  it — about a second, like the ElevenLabs assistant (1.8s felt slow).
 *  Trailing-off syllables still count as talking, so a short pause between
 *  words doesn't cut a sentence. */
export const SILENCE_TO_SEND_MS = 1_000;
/** Stop listening if nothing was said within this long after tapping the mic. */
export const NO_SPEECH_TIMEOUT_MS = 8_000;
/** Longest single voice question. */
export const MAX_RECORDING_MS = 45_000;
/** Upload limit for one recording (45s of Opus is well under 1 MB). */
export const MAX_RECORDING_BYTES = 6 * 1024 * 1024;
/** Voice questions one visitor (IP) may send per window. */
export const TRANSCRIBES_PER_WINDOW = 60;

/** Upper bound on one spoken/written answer — keeps replies short and cheap. */
export const MAX_OUTPUT_TOKENS = 700;

/** Close the live connection after this long with no speech or typing. */
export const IDLE_TIMEOUT_MS = 3 * 60_000;
/** Hard cap on one live session ("normal length" until a budget is agreed). */
export const MAX_SESSION_MS = 15 * 60_000;

/** Sessions one visitor (IP) may start per window, enforced by the server route. */
export const SESSIONS_PER_WINDOW = 20;
export const SESSION_WINDOW_MS = 10 * 60_000;

/**
 * Where "Sign in" in the chat header goes. Set NEXT_PUBLIC_CHESSCURVE_SIGNIN_URL
 * once the student/parent login exists; until then the button explains that
 * sign-in is coming soon instead of linking nowhere.
 */
export const SIGN_IN_URL = process.env.NEXT_PUBLIC_CHESSCURVE_SIGNIN_URL ?? "";
