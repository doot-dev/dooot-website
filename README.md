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

All settings live in one git-ignored `.env` file in the project root (upload the same file to the host, or copy its values into hPanel > Node.js > Environment variables):

- `NEXT_PUBLIC_SITE_URL`: public URL, used for sitemap and Open Graph. Default `https://dooot.in`.
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`: mailbox used to send contact-form emails (Hostinger: `smtp.hostinger.com`, `465`).
- `MAIL_FROM`, `MAIL_TO`: sender shown in the inbox and where enquiries are delivered.

Without SMTP settings the contact form only logs enquiries to the server console.

Hostinger builds use `next build --webpack`: their servers can only run Next.js's WebAssembly compiler, which does not support Turbopack.

## Where things live

- Brand colours / themes: `src/app/globals.css`
- Phone, email, nav, socials, testimonials: `src/lib/site.ts`
- Services content: `src/lib/services.ts`
- Shared components: `src/components/`
- Contact form email: `src/app/api/contact/route.ts`
