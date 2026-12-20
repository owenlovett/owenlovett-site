// Generates /robots.txt at build time: search engines may crawl every page,
// and are pointed to the sitemap on owenlovett.com.

import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/url";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
