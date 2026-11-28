# .agent/rules/08-performance-and-security.md

## Performance

- **Static Rendering:** Prioritize static generation. Use Next.js static exports or SSG where supported.
- **Image Optimization:** Use Next.js `<Image />` with `sizes`, responsive widths, and appropriate formats (WebP, AVIF). Define explicit width/height to prevent layout shift.
- **Font Optimization:** Use `next/font` with `display: swap`, preload critical fonts, subset fonts where possible. Load Noto Sans Ethiopic for Amharic.
- **Minimal Client JavaScript:** Default to Server Components. Use `'use client'` only for interactive elements (mobile menu, language dropdown, gallery lightbox).
- **Layout Shift Prevention:** Reserve space for images, fonts, and dynamic content. Use `aspect-ratio` or explicit dimensions.
- **Dependency Review:** Audit `package.json` regularly. Remove unused dependencies. Prefer native browser APIs and Next.js built-ins over third-party packages.
- **Core Web Vitals Targets (objectives, not claims):**
  - LCP ≤ 2.5s
  - INP ≤ 200ms
  - CLS ≤ 0.1
- **Bundle Analysis:** Check bundle size if performance regresses.

## Security

- **HTTPS:** Enforce in production.
- **Dependency Updates:** Keep dependencies current. Run `npm audit` periodically.
- **No Exposed Secrets:** Never commit API keys, tokens, or secrets. Use environment variables for build-time configuration only.
- **No Unsafe HTML:** Avoid `dangerouslySetInnerHTML`. If external content must be rendered, sanitize it.
- **External Links:** Use `rel="noopener noreferrer"` for external links. Validate URLs before use.
- **Security Headers:** Configure `next.config.ts` with appropriate headers (CSP, X-Frame-Options, Referrer-Policy, etc.) when deploying.
- **Minimal Third-Party Scripts:** Avoid unnecessary analytics, tracking, or widget scripts. If required, load asynchronously with minimal impact.
