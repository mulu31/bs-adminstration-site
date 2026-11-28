# Bishoftu City Administration Website

Multilingual institutional and city portfolio for **Bishoftu City Administration, Ethiopia** — built with Next.js 16, TypeScript and Tailwind CSS 4.

- **Languages:** English (`en`, default), Amharic (`am`), Afaan Oromoo (`om`)
- **Architecture:** static-first, data-driven, no backend, database, CMS or authentication
- **Content:** plain TypeScript files in `data/`

![Bishoftu City Administration homepage](docs/screenshots/home.png)

## Screenshots

These are current development screenshots (placeholder imagery and text); replace them as the content is finalized.

| Home | About Bishoftu |
|---|---|
| ![Home](docs/screenshots/home.png) | ![About Bishoftu](docs/screenshots/about.png) |

| City Administration | Development |
|---|---|
| ![City Administration](docs/screenshots/administration.png) | ![Development](docs/screenshots/development.png) |

| Discover Bishoftu | Home (dark theme) |
|---|---|
| ![Discover Bishoftu](docs/screenshots/discover.png) | ![Home dark](docs/screenshots/home-dark.png) |

| Home on mobile |
|---|
| ![Home mobile](docs/screenshots/home-mobile.png) |

## Pages

| Page | Route |
|---|---|
| Home | `/[locale]` |
| About Bishoftu | `/[locale]/about` |
| City Administration | `/[locale]/administration` |
| Development | `/[locale]/development` |
| Discover Bishoftu | `/[locale]/discover` |

`/` redirects to `/en`. Unsupported locale prefixes (for example `/fr/about`) are mapped to the default locale (`/en/about`).

## Getting started

Requirements: Node.js 20+ and npm.

```bash
npm install
npm run dev        # http://localhost:3000
```

## Verification

```bash
npm run typecheck  # tsc --noEmit
npm run lint       # eslint
npm run build      # production build
npm run start      # serve the production build
```

## Project structure

```text
app/
  [locale]/          # root layout (html/body, fonts, metadata), five pages, not-found
  global-not-found.tsx
  robots.ts
  sitemap.ts
components/
  layout/            # header, footer, logo, brand mark
  sections/          # home sections, shared sections, explorer, gallery
  shared/            # navigation, language selector, theme, breadcrumbs, back-to-top
data/
  home|about|administration|development|discover/   # page content per locale
  translations/      # shared UI strings per locale
  site/              # hero media, credits
lib/                 # locale config, data loaders, metadata helper
public/
  images/            # brand assets + content images
  assets/videos/
types/               # shared content types
proxy.ts             # locale routing
```

## Editing content

1. **Page content** lives in `data/<page>/<locale>.ts` (`en`, `am`, `om`). Keep the same structure in every locale.
2. **Shared interface labels** live in `data/translations/<locale>.ts`. Add new labels to all three files and to the `Translations` interface in `lib/translations.ts`.
3. **Images** can be local files under `public/images/` or remote URLs. Remote hosts must be allowed in `next.config.ts` (`images.remotePatterns`).
4. **Metadata** for each page is generated from `data/translations` via `lib/metadata.ts`.

After editing, run `npm run typecheck` to confirm all three locales still satisfy their content types.

## Deployment

The app builds to static/SSG pages and can run on any Node.js host (`npm run build && npm run start`). The `proxy.ts` locale redirect needs a Node server; for pure static hosting, configure equivalent redirects at the host level.

Before launch:

- Replace placeholder text, statistics, leadership, partners and testimonials with approved content.
- Replace Unsplash/Pexels media with authorized Bishoftu photography and video.
- Have all three languages reviewed by native speakers.
- Update the production domain in `app/[locale]/layout.tsx`, `app/robots.ts` and `app/sitemap.ts`.
- Verify contact details in `data/translations/*`.

## Notes

- No backend, database, CMS, authentication or admin dashboard is part of this project.
- The site targets WCAG 2.2 AA and includes per-locale `lang`, hreflang alternates, a sitemap, robots.txt and Open Graph metadata.
- See `docs/brs.md`, `docs/requirement.md` and `docs/design.md` for the full requirements.
