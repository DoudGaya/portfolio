# Abdulrahman Dauda Gaya — Portfolio

A personal portfolio centred on the person, the products, and their practical impact. Built with Next.js 15, React 19, TypeScript, Tailwind CSS, and the existing Sanity blog.

## Run locally

```sh
npm ci
npm run dev
```

Copy `.env.example` to `.env.local` to override the production site URL or Sanity configuration. The public portfolio and project pages do not require CMS access. Writing has a graceful unavailable state if Sanity cannot be reached.

## Content

- `lib/site.ts`: identity, canonical site URL, contact details, social profiles, and shared metadata.
- `lib/projects.ts`: all six projects, categories, case-study copy, links, and project images. Mark a project `featured` to include it on the overview.
- `app/page.tsx`: minimal text-only introduction, selected project links, and contact link.
- `app/about/page.tsx`: personal story and areas of work.
- `app/portfolio.css`: responsive portfolio design, using the light/dark tokens in `app/globals.css`.
- `/studio`: the existing Sanity authoring experience. Published posts populate `/blog` automatically.

Nillar is presented as a software and technology company, including NillarPay and related business solutions. Its former magazine artwork is deliberately replaced by a company visual. Project impacts describe the purpose and value of the work without unverified revenue, user counts, or testimonials.

## Navigation

`/`, `/projects`, `/projects/[slug]`, `/about`, `/blog`, `/blog/[slug]`, and `/contact` form the main site. The former `/services` URL permanently redirects to `/about`.

The first visit follows the operating system theme. The theme toggle persists the reader's light/dark choice. Mobile navigation supports Escape, outside-click dismissal, and active-page indicators. Project filters retain all six projects in the initial server-rendered HTML.

## Search and sharing

- Unique page titles, descriptions, canonical URLs, Open Graph, and Twitter cards.
- Server-rendered introductions, project descriptions, and article content.
- Person, WebSite, ProfilePage, CollectionPage, CreativeWork, BlogPosting, and breadcrumb JSON-LD where relevant.
- `/sitemap.xml` includes the main pages, each project, and published Sanity articles, using actual article update dates.
- `/robots.txt` keeps administrative routes out of crawling and allows public assets.
- `/og` generates a real 1200 × 630 PNG; `/api/og` preserves previous share-image URLs.
- Admin and Studio routes carry `noindex` metadata.
- `NEXT_PUBLIC_SITE_URL` controls canonical and sitemap URLs. Set it to the final production domain.
- `NEXT_PUBLIC_GOOGLE_VERIFICATION` is optional. No placeholder verification token is emitted.

The existing Sanity webhook refreshes the writing cache, homepage, article routes, and sitemap after a post changes. Configure `SANITY_WEBHOOK_SECRET` in the deployment environment as described in `WEBHOOK_SETUP.md`.

## Verify

```sh
npm run build
npx tsc --noEmit
npm run start
```

After changing the domain, check the canonical URL, `/sitemap.xml`, `/robots.txt`, and `/og` on the deployed site. Search rankings and indexing depend on the production deployment and search engines.
