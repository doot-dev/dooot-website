# Doot website rebuild: plan

Status: v1 built in this repo (Next.js 16, TypeScript, Tailwind v4, `src/` layout).
Source analysed: https://dooot.in (Hostinger Website Builder site, captured 5 Dec 2026).

---

## 1. What the current site is

Doot (brand written "Doot" / "DOOT", domain `dooot.in`) is a **software development agency**:
custom software, websites and mobile apps for businesses.

Current site is a one-page builder template:

| Area | Current content | Keep? |
| --- | --- | --- |
| Nav | Home, Contact, Terms and conditions | Expand (see sitemap) |
| Hero | "Your Partner in Software Development Solutions" | Keep idea, sharpen copy |
| Body | 3 near-identical paragraphs ("At doot, we specialize in...") | Replace with real services |
| Testimonials | "Anna Jenkins", "Danny Lores" | **Template placeholders, not real clients. Dropped until real ones exist** |
| Stats | 10 / 50 / 200 with mismatched labels | **Template numbers. Dropped until confirmed** |
| Contact form | Name, Mobile*, Email* | Keep, add message + spam guard |
| Phone | +91 91373 63939 | Keep |
| Socials | Links point to bare facebook.com / instagram.com / twitter.com | Dropped until real handles provided |
| Legal | Terms only; no privacy policy | Add privacy policy (needed: form collects personal data) |
| Tech | Expired SSL certificate on dooot.in | **Fix at hosting before launch** |

## 2. Brand

Taken from the logo (`img_5850...png`, 2160px "D∞t" wordmark: copper letters on plum) and the site CSS.

| Token | Hex | Use |
| --- | --- | --- |
| Plum 950 | `#170E14` | Dark theme page background |
| Plum 900 | `#2D1D29` | Logo background, dark surfaces, light-theme text |
| Plum 700 | `#52354B` | Borders / muted (dark) |
| Copper 500 | `#BA7A5F` | Primary accent (logo copper) |
| Copper 300 | `#E0B29B` | Accent on dark, highlights |
| Copper 700 | `#8F553F` | Accent text on light (AA contrast) |
| Cream 50 | `#FBF6F2` | Light theme background |

- **Two themes**: dark "Plum" (default when OS prefers dark) and light "Cream". Toggle in header, choice saved in `localStorage`, no flash on load (inline script sets class before paint).
- **Font**: Rubik (same as current site), via `next/font/google` (self-hosted at build).
- **Motif**: the ∞ in the logo. Used as the hero's animated line drawing.
- **Logo**: wordmark rebuilt as SVG/text in `src/components/logo.tsx` so it works on both themes. Original raster kept at `public/brand/doot-logo.jpg` (also used for favicon / Open Graph image).

## 3. Sitemap

| Route | Purpose | Notes |
| --- | --- | --- |
| `/` | Landing page | Hero, services, process, why Doot, tech, FAQ, CTA |
| `/services` | All services overview | Cards linking to detail pages |
| `/services/[slug]` | One page per service (5) | Statically generated via `generateStaticParams` |
| `/about` | Who we are, values, how we work | Team section waits for real people/photos |
| `/contact` | Contact form + phone | `/api/contact` route sends an email over SMTP; validation, honeypot, rate limit |
| `/privacy-policy` | Privacy policy | Written for India DPDP Act 2023. **Needs legal review** |
| `/terms-and-conditions` | Terms | Same URL as current site (old links keep working). **Needs legal review** |
| 404 | Branded not-found | `not-found.tsx` |
| `/sitemap.xml`, `/robots.txt` | SEO | `sitemap.ts`, `robots.ts` |

Services (`src/lib/services.ts`):
1. Web development (from current site)
2. Mobile app development (from current site)
3. Custom software (from current site)
4. UI/UX design (proposed, confirm)
5. Maintenance & support (proposed, confirm)

Deliberately **not** built yet (add when content exists):
- `/work` portfolio / case studies: no real projects to show.
- `/blog`: no content pipeline.
- `/careers`: no openings.
- Cookie policy / banner: site sets no tracking cookies. Needed once analytics is added.
- Testimonials section: renders automatically once real entries are added to `testimonials` in `src/lib/site.ts`.

