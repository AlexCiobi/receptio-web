import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // The client dashboard and the local comparison pages are not for search.
      disallow: ["/dashboard", "/compara-telefon"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
