import nodemailer from "nodemailer";
import { allowSubmission, parseContact } from "@/lib/contact";
import { buildContactEmail } from "@/lib/contact-email";

const MAX_BODY_BYTES = 64 * 1024;

const json = (body: object, status = 200) => Response.json(body, { status });

/** Route Handlers have no built-in CSRF check (Server Actions did): only accept posts from our own pages. */
function sameOrigin(req: Request) {
  const origin = req.headers.get("origin");
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  if (!origin || !host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export async function POST(req: Request) {
  if (!sameOrigin(req)) return json({ message: "Forbidden" }, 403);

  const length = Number(req.headers.get("content-length") ?? 0);
  if (!length || length > MAX_BODY_BYTES) return json({ message: "Request too large." }, 413);

  const form = await req.formData();

  // Honeypot: hidden field real users never fill. Pretend success so bots move on.
  if (form.get("company")) return json({ ok: true });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || req.headers.get("x-real-ip") || "unknown";
  if (!allowSubmission(ip)) {
    return json({ message: "Too many messages. Please wait a few minutes or call us." }, 429);
  }

  const { values, errors } = parseContact(form);
  if (Object.keys(errors).length) return json({ message: "Please fix the highlighted fields.", errors }, 400);

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD, MAIL_FROM, MAIL_TO } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASSWORD || !MAIL_TO) {
    // ponytail: SMTP not configured yet (fill .env). Logged so the enquiry is not lost during setup.
    console.warn("[contact] SMTP not configured. Enquiry not emailed:", values);
    return json({ ok: true });
  }

  const port = Number(SMTP_PORT || 465);
  try {
    const transport = nodemailer.createTransport({
      host: SMTP_HOST,
      port,
      secure: port === 465, // 465 = TLS from the start; 587 = STARTTLS
      auth: { user: SMTP_USER, pass: SMTP_PASSWORD },
      connectionTimeout: 10_000,
    });
    await transport.sendMail({
      from: MAIL_FROM || SMTP_USER,
      to: MAIL_TO,
      replyTo: values.email,
      ...buildContactEmail(values),
    });
  } catch (err) {
    console.error("[contact] email send failed", err);
    return json({ message: "Sorry, we couldn't send your message. Please try again or call us." }, 502);
  }

  return json({ ok: true });
}
