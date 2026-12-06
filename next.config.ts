import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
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
