/**
 * The public address of the site, without a trailing slash.
 *
 * Set NEXT_PUBLIC_SITE_URL once the site has its own domain. Until then, on
 * Vercel the production domain comes from VERCEL_PROJECT_PRODUCTION_URL, which
 * Vercel sets on every build and function, so the sitemap, canonical links
 * and social cards never point at localhost.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");

export function absoluteUrl(path: string) {
  return `${SITE_URL}${path === "/" ? "" : path}`;
}
