/** Show the site-wide "Message sent" celebration (components/SentToast.tsx).
 *  Call it after any form / Cheeku request has actually been saved. */
export type SentDetail = { title?: string; text?: string };

export const SENT_EVENT = "cc:sent";

export function notifySent(detail: SentDetail = {}) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent<SentDetail>(SENT_EVENT, { detail }));
}
