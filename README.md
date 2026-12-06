# Doot website

Marketing site for Doot (dooot.in): software, web and mobile app development.
Next.js 16 (App Router, `src/`), TypeScript, Tailwind CSS v4. Plan and open content items: [docs/PLAN.md](docs/PLAN.md).

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
npm test         # contact form validation
npm run lint
```

## Deploy (any Node.js host, Node 20.9+)

```bash
npm ci
npm run build
PORT=3000 npm start
```

Copy `.env.example` to `.env.local` (or set in the host panel):

- `NEXT_PUBLIC_SITE_URL`: public URL, used for sitemap and Open Graph. Default `https://dooot.in`.
- `CONTACT_WEBHOOK_URL`: optional. Contact form leads are POSTed here as JSON. Without it they are only logged.

## Where things live

- Brand colours / themes: `src/app/globals.css`
- Phone, email, nav, socials, testimonials: `src/lib/site.ts`
- Services content: `src/lib/services.ts`
- Shared components: `src/components/`
