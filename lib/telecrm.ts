import { COUNTRIES } from "./countries";

/**
 * Sends website leads to TeleCRM (server-side only — the token never reaches
 * the browser).
 *
 * Uses TeleCRM's Async "create or update lead" API: one call per lead, and if
 * a lead with the same phone number already exists TeleCRM UPDATES it instead
 * of creating a duplicate. Needs an Async-type token.
 *   https://docs.telecrm.in/async-api/create-or-update-lead
 *
 * Environment (.env.local locally, the host's env settings in production):
 *   TELECRM_ENTERPRISE_ID   Settings → Website and API in TeleCRM
 *   TELECRM_API_TOKEN       an "Async" token from the same page
 *
 * Fields: mapped onto fields that already exist in the workspace — Name,
 * Phone, Email, Location (country), Lead Source (which form) and Description
 * (all other registration details as a readable summary). See TELECRM_FIELDS.
 */

const ENDPOINT = (id: string) => `https://next-api.telecrm.in/enterprise/${encodeURIComponent(id)}/autoupdatelead`;

export type WebsiteLead = {
  source: string; // which form: founder_modal, reserve_form, newsletter
  parentName?: string;
  whatsapp?: string;
  email?: string;
  country?: string;
  childName?: string;
  childAge?: string;
  chessLevel?: string;
  fideRating?: string;
  preferredLanguage?: string;
  semester?: string;
  city?: string;
  altWhatsapp?: string; // the pop-up's optional second number
  plan?: string; // which button opened the form (e.g. "cheeku-assistant")
  enquiryType?: string; // contact page / Cheeku: "Book a demo", "Fees & plans", …
  preferredTime?: string; // Cheeku demo booking: the slot the parent asked for
  message?: string; // contact page / Cheeku: the visitor's own words
  page?: string;
};

/**
 * "Lead source" as the sales team sees it — which form the parent filled:
 *   founder_modal → the short "Book Your Free Demo" pop-up (name, WhatsApp, country)
 *   reserve_form  → the full Registration form at the bottom of the Home page
 * Cheeku's enquiries arrive through the pop-up's channel; they're told apart
 * by the button / origin they came from (`plan`).
 */
function leadSource(source: string, plan: string | undefined): string {
  // These must match options of the "Lead Source" dropdown in TeleCRM exactly
  // (a value that isn't an option is silently dropped by TeleCRM).
  if (plan === "cheeku-assistant" || plan === "cheeku-demo") return "Cheeku Assistant";
  if (source === "founder_modal") return "Book Your Free Demo";
  if (source === "reserve_form") return "Registration Form";
  if (source === "newsletter") return "Newsletter";
  // the Contact Us page uses the generic option (the form is named in Description)
  return "Website";
}

/**
 * Website detail → field in the ChessCurve Marketing TeleCRM workspace
 * (Settings → Fields). TeleCRM stores a value only when the workspace has a
 * field with that API name and silently skips it otherwise; if a field below
 * stays empty in TeleCRM, its API name differs — change it here.
 *
 *   name, phone, email   built-in fields
 *   location   (Text)      the parent's country
 *   lead_source(Dropdown)  which form — values from leadSource() above
 *   description(Text)      everything else, as a readable summary
 *   alternate_phone        the pop-up's "Add Another Number" (country code + digits)
 *   age        (Number)    the child's age in years
 */
export const TELECRM_FIELDS = {
  name: "name",
  email: "email",
  location: "location",
  leadSource: "lead_source",
  description: "description",
  altPhone: "alternate_phone",
  age: "age",
} as const;

/** The registration details the sales team needs, one per line, for Description. */
function summary(lead: WebsiteLead, form: string, country: string | undefined): string {
  const lines = [`Form: ${lead.source === "contact_form" ? "Contact Us page" : lead.plan === "cheeku-demo" ? "Cheeku — demo booking" : form}`];
  if (lead.enquiryType) lines.push(`Enquiry: ${lead.enquiryType}`);
  if (lead.preferredTime) lines.push(`Preferred demo time: ${lead.preferredTime}`);
  const child = [lead.childName, lead.childAge && `${lead.childAge}${/^\d+$/.test(lead.childAge) ? " years" : ""}`]
    .filter(Boolean)
    .join(", ");
  if (child) lines.push(`Child: ${child}`);
  if (lead.chessLevel) lines.push(`Chess level: ${lead.chessLevel}`);
  if (lead.fideRating) lines.push(`FIDE rating: ${lead.fideRating}`);
  else if (lead.source === "reserve_form") lines.push("FIDE rating: unrated");
  if (lead.preferredLanguage) lines.push(`Preferred language: ${lead.preferredLanguage}`);
  if (lead.semester) lines.push(`Semester: ${lead.semester}`);
  if (lead.city) lines.push(`City: ${lead.city}`);
  if (country) lines.push(`Country: ${country}`);
  if (lead.altWhatsapp) lines.push(`Another number: ${lead.altWhatsapp}`);
  if (lead.plan && lead.plan !== "cheeku-assistant") lines.push(`Button: ${lead.plan}`);
  if (lead.page) lines.push(`Page: ${lead.page}`);
  if (lead.message) lines.push(`Message: ${lead.message}`);
  return lines.join("\n");
}

