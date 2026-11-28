# .agent/rules/01-architecture.md

## Architecture

- **Next.js App Router:** Utilize standard Next.js App Router conventions with route grouping or dynamic locale parameters (`app/[locale]/...`).
- **Static-First Implementation:** Prioritize static generation (`output: 'export'` or static rendering) for fast, reliable delivery and simple deployment.
- **Separation of UI and Content:** All textual and structured content must live in `data/`. Components should be pure presentation layers receiving typed data via props.
- **Component Organization:**
  - `components/layout/`: Header, footer, shell, navigation.
  - `components/sections/`: Page-specific section blocks.
  - `components/shared/`: Reusable primitives and cards.
- **Routing Conventions:** Locale-prefixed routing (`/en`, `/am`, `/om` and sub-routes). Root `/` redirects to the default locale (`en`). Language switching preserves the current page when translations exist, falling back to the locale homepage.
