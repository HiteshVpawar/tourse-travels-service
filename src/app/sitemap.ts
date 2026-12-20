import type { MetadataRoute } from "next";
import { popularRoutes } from "@/data/routes";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://www.example.com";
  const pages = ["", "/our-cars", "/routes", "/about-us", "/contact-us", ...popularRoutes.map((r) => `/${r.slug}`)];
  return pages.map((path) => ({ url: `${base}${path}`, lastModified: new Date(), changeFrequency: "monthly", priority: path === "" ? 1 : 0.7 }));
}
