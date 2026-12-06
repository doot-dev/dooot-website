import type { MetadataRoute } from "next";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/services", "/about", "/contact", "/privacy-policy", "/terms-and-conditions"];
  return [...paths, ...services.map((s) => `/services/${s.slug}`)].map((p) => ({ url: `${site.url}${p}` }));
}
