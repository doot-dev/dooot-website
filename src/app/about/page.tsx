import type { Metadata } from "next";
import { pageMeta } from "@/lib/site";
import { InfinityMark } from "@/components/infinity-mark";
import { ButtonLink, PageHeader, Section, SectionTitle } from "@/components/ui";

export const metadata: Metadata = pageMeta({
  title: "About Us",
  description:
    "Doot is a software, web and mobile app development studio. Meet the team that builds reliable digital products and supports them long after launch.",
  path: "/about",
  keywords: ["about Doot", "software studio"],
});

const values = [
  { title: "Clarity over jargon", body: "We explain trade-offs in plain language so you can make good decisions." },
  { title: "Quality you can see", body: "Clean code, tested features and interfaces that feel considered." },
  { title: "Honest estimates", body: "Realistic timelines and transparent pricing. If something changes, you hear it first." },
  { title: "Long-term thinking", body: "We build so your product is easy to maintain, extend and hand over." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Doot"
        title="A focused team that builds software for the long run"
        lead="We help businesses turn ideas into reliable websites, mobile apps and custom software, and we stay on to keep them growing."
      />

      <Section>
        <div className="grid items-center gap-16 md:grid-cols-2">
          <div className="space-y-5 text-lg text-pretty text-muted">
            <p>
              Doot started with a simple belief: good software should be easy to use, easy to maintain and built by
              people who care how it turns out.
            </p>
            <p>
              We work with startups, small businesses and growing companies, from first prototype to production apps
              used every day.
            </p>
            <p>
              The <span className="text-accent-strong">∞</span> in our logo stands for that: continuous improvement,
              and partnerships that don&apos;t end at launch.
            </p>
          </div>
          <div className="grid aspect-[4/3] place-items-center rounded-[2rem] bg-plum p-12">
            <InfinityMark animated className="w-full text-copper" />
          </div>
        </div>
      </Section>

      <div className="border-y border-border bg-surface">
        <Section>
          <SectionTitle eyebrow="What we value" title="How we like to work" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <div key={v.title} className="rounded-3xl border border-border bg-bg p-7">
                <span className="text-sm text-accent-strong tabular-nums">0{i + 1}</span>
                <h3 className="mt-3 text-lg font-medium">{v.title}</h3>
                <p className="mt-2 text-muted">{v.body}</p>
              </div>
            ))}
          </div>
        </Section>
      </div>

      <Section className="text-center">
        <h2 className="text-3xl font-medium tracking-tight text-balance sm:text-4xl">Let&apos;s build something together</h2>
        <p className="mx-auto mt-4 max-w-xl text-muted">Tell us what you are working on. We&apos;ll take it from there.</p>
        <ButtonLink href="/contact" className="mt-8">
          Get in touch
        </ButtonLink>
      </Section>
    </>
  );
}
