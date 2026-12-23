/**
 * Lets Cheeku fill the "Book Your Demo" form (components/FounderModal.tsx)
 * one confirmed field at a time. The open form registers a controller here;
 * Cheeku's tools call it. Listeners (CheekuChat) learn when the form opens /
 * closes so Cheeku can stay on top of it while helping.
 */

export const FORM_FIELDS = [
  "childName",
  "childAge",
  "city",
  "parentName",
  "email",
  "whatsapp",
  "altWhatsapp",
  "country",
  "chessLevel",
] as const;
export type FormField = (typeof FORM_FIELDS)[number];

export const OPTIONAL_FIELDS: FormField[] = ["altWhatsapp"];

/** next = the next field Cheeku should ask about (in form order), or null when done */
export type FillResult =
  | { ok: true; value: string; remaining: FormField[]; next: FormField | null }
  | { ok: false; error: string; remaining: FormField[]; next: FormField | null };
export type SubmitResult = { ok: true } | { ok: false; error: string; remaining?: FormField[] };

export type FormController = {
  fill: (field: FormField, value: string) => FillResult;
  submit: () => Promise<SubmitResult>;
  values: () => Record<FormField, string>;
};

let current: FormController | null = null;
const listeners = new Set<() => void>();

export const formBridge = {
  attach(c: FormController) {
    current = c;
    listeners.forEach((l) => l());
    return () => {
      if (current === c) current = null;
      listeners.forEach((l) => l());
    };
  },
  get: () => current,
  isOpen: () => current !== null,
  subscribe(fn: () => void) {
    listeners.add(fn);
    return () => {
      listeners.delete(fn);
    };
  },
};
