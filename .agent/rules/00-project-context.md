# .agent/rules/00-project-context.md

## Project Context

- **Project Name:** Bishoftu City Administration Official Website
- **Project Purpose:** Professional, multilingual institutional and city portfolio website for Bishoftu City Administration, Ethiopia. Combines city promotion (tourism, culture, investment, history) with institutional representation (leadership, administration structure, vision, mission, development priorities).
- **Confirmed Scope:** Exactly five primary content pages (`/[locale]`, `/[locale]/about`, `/[locale]/administration`, `/[locale]/development`, `/[locale]/discover`).
- **Locales Supported:** `en` (English, default), `am` (Amharic), `om` (Afaan Oromoo). All use left-to-right layouts.
- **Technical Stack:** Next.js (App Router), TypeScript, Tailwind CSS 4.
- **Content Management:** Static TypeScript data files stored in `data/`. Completely separate from UI components.
- **Explicitly Excluded Features:** No database, no backend API, no CMS, no admin dashboard, no user accounts/authentication, no online government service transactions, no payment systems, no complaint management, no citizen portals.
- **Documentation References:** `docs/brs.md`, `docs/requirement.md`, `docs/design.md`, `docs/documentation-audit.md`.
