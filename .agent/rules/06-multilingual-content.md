# .agent/rules/06-multilingual-content.md

## Multilingual Content

- **Supported Locales:** `en` (English, default), `am` (Amharic), `om` (Afaan Oromoo).
- **Locale Identifiers:** Use the exact codes `en`, `am`, `om` consistently in routing, data files, and type definitions.
- **Route Structure:** All pages under `app/[locale]/` with locale-prefixed routes (`/en/about`, `/am/administration`, `/om/discover`).
- **Default Locale Redirect:** Root `/` redirects to `/en` (or configured default).
- **Translation Organization:** Locale-specific content files in `data/` organized by page (`data/home/en.ts`, `data/about/am.ts`, etc.) plus shared translations (`data/translations/en.ts` for navigation, footer, common UI strings).
- **Translation Completeness:** All user-facing text must have translations for all three languages before considering a page complete. This includes navigation, headings, paragraphs, buttons, links, labels, metadata, alt text, footer content, and accessibility labels.
- **Language Switching Behavior:**
  - Preserve current page when translation exists (e.g., `/en/about` → `/am/about`).
  - Navigate to selected locale's homepage when equivalent page is unavailable.
  - Active language visually distinguished in selector.
  - Works on desktop and mobile.
- **Document Language:** Set `lang` attribute on `<html>` element to current locale (`en`, `am`, `om`).
- **Missing Translation Handling:** During development, missing translations should be clearly identifiable. Do not fall back to English silently in production. Optional sections without translations should be omitted.
- **Ethiopic Font Support:** Amharic content must use Noto Sans Ethiopic. Verify text rendering, line wrapping, and line height for Ethiopic characters.
- **Writing Direction:** All three languages use left-to-right layout. No RTL support needed.
- **Terminology Consistency:** Maintain consistent institutional terminology across translations. Do not translate official names, titles, or geographical names carelessly.
