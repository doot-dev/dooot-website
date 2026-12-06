import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ButtonLink, Icon, PageHeader, Section } from "@/components/ui";
import { getService, services } from "@/lib/services";
import { pageMeta, site, toJsonLd } from "@/lib/site";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) return {};
  return pageMeta({
    title: `${service.title} services`,
    description: `${service.short} ${service.offers.map((o) => o.title).join(", ")} by Doot.`,
    path: `/services/${service.slug}`,
    keywords: [service.title.toLowerCase(), ...service.stack],
  });
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const service = getService((await params).slug);
  if (!service) notFound();
  const others = services.filter((s) => s.slug !== service.slug);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: toJsonLd({
            "@context": "https://schema.org",
            "@type": "Service",
            name: service.title,
            description: service.intro,
            serviceType: service.title,
            url: `${site.url}/services/${service.slug}`,
            provider: { "@id": `${site.url}/#organization` },
            areaServed: "IN",
          }),
        }}
      />
      <PageHeader eyebrow="Service" title={service.title} lead={service.intro} />

      <Section>
        <h2 className="text-3xl font-medium tracking-tight">What&apos;s included</h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {service.offers.map((o) => (
            <div key={o.title} className="rounded-3xl border border-border bg-surface p-7">
              <span className="grid size-10 place-items-center rounded-xl bg-surface-2 text-accent-strong">
                <Icon d={service.icon} className="size-5" />
              </span>
              <h3 className="mt-5 text-lg font-medium">{o.title}</h3>
              <p className="mt-2 text-muted">{o.body}</p>
            </div>
          ))}
        </div>

        <h2 className="mt-20 text-sm font-medium tracking-[0.2em] text-muted uppercase">Typical tools</h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {service.stack.map((t) => (
            <li key={t} className="rounded-full border border-border px-4 py-2 text-sm">
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-20 flex flex-col items-start justify-between gap-6 rounded-3xl bg-surface-2 p-10 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl font-medium">Need help with {service.title.toLowerCase()}?</h2>
            <p className="mt-2 text-muted">Share a few details and we&apos;ll come back with a plan and estimate.</p>
          </div>
          <ButtonLink href="/contact">Get an estimate</ButtonLink>
        </div>
      </Section>

      <Section className="border-t border-border">
        <h2 className="text-sm font-medium tracking-[0.2em] text-muted uppercase">Other services</h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {others.map((s) => (
            <li key={s.slug}>
              <Link
                href={`/services/${s.slug}`}
                className="flex h-full items-center gap-3 rounded-2xl border border-border p-5 transition hover:border-accent"
              >
                <Icon d={s.icon} className="size-5 shrink-0 text-accent-strong" />
                <span className="font-medium">{s.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
