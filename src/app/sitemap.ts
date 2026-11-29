import type { MetadataRoute } from "next";
import staff from "@content/staff.json";

const BASE = process.env.SITE_URL ?? "https://example.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/about", "/business", "/recruit", "/staff", "/contact", "/entry", "/news", ...staff.map((s) => `/staff/${s.slug}`)];
  return paths.map((p) => ({ url: `${BASE}${p}` }));
}
