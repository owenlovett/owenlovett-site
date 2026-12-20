// The site's one public address, used for every absolute URL: canonical
// links, Open Graph URLs and image, sitemap and robots.txt.
//
// Why fixed: the same build is also reachable at *.vercel.app addresses.
// Pointing every canonical link at owenlovett.com tells search engines that
// the real domain is the one to list, so the vercel.app copies don't compete
// with it in results.

import { site } from "@/data/site";

/** Absolute base URL, no trailing slash: "https://owenlovett.com". */
export const siteUrl = site.url;
