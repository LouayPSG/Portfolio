/**
 * Canonical origin for absolute URLs (sitemap, metadata).
 * Set NEXT_PUBLIC_SITE_URL on deploy; there is no invented production host.
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000"
).replace(/\/+$/, "");
