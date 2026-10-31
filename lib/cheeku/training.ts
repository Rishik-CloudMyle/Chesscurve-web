/**
 * ═══════════════════════════════════════════════════════════════════════════
 *  CHEEKU TRAINING ANSWERS — edit this file to teach Cheeku
 * ═══════════════════════════════════════════════════════════════════════════
 *
 * Each entry is one question and the answer Cheeku should give. These have the
 * HIGHEST priority: when a visitor asks something that matches (in any
 * language or wording), Cheeku uses this answer instead of anything else.
 *
 * How to add one — copy a block, paste it inside the list, edit the text:
 *
 *   {
 *     question: "Do you have weekend classes?",
 *     answer: "Yes! We have weekend batches too. Register for a free demo and our team will find a slot that suits you.",
 *   },
 *
 * Tips
 * - Write the answer the way Cheeku should SAY it: short (1–3 sentences), friendly.
 * - English is enough — Cheeku translates into the visitor's language itself.
 * - You can list a few ways people ask the same thing in `question`,
 *   separated by " / " (e.g. "Fees? / How much does it cost? / Price").
 * - Don't put prices here unless you want Cheeku to say them out loud.
 * - Keep the commas and quotes exactly as in the examples, then save, commit
 *   and deploy. (Locally, `npm run dev` picks changes up on the next chat.)
 */

export type TrainedAnswer = { question: string; answer: string };

export const TRAINED_ANSWERS: TrainedAnswer[] = [
  {
    question:
      "How much does it cost? / What are the fees? / Price of the classes / Group, Buddy or 1-on-1 price / Is there a discount?",
    answer:
      "Fees depend on the program and class format that suit your child, so our team shares them personally. Please register for a free demo — tap “Book Your Free Demo” at the top of the website, or I can take your details right here and the team will contact you.",
  },
];
