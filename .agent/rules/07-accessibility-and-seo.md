# .agent/rules/07-accessibility-and-seo.md

## Accessibility

- **Target:** WCAG 2.2 Level AA.
- **Semantic HTML:** Use appropriate elements (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`, `<h1>`–`<h6>`, `<ul>`, `<ol>`, `<button>`, `<a>`).
- **Heading Hierarchy:** Logical, sequential heading structure. One `<h1>` per page.
- **Keyboard Navigation:** All interactive elements reachable and operable via keyboard. Focus order matches visual order.
- **Focus Indicators:** Visible focus styles on all interactive elements. Do not remove default outlines without accessible replacements.
- **Color Contrast:** Minimum 4.5:1 for normal text, 3:1 for large text and UI components. Verify against design tokens.
- **Language Selector Accessibility:** Use `<select>` or accessible custom dropdown with proper ARIA labels, roles, and keyboard support.
- **Image Alt Text:** All meaningful images have descriptive `alt` text. Decorative images use `alt=""`.
- **Document Language:** `lang` attribute on `<html>` matches current locale.
- **Reduced Motion:** Respect `prefers-reduced-motion` for transitions and animations.
- **Mobile Navigation:** Accessible hamburger menu with proper ARIA attributes, focus trapping, and escape key handling.

## SEO

- **Page Metadata:** Unique title and meta description per page per locale via `generateMetadata`.
- **Canonical URLs:** Absolute canonical URL for each page in each locale.
- **Hreflang:** Language alternates for all available locales on each page.
- **Open Graph:** `og:title`, `og:description`, `og:image`, `og:url`, `og:locale`, `og:alternate` for each locale.
- **Sitemap:** Generate `sitemap.xml` with all locale routes.
- **Robots:** Generate `robots.txt` allowing indexing.
- **Structured Data:** Implement JSON-LD where appropriate (Organization, WebSite, BreadcrumbList) using verified information only.
- **Semantic Structure:** Proper heading hierarchy, descriptive link text, meaningful image alt text.
- **Production Domain:** Configure production domain when confirmed. Enforce HTTPS.
