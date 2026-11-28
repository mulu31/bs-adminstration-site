# .agent/rules/05-styling-and-ui.md

## Styling and UI

- **Tailwind CSS 4:** Use Tailwind CSS 4 via `@import "tailwindcss"` in `globals.css` and `@theme inline` for design tokens.
- **Design Tokens:** Centralize colors, spacing, typography, border radius, and shadows as CSS variables in `globals.css` under `@theme inline`. Do not hardcode raw color values in components.
- **Provisional Palette:** Use the design specification's provisional tokens (`--color-primary: #153b50`, `--color-primary-dark: #102d3d`, `--color-secondary: #287c78`, `--color-accent: #c69a52`, `--color-background: #ffffff`, `--color-surface: #f5f7f8`, `--color-text: #202b33`, `--color-muted: #687780`, `--color-border: #e3e8eb`). Update when official branding is approved.
- **Typography:** Configure font families via CSS variables. Use Inter for Latin text (English, Afaan Oromoo) and Noto Sans Ethiopic for Amharic. Ensure fallback chains are defined.
- **Responsive Layouts:** Use Tailwind's responsive prefixes (`sm:`, `md:`, `lg:`, `xl:`). Mobile-first approach. Avoid horizontal overflow.
- **Container:** Consistent max-width container (~1280px) with responsive horizontal padding (24px desktop, 16px mobile).
- **Section Spacing:** Large section spacing (80–112px desktop, 48–64px mobile).
- **Shared Components:** Build reusable components for repeated UI patterns (header, footer, navigation, language switcher, page hero, section heading, stat item, project card, destination card, leadership profile, gallery grid).
- **Restrained Visual Effects:** Minimal transitions, no excessive gradients, shadows, or animations. Respect `prefers-reduced-motion`.
- **Design Specification Compliance:** Follow `docs/design.md` for layout, component structure, and visual hierarchy.
