import type { MetadataRoute } from "next";
import staff from "@content/staff.json";

const BASE = process.env.SITE_URL ?? "https://example.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/about", "/business", "/recruit", "/recruit/jobs", "/voice", "/company", "/news", "/contact", ...staff.map((s) => `/voice/${s.slug}`)];
  return paths.map((p) => ({ url: `${BASE}${p}` }));
}
