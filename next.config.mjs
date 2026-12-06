const isDev = process.env.NODE_ENV === "development";

// Static site, so no nonces (they force dynamic rendering). 'unsafe-inline' scripts are needed for
// Next.js inline bootstrap + theme script; no user content is ever rendered as HTML.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' blob: data:",
  "font-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "manifest-src 'self'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  // No includeSubDomains: other projects live on *.dooot.in (khellowzi, dootrec) and must not be forced to HTTPS by this site.
  { key: "Strict-Transport-Security", value: "max-age=63072000" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
];

// Plain JS, not .ts: Hostinger's build loader fails to compile next.config.ts.
/** @type {import("next").NextConfig} */
const nextConfig = {
  cacheComponents: true,
  poweredByHeader: false,
  experimental: {
    // Contact form is a few KB at most; default is 1 MB.
    serverActions: { bodySizeLimit: "64kb" },
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  // One canonical host for search engines: www.dooot.in -> dooot.in (301).
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.dooot.in" }],
        destination: "https://dooot.in/:path*",
        permanent: true,
      },
    ];
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
