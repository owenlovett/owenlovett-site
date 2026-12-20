// Works out the site's public URL at build time, and whether search engines
// may index it.
//
// Why: until Phase 8 the site only lives at a *.vercel.app address, and
// owenlovett.com points nowhere. Absolute URLs (canonical links, the Open
// Graph image, sitemap, robots) must use the address the site is actually
// served from, or link previews break.
//
// Vercel sets these environment variables automatically on every build
// (https://vercel.com/docs/environment-variables/system-environment-variables):
//   VERCEL_ENV                     "production" | "preview" | "development"
//   VERCEL_PROJECT_PRODUCTION_URL  the production domain: owenlovett.com once
//                                  it's attached, otherwise the *.vercel.app one
//   VERCEL_BRANCH_URL              the stable URL of a preview branch
// Locally none are set, so we fall back to site.url.

import { site } from "@/data/site";

function vercelUrl(): string | undefined {
  const env = process.env.VERCEL_ENV;
  const host =
    env === "production"
      ? process.env.VERCEL_PROJECT_PRODUCTION_URL
      : env === "preview"
        ? process.env.VERCEL_BRANCH_URL || process.env.VERCEL_URL
        : undefined;
  return host ? `https://${host}` : undefined;
}

/** Absolute base URL, no trailing slash, e.g. "https://owenlovett.com". */
export const siteUrl = vercelUrl() ?? site.url;

const bareHost = (url: string) => new URL(url).host.replace(/^www\./, "");

/**
 * True only when the site is served from its real domain (or built locally).
 * On *.vercel.app deploys this is false, so pages are marked noindex and
 * robots.txt blocks crawlers. That keeps placeholder content out of search.
 * Note: Vercel reads the env vars at build time, so after the custom domain
 * is attached (Phase 8) the site must be redeployed once to flip this to true.
 */
export const allowIndexing = bareHost(siteUrl) === bareHost(site.url);
