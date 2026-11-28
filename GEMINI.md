# gemini.md

# Gemini Project Instructions — Bishoftu City Administration Website

## 1. Project Overview

You are assisting with the development of a professional, multilingual website for Bishoftu City Administration, Ethiopia.

The website is an institutional and city portfolio intended to present the city's identity, administration, development activities, culture, tourism, and investment potential.

This is a static-first website, not a government service delivery platform.

### Core Project Decisions

- Framework: Next.js (App Router).
- Language: TypeScript.
- Styling: Tailwind CSS 4.
- Content management: Static TypeScript data files.
- Content directory: `data/`.
- Languages:
  - `om` — Afaan Oromoo.
  - `am` — Amharic.
  - `en` — English.
- Five primary content pages.
- No backend, database, CMS, authentication, or admin dashboard.
- Responsive design for desktop, tablet, and mobile.
- SEO and accessibility are required.

Do not introduce additional architectural complexity without a demonstrated requirement.

---

## 2. Documentation Hierarchy

Before implementing or modifying anything, read the project documentation.

Use the following priority:

1. `docs/brs.md` — Business requirements and business scope.
2. `docs/srs.md` — Functional and non-functional requirements.
3. `docs/agent.md` — General AI development instructions.
4. `docs/design.md` — Visual design and interface specifications, when available.
5. `gemini.md` — Gemini-specific execution guidance.

If documents appear inconsistent:

- Do not silently choose an interpretation.
- Identify the conflict.
- Explain its implementation impact.
- Follow the higher-priority business and system requirements.
- Ask for clarification when a decision changes the agreed scope.

Do not invent requirements that are not documented or explicitly approved.

---

## 3. Product Scope

The website must contain exactly five primary content pages.

| Page | Route | Purpose |
|---|---|---|
| Home | `/[locale]` | Introduce the city and highlight important information. |
| About Bishoftu | `/[locale]/about` | Present the city's identity, history, geography, and culture. |
| City Administration | `/[locale]/administration` | Present leadership, organizational structure, and institutional responsibilities. |
| Development | `/[locale]/development` | Present development priorities, projects, and achievements. |
| Discover Bishoftu | `/[locale]/discover` | Promote tourism, culture, heritage, and investment opportunities. |

The locale parameter supports `om`, `am`, and `en`.

### Explicitly Excluded Features

Do not implement:

- CMS or content editing dashboard.
- Backend APIs.
- Database or ORM.
- User registration or authentication.
- Online government service applications.
- Payment processing.
- Complaint submission systems.
- Appointment booking.
- Citizen portals.
- Administrative management dashboards.
- Unapproved additional primary pages.

A system-level 404 page and other technical routes are allowed.

If a future request introduces one of these excluded features, clarify whether the project scope is being changed before implementation.

---

## 4. Multilingual Requirements

All three languages must be supported from the beginning.

### Locale Configuration

Use the following locale identifiers:

```ts
export const locales = ["om", "am", "en"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";
```

### Language Rules

- English is the default language.
- Afaan Oromoo and Amharic must have complete translations of published content.
- Never mix languages unintentionally within a page.
- Keep translations in separate data files.
- Do not translate institutional names, official terminology, or geographical names carelessly.
- Preserve the meaning and institutional tone of translated content.
- Do not use automated placeholder translations as final content.
- If a translation is unavailable, follow the documented fallback behavior.

### Language Switcher

The language switcher should:

1. Display the three available languages.
2. Preserve the current page when the equivalent translation exists.
3. Redirect to the selected language's homepage when the equivalent page does not exist.
4. Update the document language attribute correctly.

All languages use left-to-right layout.

---

## 5. Content Architecture

All website content must be stored in the `data/` directory.

Keep content separate from UI components.

### Rules

- Components should receive content through typed props.
- Do not hardcode substantial page content inside React components.
- Avoid duplicating the same content across components.
- Use reusable types for recurring content structures.
- Keep locale-specific content clearly separated.
- Use stable identifiers for repeated content where appropriate.
- Avoid unnecessarily complicated data abstraction.

A reasonable starting structure:

```text
data/
├── site/
│   ├── navigation.ts
│   ├── footer.ts
│   └── metadata.ts
├── home/
│   ├── en.ts
│   ├── am.ts
│   └── om.ts
├── about/
│   ├── en.ts
│   ├── am.ts
│   └── om.ts
├── administration/
│   ├── en.ts
│   ├── am.ts
│   └── om.ts
├── development/
│   ├── en.ts
│   ├── am.ts
│   └── om.ts
└── discover/
    ├── en.ts
    ├── am.ts
    └── om.ts
```

This structure is a starting point, not a requirement to create empty files unnecessarily.

### Content Integrity

Never fabricate:

