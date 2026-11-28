<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

---

# Bishoftu City Administration Website — Project Instructions

## Project Overview

This is a professional, multilingual institutional and city portfolio website for **Bishoftu City Administration, Ethiopia**.

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript (strict)
- **Styling:** Tailwind CSS 4
- **Content:** Static TypeScript files in `data/`
- **Languages:** `en` (English, default), `am` (Amharic), `om` (Afaan Oromoo)
- **Pages:** Home, About Bishoftu, City Administration, Development, Discover Bishoftu
- **Architecture:** Static-first, no backend, no database, no CMS, no authentication

## Required Reading

Before implementing any changes, read the authoritative project documentation:

1. `docs/brs.md` — Business Requirements Specification
2. `docs/requirement.md` — Software Requirements Specification
3. `docs/design.md` — UI/UX Design Specification
4. `docs/documentation-audit.md` — Documentation Audit Report

## Agent Rules

This project uses a structured rule set in `.agent/rules/`. All AI agents must read and follow these rules:

| Rule File | Scope |
|-----------|-------|
| `00-project-context.md` | Project purpose, scope, stack, excluded features |
| `01-architecture.md` | Next.js App Router, static-first, content separation, component organization, routing |
| `02-code-quality.md` | Readability, component focus, no duplication, no over-engineering |
| `03-nextjs.md` | App Router, Server Components, Client Components, metadata, images, static rendering |
| `04-typescript.md` | Strict mode, avoid `any`, shared types, typed locales, type-safe content access |
| `05-styling-and-ui.md` | Tailwind 4, design tokens, typography, responsive layouts, shared components, restrained effects |
| `06-multilingual-content.md` | Locale config, translation organization, language switching, Ethiopic fonts, missing translations |
| `07-accessibility-and-seo.md` | WCAG 2.2 AA, semantic HTML, keyboard nav, focus, contrast, metadata, hreflang, sitemap |
| `08-performance-and-security.md` | Static rendering, image/font optimization, minimal JS, HTTPS, no secrets, security headers |
| `09-testing-and-verification.md` | TypeScript, lint, build, route verification, responsive, multilingual, a11y, SEO, honest reporting |
| `10-content-integrity.md` | No fabricated info, verified assets only, placeholder handling, no invented stats or leadership |

## Key Constraints

- **Never** invent official information (leadership, statistics, vision/mission, project details, contact info).
- **Never** add backend, database, CMS, admin dashboard, authentication, or online services.
- **Never** introduce unnecessary dependencies or over-engineered abstractions.
- **Always** keep content in `data/`, separate from UI components.
- **Always** verify TypeScript, lint, and production build pass after changes.
- **Always** test all three locales and responsive layouts.

## Development Phases

Follow the phased approach defined in `GEMINI.md` §12:

1. **Phase 0** — Project inspection, documentation audit, agent rules (this file)
2. **Phase 1** — Project foundation (Next.js, TypeScript, Tailwind, locale routing, data structure, fonts, metadata)
3. **Phase 2** — Global layout (header, navigation, language switcher, footer, responsive nav)
4. **Phase 3** — Homepage
5. **Phase 4** — Institutional pages (About, Administration, Development, Discover)
6. **Phase 5** — Multilingual content completion
7. **Phase 6** — SEO, accessibility, performance
8. **Phase 7** — Final verification and deployment readiness

Complete each phase fully before proceeding. Report verification results honestly.
