import Link from "next/link";
import { InfinityMark } from "@/components/infinity-mark";
import { ButtonLink, Eyebrow, Icon, Section, SectionTitle } from "@/components/ui";
import { services } from "@/lib/services";
import { site, testimonials, toJsonLd } from "@/lib/site";

const steps = [
  { title: "Discover", body: "We learn your goals, users and constraints, then agree scope, timeline and budget in writing." },
  { title: "Design", body: "Flows, wireframes and visual design you can click through before development starts." },
  { title: "Build", body: "Short sprints with working demos, so you see progress every week, not at the end." },
  { title: "Launch & support", body: "We deploy, monitor and keep improving. Your product doesn't stop at go-live." },
];

const reasons = [
  { title: "One team, end to end", body: "Design, development, deployment and support under one roof. No hand-off gaps.", icon: "M17 20h5v-2a4 4 0 00-5-3.9M9 20H2v-2a4 4 0 014-4h2a4 4 0 014 4v2zM8 10a3 3 0 100-6 3 3 0 000 6zm9 0a3 3 0 100-6 3 3 0 000 6z" },
  { title: "Clear communication", body: "A single point of contact, weekly updates and plain-language reports.", icon: "M21 12a8 8 0 01-11.6 7.1L3 21l1.9-6.4A8 8 0 1121 12z" },
  { title: "Modern, proven stack", body: "Tools chosen for speed, security and long-term maintainability, not trends.", icon: "M13 2L3 14h8l-1 8 10-12h-8z" },
  { title: "You own everything", body: "Source code, designs and accounts are yours, fully documented.", icon: "M7 11V7a5 5 0 0110 0v4M5 11h14v10H5z" },
];

// TODO(content): confirm with team.
const stack = ["Next.js", "React", "TypeScript", "Node.js", "React Native", "Flutter", "Python", "PostgreSQL", "Firebase", "AWS", "Docker", "Figma"];