- City population statistics.
- Administrative leadership names or titles.
- Organizational structures.
- Official vision and mission statements.
- Development project details.
- Project budgets or completion percentages.
- Historical dates and claims.
- Tourism facts.
- Official contact information.
- Government achievements.
- Official slogans or institutional identity statements.

Use verified information supplied by the project owner or approved official sources.

When information is missing:

- Mark it clearly as requiring verification during development.
- Use a clearly identified placeholder only when necessary.
- Do not publish fabricated placeholder information as factual content.
- Prefer omitting an optional section over displaying misleading information.

---

## 6. Design and User Experience

The website must communicate institutional credibility, clarity, and the identity of Bishoftu.

### Visual Direction

Prioritize:

- Modern institutional design.
- Clean layouts and clear visual hierarchy.
- Strong typography.
- Authentic city photography.
- Consistent spacing.
- Restrained use of colors.
- Accessible contrast.
- Responsive layouts.
- Simple, intuitive navigation.

Avoid:

- Excessive cards.
- Unnecessary gradients.
- Excessive animations.
- Overloaded dashboards.
- Decorative elements that reduce readability.
- Generic government website templates.
- Unnecessary UI libraries.
- Inconsistent spacing and typography.

### Branding

Do not invent an official logo, emblem, slogan, or brand identity.

Use approved branding assets when provided.

If official brand assets are unavailable, implement a provisional visual system that can be updated without rewriting the application.

### Responsive Behavior

Verify the design at:

- Small mobile screens.
- Large mobile screens.
- Tablets.
- Desktop screens.
- Wide desktop screens.

Navigation, images, typography, sections, and content must adapt appropriately.

---

## 7. Technical Implementation Rules

### Next.js

- Use the App Router.
- Use TypeScript.
- Prefer Server Components.
- Use Client Components only when interaction requires them.
- Use Next.js metadata conventions.
- Use Next.js image optimization where appropriate.
- Keep routing and locale handling consistent.
- Avoid unnecessary client-side state.

### Styling

- Use Tailwind CSS 4.
- Maintain consistent design tokens.
- Avoid arbitrary styling duplication.
- Use reusable components when they provide genuine value.
- Do not introduce another styling framework.

### Components

Organize components by responsibility.

Recommended categories:

- `layout/` — Header, footer, navigation, and page shell.
- `sections/` — Reusable page sections.
- `shared/` — Shared content and presentation components.
- `ui/` — Small reusable interface primitives.

Do not create components for every minor element. Prefer readable and maintainable code over excessive abstraction.

### Dependencies

Before installing a package:

1. Determine whether the requirement can be handled using existing tools.
2. Evaluate whether the package is actively maintained.
3. Consider its bundle size and long-term maintenance cost.
4. Install it only when there is a clear benefit.

Do not add unnecessary dependencies.

---

## 8. Images and Assets

Authentic images are important to the identity of this website.

Organize public assets clearly.

Suggested structure:

```text
public/
└── images/
    ├── city/
    ├── leadership/
    ├── development/
    ├── tourism/
    ├── culture/
    └── gallery/
```

### Image Rules

- Use authentic Bishoftu photographs where available.
- Use official leadership photographs only when approved.
- Optimize images for performance.
- Use descriptive alternative text.
- Maintain appropriate image aspect ratios.
- Avoid stretched or distorted images.
- Avoid unrelated stock photography.
- Never claim an unrelated photograph represents Bishoftu.
- Do not use fabricated project photographs.

If an image is unavailable, use an intentional visual placeholder during development rather than an unrelated photograph.

---

## 9. SEO and Accessibility

### SEO

Implement:

- Page-specific metadata.
- Appropriate page titles and descriptions.
- Canonical URLs.
- Language-aware metadata.
- `hreflang` alternates for available locales.
- Open Graph metadata.
- Sitemap.
- `robots.txt`.
- Semantic heading hierarchy.
- Descriptive image alternative text.

Do not use misleading keywords or fabricated institutional claims.

### Accessibility

Target WCAG 2.2 AA.

Ensure:

- Semantic HTML.
- Keyboard-accessible navigation.
- Visible focus indicators.
- Sufficient color contrast.
- Accessible language selection.
- Appropriate form and control labels where applicable.
- Meaningful alternative text.
- Correct document language.
- Reduced-motion support where animations exist.

---

## 10. Performance and Security

### Performance

Prioritize:

- Static rendering where appropriate.
- Optimized images.
- Minimal JavaScript.
- Avoiding unnecessary client components.
- Efficient font loading.
- Avoiding layout shifts.
- Lightweight dependencies.

Core Web Vitals targets:

| Metric | Target |
|---|---|
| LCP | ≤ 2.5 seconds |
| INP | ≤ 200 milliseconds |
| CLS | ≤ 0.1 |

These are performance objectives, not claims that have already been measured.

