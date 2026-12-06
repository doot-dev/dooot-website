export type ContactFields = { name: string; phone: string; email: string; message: string };
export type ContactErrors = Partial<Record<keyof ContactFields, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE = /^\+?[\d\s()-]{7,20}$/;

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
