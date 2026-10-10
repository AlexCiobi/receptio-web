import type { MetadataRoute } from "next";
import { INDUSTRY_SLUGS } from "@/content/industries";
import { SITE_URL } from "@/lib/site";

const PAGES = [
  "",
  "/clinici",
  "/saloane",
  "/restaurante",
  "/service-auto",
  "/industrii",
  "/preturi",
  "/proces",
  "/despre",
  "/demo",
  "/contact",
  "/termeni",
  "/confidentialitate",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [...PAGES, ...INDUSTRY_SLUGS.map((slug) => `/industrii/${slug}`)].map((path) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
