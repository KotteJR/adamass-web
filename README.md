# adamass-web

adamass.se. Next.js 16 (App Router, Cache Components), React 19, TypeScript
strict, Tailwind CSS 4. Deployed on Vercel from `main`.

```bash
npm run dev        # http://localhost:3000
npm run lint
npm run typecheck  # next typegen && tsc --noEmit
npm run build
```

## Two sites in one app

The site at `/` is the new one, built from the Paper design. The previous site
is kept as it was at `/legacyv2`, out of search (`noindex` in its metadata and
an `X-Robots-Tag` header).

```
src/                        the new site (imports as @/…)
  app/(site)/               its root layout (metadata, JSON-LD, analytics), the page, the share card
  app/robots.ts             robots.txt: open to every crawler, AI assistants named one by one
  app/sitemap.ts            sitemap.xml
  app/manifest.ts           the web app manifest
  app/llms.txt, llms-full.txt   the site as Markdown for AI assistants (llmstxt.org)
  app/global-not-found.tsx  the 404 for any address that matches nothing
  app/legacyv2/[lang]/      the previous site's routes (English and Swedish)
  app/api/                  the previous site's booking and brief endpoints
  content/site.ts           all of the page's copy
  content/company.ts        company facts for search and assistants
  lib/seo.ts                structured data and the llms.txt text, built from the content
legacyv2/                   the previous site's code, content, design inputs and docs (imports as @legacy/…)
public/                     files for both sites
```

`next.config.ts` serves the previous site's pages under `/legacyv2` and sends
its old public addresses to the new page: `/services` to `/#services`,
`/work/<case>` to that case's window (`/#work/<case>`), `/aws`, `/faq`. These
are temporary redirects, so pages of their own can return at those addresses.
Pages the new site has no version of yet (privacy, terms, the booking
confirmation and the Swedish pages) go to their copy under `/legacyv2`.

The previous site's README, with its own structure notes, is in
`legacyv2/README.md`.
