# .agent/rules/09-testing-and-verification.md

## Testing and Verification

- **TypeScript Checks:** Run `npx tsc --noEmit` (or project's typecheck script) after each phase. Must pass with zero errors.
- **Lint Checks:** Run `npm run lint` after each phase. Must pass with zero errors.
- **Production Build:** Run `npm run build` to verify successful static generation. Must complete without errors.
- **Route Verification:** Manually verify all five primary routes in all three locales (15 routes total) load without errors.
- **Responsive Testing:** Verify layouts at mobile (<480px), tablet (768–1023px), desktop (1024–1279px), and wide desktop (≥1280px). Check navigation, images, typography, spacing.
- **Multilingual Testing:** Verify language switching preserves routes, active language indicated, no mixed-language content, metadata translated, fonts render correctly for all languages.
- **Accessibility Checks:**
  - Keyboard navigation through all interactive elements.
  - Focus indicators visible.
  - Heading hierarchy logical.
  - Color contrast sufficient (use browser dev tools or axe).
  - Image alt text present and meaningful.
  - Language selector accessible.
  - Reduced motion respected.
- **SEO Verification:** Check page titles, meta descriptions, canonical URLs, hreflang, Open Graph, sitemap.xml, robots.txt in production build output.
- **Content Integrity Review:** Verify no fabricated institutional information, statistics, leadership profiles, or project details. Placeholder content clearly marked or omitted.
- **Honest Reporting:** Report actual command output and results. Do not claim checks passed unless they were executed and succeeded.