// TODO(content): confirm timelines with team.
const faqs = [
  { q: "How much does a project cost?", a: "It depends on scope. After a short discovery call we send a quote broken down by feature, so you know exactly what you pay for." },
  { q: "How long does it take?", a: "A business website usually takes a few weeks; a first version of a mobile or web app usually a few months. You get a written timeline before we start." },
  { q: "Do you work with startups and small businesses?", a: "Yes. We often help founders scope a lean first version, launch it, and grow it based on real user feedback." },
  { q: "Can you take over an existing project?", a: "Yes. We start with a code and infrastructure review, fix what is risky, then continue development or support." },
  { q: "Who owns the code?", a: "You do. Source code, design files and accounts are handed over to you." },
];

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: toJsonLd({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          }),
        }}
      />
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_75%_40%,color-mix(in_oklab,var(--accent)_22%,transparent),transparent_70%)]"
        />
        <div className="relative mx-auto grid max-w-6xl items-center gap-16 px-5 pt-16 pb-24 sm:px-8 md:grid-cols-[1.1fr_1fr] md:pt-28 md:pb-32">
          <div>
            <Eyebrow>Software · Web · Mobile</Eyebrow>
            <h1 className="text-5xl leading-[1.05] font-medium tracking-tight text-balance sm:text-6xl">
              Your partner in building <span className="text-accent-strong">digital products</span> that last.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-pretty text-muted">
              Doot designs and develops websites, mobile apps and custom software for growing businesses. One team
              from first idea to launch, and long after.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <ButtonLink href="/contact">Start a project</ButtonLink>
              <ButtonLink href="/services" variant="ghost">
                Explore services
              </ButtonLink>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md md:max-w-none">
            <InfinityMark
              animated
              strokeWidth={6}
              className="w-full text-accent drop-shadow-[0_0_40px_color-mix(in_oklab,var(--accent)_45%,transparent)]"
            />
            {[
              { label: "Web", pos: "left-[6%] -top-[6%]" },
              { label: "Mobile", pos: "right-[4%] -top-[6%]" },
              { label: "Software", pos: "left-1/2 -translate-x-1/2 -bottom-[12%]" },
            ].map((chip) => (
              <span
                key={chip.label}
                className={`absolute ${chip.pos} rounded-full border border-border bg-surface/80 px-4 py-1.5 text-sm shadow-sm backdrop-blur`}
              >
                {chip.label}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <Section id="services">
        <SectionTitle
          eyebrow="What we do"
          title="Everything you need to launch and grow a digital product"
          lead="Pick one service or let us handle the whole journey."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="group flex flex-col rounded-3xl border border-border bg-surface p-7 transition hover:-translate-y-1 hover:border-accent"
            >
              <span className="grid size-12 place-items-center rounded-2xl bg-surface-2 text-accent-strong">
                <Icon d={s.icon} />
              </span>
              <h3 className="mt-6 text-xl font-medium">{s.title}</h3>
              <p className="mt-2 flex-1 text-muted">{s.short}</p>
              <span className="mt-6 text-sm font-medium text-accent-strong">
                Learn more <span className="inline-block transition group-hover:translate-x-1">→</span>
              </span>
            </Link>
          ))}
          <Link
            href="/contact"
            className="flex flex-col justify-between rounded-3xl bg-accent p-7 text-accent-fg transition hover:brightness-110"
          >
            <h3 className="text-xl font-medium">Not sure what you need?</h3>
            <p className="mt-2">Tell us the problem. We&apos;ll suggest the simplest way to solve it.</p>
            <span className="mt-6 text-sm font-medium">Talk to us →</span>
          </Link>
        </div>
      </Section>

      {/* Process */}
      <div className="border-y border-border bg-surface">
        <Section>
          <SectionTitle eyebrow="How we work" title="A simple process, no surprises" />
          <ol className="grid gap-8 md:grid-cols-4">
            {steps.map((step, i) => (
              <li key={step.title} className="relative border-t border-border pt-6">
                <span className="absolute -top-px left-0 h-px w-12 bg-accent" />
                <span className="text-sm text-accent-strong tabular-nums">0{i + 1}</span>
                <h3 className="mt-2 text-lg font-medium">{step.title}</h3>
                <p className="mt-2 text-muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </Section>
      </div>

      {/* Why Doot */}
      <Section>
        <div className="grid gap-12 md:grid-cols-[1fr_1.4fr]">
          <SectionTitle
            eyebrow="Why Doot"
            title="Built to work today and keep working tomorrow"
            lead="The ∞ in our name is a promise: we stay with the products we build."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {reasons.map((r) => (
              <div key={r.title} className="rounded-3xl border border-border p-6">
                <Icon d={r.icon} className="text-accent-strong" />
                <h3 className="mt-4 font-medium">{r.title}</h3>
                <p className="mt-2 text-sm text-muted">{r.body}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Tech */}
      <Section className="pt-0 sm:pt-0">
        <p className="text-center text-sm text-muted">Technologies we work with</p>
        <ul className="mx-auto mt-6 flex max-w-4xl flex-wrap justify-center gap-2">
          {stack.map((t) => (
            <li key={t} className="rounded-full border border-border px-4 py-2 text-sm">
              {t}
            </li>
          ))}
        </ul>
      </Section>

      {/* Testimonials: real ones only, see src/lib/site.ts */}
      {testimonials.length > 0 && (
        <div className="border-y border-border bg-surface">
          <Section>
            <SectionTitle eyebrow="Clients" title="What our clients say" />
            <div className="grid gap-4 md:grid-cols-2">
              {testimonials.map((t) => (
                <figure key={t.name} className="rounded-3xl border border-border bg-bg p-8">
                  <blockquote className="text-lg text-pretty">“{t.quote}”</blockquote>
                  <figcaption className="mt-6 text-sm text-muted">
                    <span className="font-medium text-fg">{t.name}</span> · {t.role}
                  </figcaption>
                </figure>
              ))}
            </div>
          </Section>
        </div>
      )}

      {/* FAQ */}
      <Section>
        <div className="grid gap-12 md:grid-cols-[1fr_1.4fr]">
          <SectionTitle eyebrow="FAQ" title="Questions we hear often" />
          <div className="divide-y divide-border border-y border-border">
            {faqs.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="text-xl text-accent-strong transition group-open:rotate-45" aria-hidden>
                    +
                  </span>
                </summary>
                <p className="mt-3 text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </Section>

      {/* CTA: always plum, both themes */}
      <Section className="pt-0 sm:pt-0">
        <div className="relative overflow-hidden rounded-[2rem] bg-plum px-8 py-16 text-center text-[#f6ece6] sm:px-16">
          <InfinityMark className="pointer-events-none absolute -bottom-16 -left-16 w-96 text-copper opacity-20" />
          <InfinityMark className="pointer-events-none absolute -top-16 -right-16 w-96 text-copper opacity-20" />
          <h2 className="relative text-3xl font-medium tracking-tight text-balance sm:text-5xl">
            Have an idea? Let&apos;s build it.
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-[#bca8b4]">
            Tell us about your project and we&apos;ll get back to you with next steps.
          </p>
          <div className="relative mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/contact" className="text-[#1c1119]">
              Start a project
            </ButtonLink>
            <a
              href={site.phoneHref}
              className="inline-flex items-center rounded-full border border-[#52354b] px-6 py-3 text-sm font-medium transition hover:border-copper"
            >
              Call {site.phone}
            </a>
          </div>
        </div>
      </Section>
    </>
  );
}