/**
 * TeleCRM wants the phone as country code + number, digits only (e.g.
 * 919876543210). The forms collect the number without its code, so add the
 * code of the country the parent picked — India (91) when none is given —
 * unless the number already carries one.
 */
export function telecrmPhone(raw: string | undefined, country: string | undefined): string | undefined {
  let digits = (raw ?? "").replace(/\D/g, "");
  if (!digits) return undefined;
  digits = digits.replace(/^0+/, ""); // trunk prefix, e.g. 09876543210
  const named = country?.trim().toLowerCase();
  const dial = (COUNTRIES.find((c) => c.name.toLowerCase() === named)?.dial ?? "+91").slice(1);
  if (digits.startsWith(dial) && digits.length > dial.length + 6) return digits; // already has it
  return dial + digits;
}

export type TelecrmResult = { ok: true } | { ok: false; skipped?: string; status?: number; detail?: string };

export async function sendToTelecrm(lead: WebsiteLead): Promise<TelecrmResult> {
  const id = process.env.TELECRM_ENTERPRISE_ID?.trim();
  const token = process.env.TELECRM_API_TOKEN?.trim();
  if (!id || !token) return { ok: false, skipped: "not configured" };

  // TeleCRM identifies a lead by phone; an email-only signup (newsletter) has none
  const phone = telecrmPhone(lead.whatsapp, lead.country);
  if (!phone) return { ok: false, skipped: "no phone number" };

  // Only what the parent actually filled in is sent: the Book Your Free Demo
  // pop-up gives name / WhatsApp / country; the Registration form adds email,
  // child's name & age, chess level, FIDE rating, language and semester.
  const F = TELECRM_FIELDS;
  const form = leadSource(lead.source, lead.plan);
  // older Registration forms (cached pages) had no country question — those numbers are Indian
  const country = lead.country ?? (lead.source === "reserve_form" ? "India" : undefined);
  const fields: Record<string, string> = { phone };
  const put = (key: string, value: string | undefined) => {
    if (value) fields[key] = value;
  };
  put(F.name, lead.parentName);
  put(F.email, lead.email);
  put(F.location, country);
  put(F.leadSource, form);
  put(F.description, summary(lead, form, country));
  put(F.altPhone, telecrmPhone(lead.altWhatsapp, lead.country));
  put(F.age, lead.childAge?.match(/\d+/)?.[0]); // "8 years" → "8"

  for (let attempt = 1; attempt <= 2; attempt++) {
    let res: Response;
    try {
      res = await fetch(ENDPOINT(id), {
        method: "POST",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify({ fields }),
        cache: "no-store",
        signal: AbortSignal.timeout(10_000),
      });
    } catch (err) {
      console.error(`[telecrm] unreachable (attempt ${attempt}/2):`, err);
      if (attempt === 2) return { ok: false, detail: "unreachable" };
      await new Promise((r) => setTimeout(r, 500));
      continue;
    }
    const text = await res.text();
    if (res.ok) {
      // 200 = accepted (queued / created / updated); a lead-level failure says "Error"
      if (/"status"\s*:\s*"Error"/i.test(text)) {
        console.error("[telecrm] lead rejected:", text.slice(0, 300));
        return { ok: false, status: res.status, detail: text.slice(0, 200) };
      }
      return { ok: true };
    }
    // rate-limited or a TeleCRM-side fault: one retry; anything else won't improve
    if ((res.status === 429 || res.status >= 500) && attempt === 1) {
      await new Promise((r) => setTimeout(r, 800));
      continue;
    }
    console.error("[telecrm] error:", res.status, text.slice(0, 300));
    return { ok: false, status: res.status, detail: text.slice(0, 200) };
  }
  return { ok: false, detail: "gave up" };
}
