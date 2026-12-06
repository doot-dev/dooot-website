import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { Icon, PageHeader, Section } from "@/components/ui";
import { pageMeta, site } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Contact Us for a Project Estimate",
  description:
    "Tell Doot about your website, mobile app or software project. Call +91 91373 63939 or send the form and we'll reply with next steps and an estimate.",
  path: "/contact",
  keywords: ["hire app developers", "website quote", "app development cost"],
});

export default function ContactPage() {
  const channels = [
    {
      label: "Call us",
      value: site.phone,
      href: site.phoneHref,
      icon: "M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1 1 .4 1.9.7 2.8a2 2 0 01-.5 2.1L8 9.9a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.4c.9.3 1.8.6 2.8.7a2 2 0 011.7 2z",
    },
    ...(site.email
      ? [{ label: "Email", value: site.email, href: `mailto:${site.email}`, icon: "M4 4h16v16H4zM4 6l8 7 8-7" }]
      : []),
  ];

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let's talk about your project"
        lead="Share a few details and we'll get back to you with next steps, questions or an estimate."
      />
      <Section>
        <div className="grid gap-12 md:grid-cols-[1fr_1.6fr]">
          <aside className="space-y-4">
            {channels.map((c) => (
              <a
                key={c.label}
                href={c.href}
                className="flex items-center gap-4 rounded-3xl border border-border p-6 transition hover:border-accent"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-surface-2 text-accent-strong">
                  <Icon d={c.icon} />
                </span>
                <span>
                  <span className="block text-sm text-muted">{c.label}</span>
                  <span className="text-lg font-medium">{c.value}</span>
                </span>
              </a>
            ))}
            <div className="rounded-3xl bg-surface-2 p-6">
              <h2 className="font-medium">What happens next</h2>
              <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-muted">
                <li>We read your message and reply with any questions.</li>
                <li>A short call to understand goals, scope and timeline.</li>
                <li>You receive a written proposal and estimate.</li>
              </ol>
            </div>
          </aside>
          <ContactForm />
        </div>
      </Section>
    </>
  );
}
