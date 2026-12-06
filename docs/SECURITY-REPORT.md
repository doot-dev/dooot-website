# Security report: Doot website

Date: 6 December 2026
Scope: this repository (Next.js 16.5 marketing site), tested against the production build (`npm run build && npm start`) on localhost.
Not in scope: Hostinger hosting, DNS, email and the SSL certificate (SSL is being handled separately by Doot).

> The Notion security checklist could not be read: the Notion connector is not authorised in this session. These checks follow OWASP Top 10 / ASVS basics and the Next.js security guides. Once Notion is connected, they can be cross-checked item by item.

## Summary

| Result | Count |
| --- | --- |
| Passed as built | 14 |
| Fixed in this audit | 7 |
| Accepted risk (documented) | 3 |
| Open (outside the code) | 2 |

Lighthouse after the changes: 100 / 100 / 100 / 100 (Performance, Accessibility, Best Practices, SEO) on mobile and desktop.

## Fixed in this audit

| # | Issue | Risk | Fix | Verified by |
| --- | --- | --- | --- | --- |
| 1 | No security headers | Clickjacking, MIME sniffing, weaker XSS defence, referrer leaks | `next.config.ts` sends CSP, HSTS, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, COOP and CORP on every response | `curl -I` on pages and `/_next/static` assets |
| 2 | `X-Powered-By: Next.js` header | Reveals the stack | `poweredByHeader: false` | Header absent |
| 3 | Contact form had no rate limit | Spam, lead flooding, mailbox abuse | Max 5 submissions per IP per 10 minutes (`allowSubmission` in `src/lib/contact.ts`) | Unit test, plus live: submissions 1–5 accepted, 6th "Too many messages" |
| 4 | No request size limit on the contact endpoint | Memory and bandwidth abuse | `/api/contact` rejects bodies over 64 KB (HTTP 413) | 200 KB POST rejected |
| 5 | JSON-LD written with plain `JSON.stringify` | If text ever comes from a CMS, a `</script>` in it could inject HTML | `toJsonLd()` escapes `<` as `<` | Build passes, structured data unchanged |
| 6 | No security contact | Researchers cannot report issues | `/.well-known/security.txt` (contact `info@dooot.in`, expires 2027-12-06) | Served with 200 |
| 7 | `www` and root both served the site | Duplicate host, HSTS split across hosts | 308 redirect `www.dooot.in/*` → `https://dooot.in/*` | `curl -H "Host: www.dooot.in"` |

### Headers now sent

```
Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline';
  img-src 'self' blob: data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self';
  form-action 'self'; frame-ancestors 'none'; manifest-src 'self'; upgrade-insecure-requests
Strict-Transport-Security: max-age=63072000
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()
Cross-Origin-Opener-Policy: same-origin
Cross-Origin-Resource-Policy: same-origin
```

Checked in Chrome with the CSP active: pages hydrate, the theme toggle works and the contact form submits.

HSTS deliberately has no `includeSubDomains`: other projects run on `khellowzi.dooot.in` and `dootrec.dooot.in`, and this site must not force them onto HTTPS.

## Passed as built

| # | Check | Evidence |
| --- | --- | --- |
| 1 | Dependency vulnerabilities | `npm audit`: 0 vulnerabilities (production and dev) |
| 2 | Secrets in code or git history | All commits scanned for keys, tokens, passwords and private keys: none found |
| 3 | Env files not committed | The single `.env` file is git-ignored (`.env*`) |
| 4 | Secrets stay on the server | SMTP credentials have no `NEXT_PUBLIC_` prefix and are read only in the `/api/contact` route handler |
| 5 | Source and config files not served | `/.env`, `/.env.local`, `/package.json`, `/next.config.ts`, `/src/...`, `/.git/config`: all 404 |
| 6 | Production source maps not served | `*.js.map` → 404 |
| 7 | Path traversal | `/_next/../package.json` → 404 |
| 8 | CSRF on the contact form | `/api/contact` only accepts posts whose `Origin` host matches the request host. Forged `Origin: https://evil.example` → 403; missing `Origin` → 403 |
| 9 | Server-side validation and email safety | `parseContact` checks phone, email and lengths on the server; email HTML escapes all visitor input and strips line breaks from the subject (tests in `src/lib/contact.test.ts`); browser validation is not trusted |
| 10 | XSS in rendered content | React escapes all output; `dangerouslySetInnerHTML` is used only for the static theme script and JSON-LD built from code constants |
| 11 | Error details not leaked | Failed actions return a generic message or an opaque digest, never a stack trace |
| 12 | Open redirects | The only redirect has a fixed destination |
| 13 | External links | `target="_blank"` links use `rel="noopener noreferrer"` |
| 14 | Cookies, sessions, auth | None used; the theme choice sits in `localStorage` and is only compared with fixed strings |

## Accepted risks

| # | Item | Why accepted | Upgrade path |
| --- | --- | --- | --- |
| 1 | CSP allows `'unsafe-inline'` scripts (Lighthouse flags this as advice; score still 100) | Nonce-based CSP forces every page to render on each request and does not work with the static prerendering this site uses (Next.js CSP guide). The site never renders user content as HTML | Move to the experimental SRI (hash-based) CSP once stable, or to nonces if the site adds user content |
| 2 | Rate limit is in memory, per process | Correct for one Node process, which is how a site this size runs; resets on restart | Redis / Upstash if the app runs on several instances |
| 3 | Enquiry details logged to the server console while SMTP is not configured | Prevents enquiries being lost silently during setup | Fill the SMTP values in `.env` before launch |

## Open (outside the code)

1. **SSL certificate** on dooot.in / www.dooot.in expired on 5 Aug 2026; being handled by Doot. Browsers only apply HSTS once valid HTTPS is served.
2. **HSTS preload** is not enabled on purpose. Only add `preload` (which also requires `includeSubDomains`) after every `*.dooot.in` subdomain has stable HTTPS, because it is hard to undo.

## Before going live

- [ ] Fill the SMTP values in `.env` and send one test enquiry
- [ ] Confirm the host passes the real visitor IP in `x-forwarded-for`; otherwise all visitors share one rate limit
- [ ] Check headers on the live URL at https://securityheaders.com and https://developer.mozilla.org/en-US/observatory
- [ ] Run `npm audit` before every deploy

## How to re-run

```bash
npm audit
npm test
npm run build && PORT=3123 npm start
curl -sI http://localhost:3123/ | grep -iE "content-security|strict-transport|x-frame|x-content|referrer|permissions|cross-origin|powered"
```
