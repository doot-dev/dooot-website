# SEO & Lighthouse report: Doot website

Date: 6 December 2026
Tested: production build (`npm run build && npm start`) on localhost, Lighthouse 13.7.0 (CLI), headless Chrome.
Mobile = emulated Moto G Power, slow 4G, 4× CPU slowdown. Desktop = Lighthouse desktop preset.

## Summary

All 8 pages score **100 / 100 / 100 / 100** (Performance, Accessibility, Best Practices, SEO) on both mobile and desktop.
The dark theme was checked separately on the home page: Accessibility, Best Practices and SEO all 100.

The first run found two accessibility issues (scores 91–96). Both were fixed before the final run; see [Fixes made during audit](#fixes-made-during-audit).

Full HTML reports for the home page: [lighthouse/home-mobile.html](lighthouse/home-mobile.html), [lighthouse/home-desktop.html](lighthouse/home-desktop.html).

## Scores

### Mobile

| Page | Perf | A11y | Best Pr. | SEO | FCP | LCP | TBT | CLS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | 100 | 100 | 100 | 100 | 0.8 s | 0.8 s | 10 ms | 0 |
| `/services` | 100 | 100 | 100 | 100 | 0.8 s | 0.8 s | 20 ms | 0 |
| `/services/web-development` | 100 | 100 | 100 | 100 | 0.8 s | 0.8 s | 20 ms | 0 |
| `/services/mobile-app-development` | 100 | 100 | 100 | 100 | 0.8 s | 0.8 s | 10 ms | 0 |
| `/about` | 100 | 100 | 100 | 100 | 0.8 s | 0.8 s | 20 ms | 0 |
| `/contact` | 100 | 100 | 100 | 100 | 0.8 s | 0.8 s | 10 ms | 0 |
| `/privacy-policy` | 100 | 100 | 100 | 100 | 0.8 s | 0.8 s | 10 ms | 0 |
| `/terms-and-conditions` | 100 | 100 | 100 | 100 | 0.8 s | 0.8 s | 10 ms | 0 |

### Desktop

| Page | Perf | A11y | Best Pr. | SEO | FCP | LCP | TBT | CLS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| All 8 pages above | 100 | 100 | 100 | 100 | 0.2 s | 0.2 s | 0 ms | 0 |

These are lab numbers on localhost, so there is no real network distance. Expect somewhat slower real-world load times once hosted. Every page is static HTML with no remote images, so scores should stay high.

## Fixes made during audit

| Issue | Where | Fix |
| --- | --- | --- |
| `aria-label` on a `<span>` with no role (`aria-prohibited-attr`) | Logo in header and footer, every page | Added `role="img"` so screen readers announce "Doot" (`src/components/ui.tsx`) |
| Text contrast 3.43:1 (needs 4.5:1) | "Not sure what you need?" card on home | Removed `opacity-80` from the paragraph (`src/app/page.tsx`) |
| Share image missing on inner pages | Every page except `/` | In Next.js, a page-level `openGraph` object replaces the inherited `opengraph-image` file. `pageMeta()` now sets the image explicitly (`src/lib/site.ts`) |

## SEO implementation

### Titles and descriptions

| Page | `<title>` | Description (chars) |
| --- | --- | --- |
| `/` | Doot \| Software, Website & Mobile App Development Company | 137 |
| `/services` | Software, Web & Mobile App Development Services \| Doot | 142 |
| `/services/web-development` | Web development services \| Doot | 154 |
| `/services/mobile-app-development` | Mobile app development services \| Doot | 135 |
| `/services/custom-software` | Custom software services \| Doot | 122 |
| `/services/ui-ux-design` | UI/UX design services \| Doot | 140 |
| `/services/maintenance-support` | Maintenance & support services \| Doot | 122 |
| `/about` | About Us \| Doot | 147 |
| `/contact` | Contact Us for a Project Estimate \| Doot | 148 |
| `/privacy-policy` | Privacy Policy \| Doot | 144 |
| `/terms-and-conditions` | Terms and Conditions \| Doot | 143 |
| 404 | Page not found \| Doot | `noindex` |

Every description is unique and under 160 characters, so search results show it in full.

### On every page (via `pageMeta()` in `src/lib/site.ts`)

- `<meta name="description">` and `<meta name="keywords">`: a shared list plus page-specific terms (service pages add their tech stack)
- `<link rel="canonical">` pointing at `https://dooot.in/<path>`. Set `NEXT_PUBLIC_SITE_URL` if the domain changes.
- Open Graph: `og:title`, `og:description`, `og:url`, `og:type`, `og:site_name`, `og:locale=en_IN`, `og:image` (1200×630) with alt text
- Twitter card: `summary_large_image` with title, description and image
- `robots: index, follow`, `max-image-preview: large`
- `<html lang="en-IN">`

Note: Google ignores the `keywords` meta tag for ranking. It is included as requested; titles, descriptions, headings and page copy carry the real ranking weight.

### Structured data (JSON-LD)

- **Site-wide:** `ProfessionalService` (name, URL, logo, phone, area served: India) and `WebSite`
- **Home:** `FAQPage` built from the FAQ section
- **Service pages:** `Service`, linked to the organisation

Validate after launch at https://search.google.com/test/rich-results.

### Icons and app manifest

| File | Purpose |
| --- | --- |
| `src/app/icon.svg` | Favicon: copper ∞ on plum. Sharp at any size, visible on light and dark browser tabs |
| `src/app/apple-icon.png` | 180×180 iOS home-screen icon, cropped from the original logo |
| `src/app/opengraph-image.jpg` | 1200×630 share image (WhatsApp, LinkedIn, X, Slack), cropped from the logo |
| `src/app/opengraph-image.alt.txt` | Alt text for the share image |
| `src/app/manifest.ts` | `/manifest.webmanifest`: name, colours, icons |

### Crawling

- `/sitemap.xml`: all 11 public URLs
- `/robots.txt`: allows all, points to the sitemap
- 404 page is `noindex`

## After launch: to-do

Status as of 6 December 2026.

| # | Item | Status |
| --- | --- | --- |
| 1 | SSL certificate on dooot.in / www.dooot.in | **Open, handled by Doot.** The Let's Encrypt certificate (covers both names) expired on 5 Aug 2026. DNS is correct (both names point to Hostinger's CDN), so the renewal is stuck on the Hostinger Website Builder side. A new certificate is expected when the new site goes live |
| 2 | Google Search Console + Bing Webmaster Tools, submit `https://dooot.in/sitemap.xml` | Open: needs the owner's Google / Microsoft account, after launch |
| 3 | One canonical host (`www` → root) | **Done.** `next.config.ts` 301/308-redirects `www.dooot.in/*` to `https://dooot.in/*`; canonical tags already point to `dooot.in` |
| 4 | Rich Results Test | Structured data validated locally (all blocks parse, required fields present). Run Google's test on the live URL after launch |
| 5 | Business email + social links | **Email done:** `info@dooot.in` (active Hostinger mailbox) now in footer, contact page, legal pages and JSON-LD. Social links still open: need real profile URLs |
| 6 | Google Business Profile | Open: owner's Google account |
| 7 | PageSpeed Insights on live URL | Open: after launch |

Heads-up: the Hostinger **Free Business Email** plan for dooot.in (`info@dooot.in`) expires on **13 Dec 2026**. Renew it so the address shown on the site keeps receiving mail.

## How to re-run

```bash
npm run build && PORT=3123 npm start
npx lighthouse http://localhost:3123/ --view                   # mobile
npx lighthouse http://localhost:3123/ --preset=desktop --view  # desktop
```