## 4. Landing page sections (`/`)

1. **Hero**: headline, sub-copy, two CTAs (Start a project, See services), animated ∞ line art.
2. **Services grid**: 5 cards, icon + one-liner, link to detail page.
3. **Process**: Discover, Design, Build, Launch & support.
4. **Why Doot**: 4 value props.
5. **Tech stack**: chips. Confirm list with team.
6. **Testimonials**: hidden until real data.
7. **FAQ**: native `<details>` accordion (no JS).
8. **CTA band**: "Have an idea? Let's build it." + phone.

## 5. Tech decisions

| Decision | Choice | Why |
| --- | --- | --- |
| Framework | Next.js 16.5 App Router, `src/` dir, TypeScript | Requested; runs on any Node.js host |
| Styling | Tailwind CSS v4, CSS-variable theme tokens | Two themes without `dark:` on every element |
| Components | Hand-written Tailwind components in `src/components` | No UI kit needed yet. Watermelon UI / shadcn registry blocks can be added later with `npx shadcn@latest add <registry-url>`; they will pick up the same CSS tokens |
| Rendering | Static prerender (`cacheComponents` on) | Fast, cheap to host |
| Contact form | `fetch('/api/contact')` → Route Handler → nodemailer (SMTP) | One small API, no database needed for a contact form |
| Lead delivery | Email to `MAIL_TO` via Hostinger SMTP (`info@dooot.in`), Reply-To set to the visitor | Without SMTP settings, leads are only logged to the server console |
| Icons | Inline SVG | No icon library dependency |
| Images | No remote images; CSS/SVG visuals | Current site hotlinks Unsplash stock |

## 6. Folder structure

```
docs/PLAN.md                 this file
public/brand/doot-logo.jpg   original logo
src/
  app/
    layout.tsx               font, theme script, header/footer, metadata
    globals.css              Tailwind + theme tokens
    page.tsx                 landing page
    not-found.tsx
    sitemap.ts, robots.ts
    icon.svg, apple-icon.png, opengraph-image.jpg, manifest.ts
    about/page.tsx
    services/page.tsx
    services/[slug]/page.tsx
    contact/page.tsx
    api/contact/route.ts     contact form → SMTP email
    privacy-policy/page.tsx
    terms-and-conditions/page.tsx
  components/
    site-header.tsx          nav + mobile menu + theme toggle (client)
    site-footer.tsx
    infinity-mark.tsx        animated ∞ SVG
    contact-form.tsx         (client)
    ui.tsx                   Logo, Icon, ButtonLink, Section, PageHeader, Prose
  lib/
    site.ts                  name, phone, email, nav, socials, testimonials
    services.ts              service data
    contact.ts               form validation (+ contact.test.ts, run `npm test`)
```

## 7. Hosting (Node.js)

```bash
npm ci
npm run build
PORT=3000 npm start      # next start
```

Env vars: one git-ignored `.env` file (upload it to the host, or copy into hPanel):
- `NEXT_PUBLIC_SITE_URL` e.g. `https://dooot.in`
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, `MAIL_FROM`, `MAIL_TO` for contact-form email

Node 20.9+ required. Renew / reissue the SSL certificate for `dooot.in` and `www.dooot.in` (www currently fails TLS handshake).

## 8. Content needed from Doot (open items)

- [x] Business email address: `info@dooot.in` (Hostinger mailbox; free plan expires 13 Dec 2026, renew)
- [ ] Registered company name + address (legal pages use "Doot")
- [ ] Grievance officer name/email for privacy policy (DPDP)
- [ ] Real social profile URLs
- [ ] Confirm services 4 & 5 and tech stack list
- [ ] Real testimonials (with client permission) and real project stats
- [ ] 2–3 case studies to unlock `/work`
- [ ] Legal review of privacy policy and terms
- [ ] Vector (SVG) logo if available

## 9. Later phases

- Phase 2: `/work` case studies, testimonials, analytics (Plausible / GA4 + cookie banner).
- Phase 3: blog (MDX), careers.
