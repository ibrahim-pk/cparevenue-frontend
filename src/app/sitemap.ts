import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.SITE_URL || "http://localhost:3000";
  return ["", "/register", "/register-advertiser", "/contact", "/login", "/terms", "/privacy"].map((p) => ({ url: base + p }));
}
