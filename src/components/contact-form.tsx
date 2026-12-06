"use client";

import Link from "next/link";
import { type FormEvent, type InputHTMLAttributes, useState } from "react";
import type { ContactErrors } from "@/lib/contact";
import { buttonClass } from "./ui";

const input =
  "mt-2 w-full rounded-2xl border border-border bg-bg px-4 py-3 text-fg placeholder:text-muted/60 transition outline-none focus:border-accent focus:ring-2 focus:ring-accent/30 aria-[invalid=true]:border-red-500";

function Field({
  name,
  label,
  error,
  ...props
}: { name: string; label: string; error?: string } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label htmlFor={name} className="text-sm font-medium">
        {label}
      </label>
      <input
        id={name}
        name={name}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
        className={input}
        {...props}
      />
      {error && (
        <p id={`${name}-error`} className="mt-2 text-sm text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactForm() {
  const [state, setState] = useState<{ status: "idle" | "success" | "error"; message?: string; errors?: ContactErrors }>({
    status: "idle",
  });
  const [pending, setPending] = useState(false);
  const e = state.errors ?? {};

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    try {
      const res = await fetch("/api/contact", { method: "POST", body: new FormData(event.currentTarget) });
      const data = await res.json().catch(() => ({}));
      setState(res.ok ? { status: "success" } : { status: "error", message: data.message, errors: data.errors });
    } catch {
      setState({ status: "error", message: "Network error. Please try again or call us." });
    } finally {
      setPending(false);
    }
  }

  if (state.status === "success") {
    return (
      <div role="status" className="rounded-3xl border border-border bg-surface p-10 text-center">
        <p className="text-2xl font-medium">Thank you!</p>
        <p className="mt-3 text-muted">We&apos;ve received your message and will get back to you soon.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="relative space-y-6 rounded-3xl border border-border bg-surface p-6 sm:p-10">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field name="name" label="Name" autoComplete="name" maxLength={100} error={e.name} />
        <Field
          name="phone"
          label="Mobile number *"
          type="tel"
          autoComplete="tel"
          required
          error={e.phone}
        />
      </div>
      <Field
        name="email"
        label="Email address *"
        type="email"
        autoComplete="email"
        required
        error={e.email}
      />
      <div>
        <label htmlFor="message" className="text-sm font-medium">
          Tell us about your project
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          maxLength={3000}
          aria-invalid={!!e.message}
          className={input}
          placeholder="What are you building, and by when?"
        />
        {e.message && <p className="mt-2 text-sm text-red-500">{e.message}</p>}
      </div>

      {/* Honeypot: hidden from people, filled by bots */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Company <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {state.status === "error" && state.message && (
        <p role="alert" className="text-sm text-red-500">
          {state.message}
        </p>
      )}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted">
          By submitting, you agree to our{" "}
          <Link href="/privacy-policy" className="underline hover:text-accent-strong">
            privacy policy
          </Link>
          .
        </p>
        <button type="submit" disabled={pending} className={buttonClass()}>
          {pending ? "Sending…" : "Send message"}
        </button>
      </div>
    </form>
  );
}
