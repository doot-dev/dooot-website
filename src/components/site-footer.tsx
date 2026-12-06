import Link from "next/link";
import { services } from "@/lib/services";
import { site } from "@/lib/site";
import { Logo } from "./ui";

const linkClass = "text-sm text-muted transition hover:text-accent-strong";

export function SiteFooter() {
  const columns = [
    { title: "Services", links: services.map((s) => ({ label: s.title, href: `/services/${s.slug}` })) },
    {
      title: "Company",
      links: [...site.nav, { label: "Privacy policy", href: "/privacy-policy" }, { label: "Terms & conditions", href: "/terms-and-conditions" }],
    },
  ];

  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo className="text-3xl" />
          <p className="mt-4 max-w-xs text-sm text-pretty text-muted">{site.tagline}</p>
          <div className="mt-6 space-y-2">
            <a href={site.phoneHref} className={`${linkClass} block`}>
              {site.phone}
            </a>
            {site.email && (
              <a href={`mailto:${site.email}`} className={`${linkClass} block`}>
                {site.email}
              </a>
            )}
          </div>
          {site.socials.length > 0 && (
            <ul className="mt-6 flex gap-4">
              {site.socials.map((s) => (
                <li key={s.href}>
                  <a href={s.href} className={linkClass} target="_blank" rel="noopener noreferrer">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        {columns.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h2 className="text-xs font-medium tracking-[0.2em] text-fg uppercase">{col.title}</h2>
            <ul className="mt-5 space-y-3">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkClass}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-border">
        <p className="mx-auto max-w-6xl px-5 py-6 text-xs text-muted sm:px-8">© {site.legalName}. All rights reserved.</p>
      </div>
    </footer>
  );
}
