import type { Metadata } from "next";

export const site = {
  name: "Doot",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://dooot.in",
  title: "Doot | Software, Website & Mobile App Development Company",
  tagline: "Software, web and mobile apps, built end to end.",
  description:
    "Doot designs and builds custom software, websites and Android & iOS apps for growing businesses. One team from idea to launch and beyond.",
  phone: "+91 91373 63939",
  phoneHref: "tel:+919137363939",
  email: "info@dooot.in" as string, // active Hostinger mailbox for dooot.in
  // TODO(content): registered legal entity name + address for legal pages.
  legalName: "Doot",
  legalUpdated: "5 December 2026",
  // TODO(content): current site links to bare facebook.com / instagram.com. Add real profiles.
  socials: [] as { label: string; href: string }[],
  nav: [
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
};

export const keywords = [
  "software development company",
  "web development company",
  "website development India",
  "mobile app development",
  "Android app development",
  "iOS app development",
  "custom software development",
  "UI/UX design agency",
  "Next.js development",
  "React Native development",
  "Doot",
];

/** Per-page metadata: title, description, keywords, canonical, Open Graph and Twitter in one place. */
export function pageMeta({
  title,
  description,
  path,
  keywords: extra = [],
}: {
  title?: string;
  description: string;
  path: string;
  keywords?: string[];
}): Metadata {
  const fullTitle = title ? `${title} | ${site.name}` : site.title;
  // A page-level openGraph object replaces the inherited opengraph-image file, so set the image explicitly.
  const images = [{ url: "/opengraph-image.jpg", width: 1200, height: 630, alt: "Doot logo: copper D∞t wordmark on deep plum" }];
  return {
    ...(title && { title }),
    description,
    keywords: [...extra, ...keywords],
    alternates: { canonical: path },
    openGraph: { title: fullTitle, description, url: path, type: "website", siteName: site.name, locale: "en_IN", images },
    twitter: { card: "summary_large_image", title: fullTitle, description, images },
  };
}

/** JSON for <script type="application/ld+json">, with "<" escaped so content can never close the script tag. */
export const toJsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");

export type Testimonial = { quote: string; name: string; role: string };

// Real client quotes only, with permission. Section on home page is hidden while empty.
export const testimonials: Testimonial[] = [];
