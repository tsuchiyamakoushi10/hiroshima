import type { MetadataRoute } from "next";

const BASE = process.env.SITE_URL ?? "https://example.com";

/* 公開前は Vercel 側で Preview を非公開にする。本番公開時にこのまま使える */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${BASE}/sitemap.xml` };
}
