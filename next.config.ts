import { withBotId } from "botid/next/config";
import type { NextConfig } from "next";
import { pageKeys, routes } from "./content/routes";

const nextConfig: NextConfig = {
  cacheComponents: true,
  images: {
    // The paintings are smooth gradients: AVIF keeps them clean, and they ask
    // for quality 90 (other images keep the default 75).
    formats: ["image/avif", "image/webp"],
    qualities: [75, 90],
  },
  partialPrefetching: true,
  experimental: {
    // The root layout sits under [lang], so a URL that matches nothing needs a 404 of its own.
    globalNotFound: true,
  },
  // English lives at the root: / serves /en. Every other page has one known
  // address per language (content/routes.ts), served from app/[lang]/p/[...slug].
  // Only those addresses are rewritten, so anything else matches no route and
  // gets a real 404. /en, /en/... and the internal /p/ paths redirect to the public address.
  async rewrites() {
    return {
      beforeFiles: [{ source: "/", destination: "/en" }],
      afterFiles: pageKeys.flatMap((key) => [
        { source: `/${routes[key].en}`, destination: `/en/p/${routes[key].en}` },
        { source: `/sv/${routes[key].sv}`, destination: `/sv/p/${routes[key].sv}` },
      ]),
      fallback: [],
    };
  },
  async redirects() {
    return [
      { source: "/en/p/:path*", destination: "/:path*", permanent: true },
      { source: "/sv/p/:path*", destination: "/sv/:path*", permanent: true },
      { source: "/en", destination: "/", permanent: true },
      // Library-backed extraction is now part of the compliance work.
      { source: "/work/library-extraction", destination: "/work/compliance-slm", permanent: true },
      { source: "/sv/arbeten/library-extraction", destination: "/sv/arbeten/compliance-slm", permanent: true },
      { source: "/en/:path((?!opengraph-image).+)", destination: "/:path", permanent: true },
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
      // The products' media (Morrow's films, Adamass Studio's wordmark) change rarely: cache them
      // for a week instead of asking the server again on every view.
      ...["/morrow/films/:file*", "/studio/:file*"].map((source) => ({
        source,
        headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }],
      })),
    ];
  },
  turbopack: {
    rules: {
      // Tailwind runs on global stylesheets only. CSS modules (the figure
      // keyframes) keep Turbopack's own module pipeline, so :global() and
      // scoped keyframe names work.
      "*.css": {
        condition: { not: { path: /\.module\.css$/ } },
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

// BotID serves its check through this site's own address (rewrites added by withBotId).
export default withBotId(nextConfig);
