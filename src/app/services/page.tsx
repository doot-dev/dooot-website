import type { Metadata } from "next";
import { pageMeta } from "@/lib/site";
import Link from "next/link";
import { ButtonLink, Icon, PageHeader, Section } from "@/components/ui";
import { services } from "@/lib/services";

export const metadata: Metadata = pageMeta({
  title: "Software, Web & Mobile App Development Services",
  description:
    "Web development, Android & iOS app development, custom software, UI/UX design and maintenance. Explore Doot's services for growing businesses.",
  path: "/services",
  keywords: ["IT services", "app development services"],
});

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="From first sketch to a product people rely on"
        lead="Choose a single service or work with us across the whole lifecycle."
      />
      <Section>
        <div className="divide-y divide-border border-y border-border">
          {services.map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="group grid gap-4 py-10 md:grid-cols-[auto_1fr_auto] md:items-center md:gap-10"
            >
              <span className="grid size-14 place-items-center rounded-2xl bg-surface-2 text-accent-strong">
                <Icon d={s.icon} className="size-7" />
              </span>
              <div>
                <h2 className="text-2xl font-medium transition group-hover:text-accent-strong">{s.title}</h2>
                <p className="mt-2 max-w-2xl text-muted">{s.intro}</p>
              </div>
              <span className="text-2xl text-accent-strong transition group-hover:translate-x-1" aria-hidden>
                →
              </span>
            </Link>
          ))}
        </div>
        <div className="mt-16 text-center">
          <ButtonLink href="/contact">Discuss your project</ButtonLink>
        </div>
      </Section>
    </>
  );
}
