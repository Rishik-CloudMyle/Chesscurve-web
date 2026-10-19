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
/** Full (not mini) model: noticeably better on Telugu, Hindi and other Indic speech. */
export const TRANSCRIBE_MODEL = "gpt-4o-transcribe";
/** Vocabulary + language hint for the on-screen transcript of what visitors say. */
export const TRANSCRIBE_PROMPT =
  "Parents asking a chess school about classes. Speech may be in English, Hindi, Telugu, Tamil, Kannada, Malayalam, Marathi, Bengali or a mix (Hinglish). Names: ChessCurve, Cheeku, GM Abhijit Gupta, FIDE, Graduation, Post-Graduation, Smart Start.";
export const VOICE = "marin";

/**
 * Turn detection: a turn ends after this much silence. Fixed-silence VAD is
 * quick and predictable (the "semantic" mode on low eagerness could wait up to
 * 8s, which felt laggy). Mid-thought pauses are handled in the browser by a
 * short patience window that merges the next sentence into the same reply.
 * THRESHOLD: 0–1, higher = louder speech needed (ignores more background noise).
 */
export const VAD = { threshold: 0.6, prefix_padding_ms: 300, silence_duration_ms: 600 } as const;

/** Upper bound on one spoken/written answer — keeps replies short and cheap. */
export const MAX_OUTPUT_TOKENS = 700;

/** Close the live connection after this long with no speech or typing. */
export const IDLE_TIMEOUT_MS = 3 * 60_000;
/** Hard cap on one live session ("normal length" until a budget is agreed). */
export const MAX_SESSION_MS = 15 * 60_000;

/** Sessions one visitor (IP) may start per window, enforced by the server route. */
export const SESSIONS_PER_WINDOW = 8;
export const SESSION_WINDOW_MS = 10 * 60_000;

/**
 * Where "Sign in" in the chat header goes. Set NEXT_PUBLIC_CHESSCURVE_SIGNIN_URL
 * once the student/parent login exists; until then the button explains that
 * sign-in is coming soon instead of linking nowhere.
 */
export const SIGN_IN_URL = process.env.NEXT_PUBLIC_CHESSCURVE_SIGNIN_URL ?? "";
