// Generates /robots.txt at build time.
// - On the real domain: search engines may crawl every page; points them to
//   the sitemap.
// - On *.vercel.app deploys (Phases 6–7): blocks all crawlers, so the preview
//   with placeholder content stays out of search. See src/lib/url.ts.

import type { MetadataRoute } from "next";
import { allowIndexing, siteUrl } from "@/lib/url";

export default function robots(): MetadataRoute.Robots {
  if (!allowIndexing) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
