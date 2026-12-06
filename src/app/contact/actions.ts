"use server";

import { headers } from "next/headers";
import { allowSubmission, type ContactErrors, type ContactFields, parseContact } from "@/lib/contact";

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: ContactErrors;
  values?: ContactFields;
};

export async function submitContact(_prev: ContactState, form: FormData): Promise<ContactState> {
  // Honeypot: hidden field real users never fill. Pretend success so bots move on.
  if (form.get("company")) return { status: "success" };

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0].trim() || h.get("x-real-ip") || "unknown";
  if (!allowSubmission(ip)) {
    return { status: "error", message: "Too many messages. Please wait a few minutes or call us." };
  }

  const { values, errors } = parseContact(form);
  if (Object.keys(errors).length) {
    return { status: "error", message: "Please fix the highlighted fields.", errors, values };
  }

  const lead = { ...values, submittedAt: new Date().toISOString(), source: "dooot.in contact form" };
  const webhook = process.env.CONTACT_WEBHOOK_URL;

  if (!webhook) {
    // ponytail: no delivery configured yet; set CONTACT_WEBHOOK_URL to receive leads (see docs/PLAN.md).
    console.warn("[contact] CONTACT_WEBHOOK_URL not set. Lead not delivered:", lead);
    return { status: "success" };
  }

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lead),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
  } catch (err) {
    console.error("[contact] delivery failed", err);
    return {
      status: "error",
      message: "Sorry, we couldn't send your message. Please try again or call us.",
      values,
    };
  }

  return { status: "success" };
}
