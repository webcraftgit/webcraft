import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { LANDING_PATHS, LANDING_UPDATED } from "@/lib/seo/landings";
import { ABOUT_PATH, ABOUT_UPDATED } from "@/lib/seo/about";
import { PORTFOLIO_PATH, PORTFOLIO_UPDATED } from "@/lib/seo/portfolio";

/**
 * sitemap.xml (CP4_17-seo).
 *
 * Home, the landing pages from lib/seo/landings.ts, /about and /privacy. Anchors are
 * not URLs, so `#services` or `#pricing` cannot rank on their own; the landing
 * pages are the real routes for those queries, and they are listed here from
 * the same LANDING_PATHS the footer links to, so the two cannot drift.
 *
 * /showcase is absent deliberately: it is a permanent redirect to /#showcase
 * (see next.config.mjs), and listing a redirect in a sitemap tells a crawler
 * to spend budget confirming something we already declared.
 *
 * lastModified is the date each page's copy really changed, kept next to that
 * copy. It used to be the build time, which marked every page as new on every
 * deploy; Google only uses lastmod while it proves accurate. changefreq and
 * priority are left out because Google ignores both.
 */
const HOME_UPDATED = "2026-12-04";
const PRIVACY_UPDATED = "2026-10-08";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    // No trailing slash: Next emits the canonical for "/" as the bare origin, and
    // a sitemap that disagrees with the canonical makes a crawler resolve which
    // of two forms is real. Same string, both places.
    { url: SITE_URL, lastModified: HOME_UPDATED },
    ...LANDING_PATHS.map((p) => ({ url: `${SITE_URL}${p}`, lastModified: LANDING_UPDATED[p] })),
    { url: `${SITE_URL}${PORTFOLIO_PATH}`, lastModified: PORTFOLIO_UPDATED },
    { url: `${SITE_URL}${ABOUT_PATH}`, lastModified: ABOUT_UPDATED },
    { url: `${SITE_URL}/privacy`, lastModified: PRIVACY_UPDATED },
  ];
}
