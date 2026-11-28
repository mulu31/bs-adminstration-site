# .agent/rules/03-nextjs.md

## Next.js Best Practices

- **App Router:** Use App Router file-system routing under `app/[locale]/`.
- **Server Components:** Default to Server Components (`rsc`) for optimal performance and minimal client JavaScript bundle size.
- **Client Components:** Use `'use client'` strictly when interactivity is required (e.g., mobile navigation toggle, language switcher dropdown, interactive galleries).
- **Metadata:** Implement Next.js `generateMetadata` for dynamic, locale-aware page titles, descriptions, canonical URLs, and Open Graph metadata.
- **Image Optimization:** Use Next.js `<Image />` component with responsive sizes, correct aspect ratios, and descriptive alt text.
- **Static Rendering:** Ensure all pages build successfully as static outputs.