### Security

Although the website does not require a backend:

- Keep dependencies updated.
- Do not expose secrets in client-side code.
- Avoid unsafe HTML rendering.
- Validate externally supplied URLs before using them.
- Use secure external links where appropriate.
- Keep deployment configuration secure.
- Do not introduce unnecessary third-party scripts.

---

## 11. Development Workflow

Work incrementally. Do not attempt to build the entire website in one uncontrolled implementation.

### Before Each Phase

1. Read the relevant project documentation.
2. Inspect the existing project structure.
3. Understand existing implementation decisions.
4. Identify the exact scope of the requested work.
5. Identify affected files.
6. Report significant conflicts or missing information.

### During Implementation

- Implement only the approved scope.
- Preserve existing architecture.
- Reuse existing components where appropriate.
- Follow existing naming conventions.
- Keep code readable and maintainable.
- Avoid unrelated refactoring.
- Avoid introducing unnecessary files.
- Do not replace existing functionality without a reason.
- Do not silently change business or product requirements.

### After Each Phase

1. Run the relevant lint checks.
2. Run TypeScript checks.
3. Run the production build when appropriate.
4. Fix errors introduced by the implementation.
5. Verify affected routes.
6. Check multilingual behavior.
7. Check responsive layouts.
8. Report completed work and remaining issues.

Never claim that a test, build, or verification passed unless it was actually executed.

---

## 12. Recommended Implementation Phases

Follow this sequence unless the project owner explicitly changes it.

### Phase 0 — Project Inspection and Planning

- Inspect the existing repository.
- Read all project documentation.
- Verify the installed framework and dependencies.
- Identify missing requirements and assets.
- Prepare a concise implementation plan.

Do not start major implementation before understanding the existing project.

### Phase 1 — Project Foundation

- Configure Next.js and TypeScript.
- Configure Tailwind CSS 4.
- Establish locale routing.
- Establish the data structure.
- Configure fonts and global styles.
- Establish metadata foundations.

### Phase 2 — Global Layout

- Build the site header.
- Build navigation.
- Implement the language switcher.
- Build the footer.
- Implement the responsive navigation.
- Establish shared layout components.

### Phase 3 — Homepage

Implement the homepage according to the SRS and design documentation.

### Phase 4 — Institutional Pages

Implement:

- About Bishoftu.
- City Administration.
- Development.
- Discover Bishoftu.

Keep each page aligned with its documented purpose and sections.

### Phase 5 — Multilingual Content

- Complete English content.
- Add Amharic translations.
- Add Afaan Oromoo translations.
- Verify language switching and locale-specific metadata.
- Verify content consistency across languages.

Do not treat incomplete translations as completed multilingual support.

### Phase 6 — SEO, Accessibility, and Performance

- Complete SEO metadata.
- Configure sitemap and robots.
- Verify language alternates.
- Audit accessibility.
- Optimize images and fonts.
- Review performance.

### Phase 7 — Final Verification and Deployment

- Verify all five pages in all three languages.
- Verify navigation and responsive behavior.
- Run lint, type checks, and production build.
- Review missing or unverified content.
- Prepare deployment configuration.
- Document known limitations.

---

## 13. Communication and Reporting

Be precise and transparent.

When reporting implementation progress, include:

1. **Completed:** What was implemented.
2. **Files changed:** Important created or modified files.
3. **Verification:** Commands actually executed and their results.
4. **Outstanding:** Missing content, assets, issues, and limitations.
5. **Next step:** The next logical development task.

Do not provide vague completion statements.

Do not hide errors or silently work around unresolved requirements.

If a task is ambiguous and the interpretation could materially affect architecture, scope, content accuracy, or user experience, ask one focused clarification question before proceeding.

For minor implementation details, make a reasonable maintainable decision and document it.

---

## 14. Definition of Done

A task is complete only when:

- Its requirements have been implemented.
- The implementation follows the approved documentation.
- No unrelated functionality has been introduced.
- TypeScript checks pass where applicable.
- Lint checks pass where applicable.
- Relevant routes work.
- Responsive behavior has been checked.
- Multilingual behavior has been checked where relevant.
- No fabricated institutional content has been introduced.
- Important limitations are reported honestly.

The overall project is complete when the five primary pages are available in Afaan Oromoo, Amharic, and English, the website meets its documented quality requirements, and it is ready for the agreed deployment environment.

---

## 15. Final Instruction

Treat this as a professional institutional website project.

Prioritize accuracy, simplicity, maintainability, accessibility, performance, and visual consistency.

The objective is not to build the largest possible system. The objective is to deliver a polished, credible, multilingual city and institutional portfolio that accurately represents Bishoftu and its administration.

**Follow the approved requirements. Do not expand the scope independently. Do not fabricate official information.**