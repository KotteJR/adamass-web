import { withBotId } from "botid/next/config";
import type { NextConfig } from "next";
import { pageKeys, routes } from "./legacyv2/content/routes";

/* adamass.se is the new site (src/app/(site)). The previous site is kept as it
   was at /legacyv2 (src/app/legacyv2, code in legacyv2/), out of search. */
const LEGACY = "/legacyv2";

/* The previous site's public addresses, and where each one goes now. Temporary
   redirects: pages of their own (services, work) can come back at these
   addresses later without browsers holding on to an old redirect. */
const SECTION: Record<string, string> = {
  services: "/#services",
  aws: "/#aws",
  work: "/#work",
  faq: "/#questions",
};
const movedAddresses = pageKeys.flatMap((key) => {
  const en = routes[key].en;
  const [section, slug] = en.split("/");
  // Each case opens in its window on the new page (#work/<id>, the same ids as before).
  const to = section === "work" && slug ? `/#work/${slug}` : SECTION[section];
  // Pages the new site has no version of (privacy, terms, the booking confirmation) open in the kept copy.
  return [{ source: `/${en}`, destination: to ?? `${LEGACY}/${en}`, permanent: false }];
});

const nextConfig: NextConfig = {
  cacheComponents: true,
  /* Lets a phone on the same Wi-Fi load the dev build */
  allowedDevOrigins: ["192.168.1.154"],
  partialPrefetching: true,
  images: {
    // The paintings are smooth gradients: AVIF keeps them clean, and they ask
    // for quality 90 (other images keep the default 75).
    formats: ["image/avif", "image/webp"],
    qualities: [75, 90],
  },
  experimental: {
    // Two root layouts (the new site and the kept copy), so a URL that matches nothing needs a 404 of its own.
    globalNotFound: true,
  },
  // The kept copy answers at its old addresses under /legacyv2: /legacyv2 serves
  // /legacyv2/en, and every other page has one known address per language
  // (legacyv2/content/routes.ts), served from src/app/legacyv2/[lang]/p/[...slug].
  async rewrites() {
    return {
      beforeFiles: [{ source: LEGACY, destination: `${LEGACY}/en` }],
      afterFiles: pageKeys.flatMap((key) => [
        { source: `${LEGACY}/${routes[key].en}`, destination: `${LEGACY}/en/p/${routes[key].en}` },
        { source: `${LEGACY}/sv/${routes[key].sv}`, destination: `${LEGACY}/sv/p/${routes[key].sv}` },
      ]),
      fallback: [],
    };
  },
  async redirects() {
    return [
      // The kept copy's internal paths go to its public addresses, as they did at the root.
      { source: `${LEGACY}/en/p/:path*`, destination: `${LEGACY}/:path*`, permanent: true },
      { source: `${LEGACY}/sv/p/:path*`, destination: `${LEGACY}/sv/:path*`, permanent: true },
      { source: `${LEGACY}/en`, destination: LEGACY, permanent: true },
      { source: `${LEGACY}/en/:path((?!opengraph-image).+)`, destination: `${LEGACY}/:path`, permanent: true },
      { source: `${LEGACY}/work/library-extraction`, destination: `${LEGACY}/work/compliance-slm`, permanent: true },
      { source: `${LEGACY}/sv/arbeten/library-extraction`, destination: `${LEGACY}/sv/arbeten/compliance-slm`, permanent: true },

      // The previous site's addresses at the root.
      ...movedAddresses,
      { source: "/work/library-extraction", destination: "/#work/compliance-slm", permanent: false },
      { source: "/en", destination: "/", permanent: false },
      { source: "/en/:path*", destination: "/:path*", permanent: false },
      // The new site is in English only for now: Swedish addresses open the Swedish pages of the kept copy.
      { source: "/sv", destination: `${LEGACY}/sv`, permanent: false },
      { source: "/sv/:path*", destination: `${LEGACY}/sv/:path*`, permanent: false },
    ];
  },
  // The same security headers the live site sends today.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
        ],
      },
      // The kept copy stays out of search: the new site is the one to index.
      ...[LEGACY, `${LEGACY}/:path*`].map((source) => ({
        source,
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      })),
      // Media that changes rarely (the products' films and wordmark, the paintings, the
      // case art): cache it for a week instead of asking the server again on every view.
      ...["/morrow/films/:file*", "/studio/:file*", "/img/:file*", "/art/:file*", "/cases/:file*"].map((source) => ({
        source,
        headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }],
      })),
    ];
  },
  turbopack: {
    rules: {
      // Tailwind runs on global stylesheets only. CSS modules (the previous
      // site's figure keyframes) keep Turbopack's own module pipeline, so
      // :global() and scoped keyframe names work.
      "*.css": {
        condition: { not: { path: /\.module\.css$/ } },
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

// BotID serves its check through this site's own address (rewrites added by withBotId).
// It guards the kept copy's booking and brief forms (src/instrumentation-client.ts).
export default withBotId(nextConfig);
