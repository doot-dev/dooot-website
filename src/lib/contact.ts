export type ContactFields = { name: string; phone: string; email: string; message: string };
export type ContactErrors = Partial<Record<keyof ContactFields, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE = /^\+?[\d\s()-]{7,20}$/;

const WINDOW_MS = 10 * 60_000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

/**
 * True when `key` (client IP) may submit again: at most 5 submissions per 10 minutes.
 * ponytail: in-memory, per process. Fine for one Node process; use Redis/Upstash if scaled to several.
 */
export function allowSubmission(key: string, now = Date.now()): boolean {
  if (hits.size > 10_000) hits.clear(); // cap memory under a flood of unique IPs
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  const ok = recent.length < MAX_PER_WINDOW;
  if (ok) recent.push(now);
  hits.set(key, recent);
  return ok;
}

/** Reads and validates the contact form. Pure, so it runs in tests and in the Server Action. */
export function parseContact(form: FormData): { values: ContactFields; errors: ContactErrors } {
  const get = (k: string) => String(form.get(k) ?? "").trim();
  const values = { name: get("name"), phone: get("phone"), email: get("email"), message: get("message") };
  const errors: ContactErrors = {};

  if (values.name.length > 100) errors.name = "Please keep your name under 100 characters.";
  if (!values.phone) errors.phone = "Please enter your mobile number.";
  else if (!PHONE.test(values.phone) || values.phone.replace(/\D/g, "").length < 7)
    errors.phone = "Please enter a valid phone number.";
  if (!values.email) errors.email = "Please enter your email address.";
  else if (values.email.length > 254 || !EMAIL.test(values.email)) errors.email = "Please enter a valid email address.";
  if (values.message.length > 3000) errors.message = "Please keep your message under 3000 characters.";

  return { values, errors };
}
