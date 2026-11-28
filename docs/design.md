# design.md

# UI/UX Design Specification — Bishoftu City Administration Website

## 1. Document Overview

### 1.1 Purpose

This document defines the visual design system, user experience principles, page layouts, reusable interface components, responsive behavior, and accessibility requirements for the Bishoftu City Administration website.

It serves as the primary visual and interface implementation reference for developers and AI coding agents.

### 1.2 Product Description

The website is a multilingual institutional and city portfolio for Bishoftu City Administration, Ethiopia.

Its purpose is to:

- Introduce Bishoftu and its identity.
- Present the city administration and its leadership.
- Communicate development priorities and projects.
- Promote tourism, culture, and investment opportunities.
- Provide accessible institutional information in three languages.

The website is informational and promotional. It is not a government service delivery platform.

### 1.3 Supported Languages

| Locale | Language |
|---|---|
| `om` | Afaan Oromoo |
| `am` | Amharic |
| `en` | English |

All three languages use left-to-right layouts.

---

## 2. Design Direction

### 2.1 Design Concept

The design should communicate:

- Institutional credibility.
- Public-sector professionalism.
- City identity and cultural character.
- Development and progress.
- Tourism and investment potential.
- Accessibility and transparency.

The visual experience should feel like a modern city administration website rather than a generic corporate landing page.

### 2.2 Visual Principles

**1. Clarity over decoration**

Use clear content hierarchy, readable typography, and purposeful spacing. Every visual element should serve a communication purpose.

**2. Photography-led storytelling**

Use authentic photographs of Bishoftu, its lakes, landscapes, urban environment, culture, and development activities.

**3. Institutional consistency**

Maintain consistent colors, typography, spacing, navigation, and component behavior across all pages.

**4. Restrained visual effects**

Use subtle transitions and limited animation. Avoid unnecessary gradients, glass effects, excessive shadows, and decorative movement.

**5. Content-first design**

Prioritize real information and meaningful imagery over decorative interface elements.

**6. Responsive by default**

Design for mobile screens as carefully as desktop screens.

---

## 3. Brand and Visual Identity

### 3.1 Branding Status

The official visual identity has not yet been supplied or verified.

Therefore, the initial implementation must use a provisional design system.

Do not invent or present any provisional visual elements as official government branding.

The following assets require approval or verification:

- Official city administration logo.
- Official emblem or seal.
- Institutional brand colors.
- Official typography guidelines, if available.
- Official slogan, if any.
- Approved institutional photography.

### 3.2 Provisional Color Direction

Use an institutional palette based on deep blue, restrained teal/green, white, and neutral gray.

These are proposed interface colors, not confirmed official colors.

| Token | Suggested value | Usage |
|---|---|---|
| Primary | `#153B50` | Main brand surfaces, headings, primary actions |
| Primary Dark | `#102D3D` | Footer and darker sections |
| Secondary | `#287C78` | Secondary accents and highlights |
| Accent | `#C69A52` | Small decorative highlights |
| Background | `#FFFFFF` | Main page background |
| Surface | `#F5F7F8` | Alternating content sections |
| Text | `#202B33` | Main text |
| Muted Text | `#687780` | Supporting text |
| Border | `#E3E8EB` | Dividers and subtle boundaries |

### Color Usage Rules

- Primary color should establish institutional identity.
- Secondary color should be used sparingly.
- Accent color should never dominate the interface.
- Maintain sufficient contrast between text and backgrounds.
- Avoid using all palette colors in every section.
- Centralize colors as design tokens so the palette can be replaced easily.

### 3.3 Typography

Use a consistent typography system that supports English, Afaan Oromoo, and Amharic.

Suggested fonts:

| Language | Font |
|---|---|
| English | Inter |
| Afaan Oromoo | Inter |
| Amharic | Noto Sans Ethiopic |

Use a font configuration with appropriate fallbacks.

Typography hierarchy:

| Element | Desktop guidance |
|---|---|
| Hero heading | 48–64px |
| Page heading | 40–48px |
| Section heading | 28–36px |
| Subheading | 20–24px |
| Body text | 16–18px |
| Supporting text | 14–15px |
| Navigation | 14–16px |

These values are starting points, not rigid requirements.

### Typography Rules

- Use readable line heights.
- Avoid overly thin font weights.
- Keep heading widths comfortable.
- Avoid long uninterrupted text blocks.
- Support Ethiopic characters correctly.
- Verify line wrapping in all three languages.
- Do not force English heading dimensions onto longer translations.

---

## 4. Layout System

### 4.1 Main Container

Use a consistent centered content container.

Suggested configuration:

- Maximum width: approximately `1280px`.
- Horizontal padding: `24px` on desktop.
- Horizontal padding: `16px` on mobile.
- Large section spacing: `80–112px` on desktop.
- Large section spacing: `48–64px` on mobile.

The layout should use fluid sizing where appropriate.

### 4.2 Grid System

Use a simple responsive grid.

| Screen | Layout |
|---|---|
| Mobile | 1 column |
| Small tablet | 2 columns where appropriate |
| Desktop | 2–4 columns depending on content |
| Wide desktop | Maintain the content max-width |

Do not create complicated grid layouts when a simple vertical layout is clearer.

### 4.3 Section Structure

Most content sections should follow this hierarchy:

1. Optional eyebrow or category label.
2. Section heading.
3. Short introductory description.
4. Main content.
5. Optional link to a related page.

Maintain consistent spacing between these elements.

---

## 5. Global Interface

### 5.1 Header and Navigation

The header is shared across all five pages.

#### Desktop Layout

```text
┌─────────────────────────────────────────────────────────────┐
│ LOGO   Bishoftu City Administration                          │
│                                                              │
│          Home  About  Administration  Development  Discover  │
│                                                   EN  OM  AM  │
└─────────────────────────────────────────────────────────────┘
```

The actual layout may be adapted to fit the approved logo and available width.

#### Header Requirements

- Display the approved logo or temporary text-based identity.
- Display the institutional name.
- Provide navigation to the five primary pages.
- Provide a language selector.
- Highlight the current page.
- Remain visually consistent across routes.

#### Header Behavior

- Use the institutional green in light theme and a dark neutral surface in dark theme.
- A subtle bottom border may separate it from the page.
- Sticky positioning is optional and should only be used if it improves navigation.
- Avoid oversized navigation bars.

#### Mobile Layout

```text
┌──────────────────────────────────┐
│ LOGO / NAME                 ☰    │
└──────────────────────────────────┘
```

The mobile navigation should open a clear menu containing:

- All five navigation links.
- Language selection.
- Clear current-page indication.

The menu must support keyboard navigation and appropriate focus handling.

### 5.2 Language Selector

The language selector should display:

- English
- Afaan Oromoo
- Amharic

Use readable language names rather than relying exclusively on flags.

The selector must:

- Be accessible by keyboard.
- Indicate the currently active language.
- Preserve the current page when a translation exists.
- Navigate to the selected locale homepage when the corresponding page is unavailable.

### 5.3 Footer

The footer should appear on every page.

#### Footer Layout

Use three or four logical content groups:

**Group 1 — Institutional Identity**
- Logo or approved institutional identity.
- Short introduction.

**Group 2 — Quick Navigation**
- Home.
- About Bishoftu.
- Administration.
- Development.
- Discover Bishoftu.

**Group 3 — Contact Information**
- Verified office address.
- Verified telephone number.
- Verified email address.
- Official website or social links.

**Group 4 — Optional**
- Verified official social media links.
- Relevant institutional information.

The footer must include a copyright notice.

Do not invent contact information, social accounts, or official links.

On mobile, footer groups should stack vertically.

---

## 6. Homepage Design

Route: `/[locale]`

### 6.1 Purpose

The homepage introduces Bishoftu and establishes the website's primary visual identity.

It should communicate the city as a place with a distinct identity, natural attractions, institutional leadership, and development priorities.

### 6.2 Page Structure

The homepage should contain the following sections.

#### Section 1 — Hero

<placeholder design description>

**Purpose:** Establish a strong first impression.

**Layout:**

- Full-bleed background video with separate desktop, tablet, and mobile sources.
- A fallback poster image for each screen size.
- Clear heading.
- Short introductory description.
- One or two primary navigation actions.

Suggested content hierarchy:

```text
A City of Culture, Nature and Opportunity

Discover Bishoftu — its identity, natural beauty,
development, and opportunities.

[Explore Bishoftu] [About the City]
```

The heading and description are illustrative draft copy, not approved official statements.

**Design requirements:**

- Use a strong image with sufficient visual quality.
- Apply a restrained overlay when required for text contrast.
- Keep the text readable.
- Avoid excessive text.
- Avoid multiple competing calls to action.
- Ensure the hero adapts appropriately on mobile.
- Pause or avoid video for users who prefer reduced motion, and retain the poster as a reliable fallback.
- During prototype development, video and poster assets may be illustrative stock media; replace them with approved Bishoftu media before launch.

#### Section 2 — City Introduction

**Purpose:** Briefly introduce the city.

**Layout:**

- Two-column desktop layout.
- Text content on one side.
- Supporting city photograph on the other.
- Single link to About Bishoftu.
- Use the dark green editorial treatment with a clear image caption when photography is illustrative.

**Content:**

- Short introduction.
- City identity.
- Geographical or historical context, where verified.

On mobile, use a vertical layout. Do not present stock photography as a verified Bishoftu location.

#### Section 3 — Bishoftu at a Glance

**Purpose:** Present selected verified city facts.

Possible information:

- Administrative location.
- Population.
- Geographical information.
- Other relevant city indicators.

**Design:**

Use a restrained horizontal information layout or a small set of statistic blocks.

Rules:

- Before production, display only verified statistics.
- Include source or reference information where appropriate.
- Do not use animated counters.
- Omit unavailable statistics.
- Prototype data may be used to exercise the layout, but must be replaced with verified figures or removed before launch.

#### Section 4 — Leadership Highlight

**Purpose:** Introduce the city administration's leadership.

**Layout:**

- Leadership photograph, if approved.
- Official name and title.
- Short institutional description.
- Link to the administration page.

Do not present sample leadership names, titles, or photographs as official.

Prototype data may populate the layout; replace it with approved leadership content or omit names and portraits before launch.

#### Section 5 — Development Highlights

**Purpose:** Communicate important city development activities.

**Layout:**

Use a simple editorial grid with two or three featured projects.

Each project may include:

- Project photograph.
- Project title.
- Short description.
- Project status.
- Link to the Development page.

Prototype projects may use sample details. Before launch, replace them with verified project information and omit unsupported budgets, completion percentages, dates, and statuses.

#### Section 6 — Discover Bishoftu

**Purpose:** Highlight the city's natural and cultural attractions.

**Layout:**

- Large landscape or destination image.
- Short introduction.
- A small number of destination highlights.
- Link to Discover Bishoftu.

Use clearly illustrative stock photography during prototype development. Replace it with approved city photography before launch.

#### Section 7 — Latest Updates

**Purpose:** Display selected institutional announcements.

This is an optional section.

Use a simple list or editorial layout.

Each item may include:

- Title.
- Publication date.
- Short description.
- Related page link, if applicable.

Do not build a news management system.

Prototype updates may use sample content. Before launch, replace them with approved announcements or omit the section.

#### Section 8 — Community, Partners, Tour, and Gallery

These supporting sections are optional and must not imply unverified endorsements, testimonials, or Bishoftu locations.

- Keep each section's content in the locale-specific files under `data/home/`.
- Prototype data may populate these sections to support UI development, but it is illustrative and must not be presented as verified institutional content.
- Label stock photography and video as illustrative and avoid implying that an unverified location is Bishoftu.
- Replace prototype testimonials, partner names, event details, tour footage, and gallery assets with approved content before launch.

If approved content is unavailable at launch, omit the corresponding section.

#### Prototype Content and Media

The homepage may use sample content from `data/home/en.ts`, `data/home/am.ts`, and `data/home/om.ts` while the design is being developed. Keep all visible content data-driven and localized; do not move sample copy into UI components. Treat sample statistics, leadership, projects, updates, testimonials, partners, events, and destination descriptions as temporary material that must be replaced or removed before production.

Use Unsplash images and Pexels video only as clearly illustrative assets. The imagery must not be described as a verified Bishoftu location, project, person, or event. Replace the sample media with approved assets before launch.

#### Section 9 — Frequently Asked Questions

Use a small, static set of localized questions about Bishoftu and the informational scope of the website.

- Provide the same questions and answers in English, Amharic, and Afaan Oromoo.
- Use native, keyboard-accessible disclosure controls.
- Do not imply that the website provides online applications, payments, or other government services.

#### Section 10 — Closing Call to Action

Provide a final navigation opportunity with a short heading, one-line description, and a link to Discover Bishoftu or another relevant page.

Do not use aggressive marketing language.

---

## 7. About Bishoftu Page

Route: `/[locale]/about`

### 7.1 Purpose

Present Bishoftu's identity, background, geography, environment, and cultural character.

### 7.2 Page Structure

#### Section 1 — Page Hero

- Page title.
- Short introduction.
- Relevant city photograph.

Keep the hero smaller than the homepage hero.

#### Section 2 — City Overview

- Introduction.
- Geographical context.
- Administrative context, where verified.

Use a balanced text-and-image layout.

#### Section 3 — History

- Historical background.
- Important historical developments.
- Relevant photographs or archival images, where available.

Use a readable editorial layout.

Avoid unsupported historical claims.

#### Section 4 — Geography and Environment

- Geographic context.
- Natural environment.
- Lakes and surrounding landscape, where relevant and verified.

Use authentic landscape photography.

#### Section 5 — People and Culture

- Cultural identity.
- Community life.
- Cultural traditions and activities.
- Approved photographs.

Ensure descriptions are accurate and respectful.

#### Section 6 — City Identity

Present the distinctive characteristics of Bishoftu through a combination of text and imagery.

Do not invent an official city slogan or identity statement.

#### Section 7 — Location

Provide location information and an optional map.

Only use a map when the location and implementation are verified.

---

## 8. City Administration Page

Route: `/[locale]/administration`

### 8.1 Purpose

Present the city administration as an institution, including leadership, organizational structure, vision, mission, and responsibilities.

### 8.2 Page Structure

#### Section 1 — Page Hero

- Page title.
- Short institutional introduction.
- Optional institutional photograph.

#### Section 2 — Leadership

Present verified leadership information.

Each leadership profile may contain:

- Official photograph.
- Full name.
- Official title.
- Short approved biography.

Use a simple editorial profile layout.

Do not create fictional profiles or use unapproved photographs.

#### Section 3 — Organizational Structure

Present the approved organizational structure.

Possible visual presentation:

- Hierarchical organization diagram.
- Simple structured list.
- Grouped departments or offices.

Choose the simplest presentation that accurately represents the supplied organizational information.

Do not invent departments or reporting relationships.

#### Section 4 — Vision and Mission

Present official vision and mission statements if supplied.

Use clear, readable text sections.

Do not write unofficial statements and present them as official policy.

#### Section 5 — Strategic Priorities

Present approved institutional priorities.

Use a simple list or structured content blocks.

#### Section 6 — Institutional Responsibilities

Explain the administration's verified responsibilities and institutional role.

Use clear headings and short paragraphs.

---

## 9. Development Page

Route: `/[locale]/development`

### 9.1 Purpose

Present development priorities, featured projects, achievements, and future development direction.

### 9.2 Page Structure

#### Section 1 — Page Hero

- Page title.
- Short introduction.
- Development-related photograph.

#### Section 2 — Development Overview

Introduce the city's development direction and strategic context.

#### Section 3 — Development Areas

Possible categories:

- Urban development and planning.
- Infrastructure.
- Economic development.
- Social development.
- Environmental protection.

Only include categories supported by verified institutional information.

**Layout:**

Use a clean two- or three-column grid where appropriate.

Each category should include:

- Title.
- Short explanation.
- Supporting photograph or simple icon where useful.

#### Section 4 — Featured Projects

Display selected development projects.

Each project may include:

- Project name.
- Description.
- Location, if verified.
- Photograph.
- Status: Planned, Ongoing, or Completed.
- Relevant dates, if verified.

Use consistent status labels.

Do not invent project status or progress information.

#### Section 5 — Achievements

Present verified development outcomes.

Use concise descriptions and supporting evidence where available.

Statistics must be accurate and attributable to an appropriate source.

#### Section 6 — Future Development Direction

Present approved plans or strategic direction.

Clearly distinguish:

- Completed work.
- Current activities.
- Future plans.

Do not present planned activities as completed achievements.

---

## 10. Discover Bishoftu Page

Route: `/[locale]/discover`

### 10.1 Purpose

Present Bishoftu as a destination for tourism, culture, heritage, and investment.

### 10.2 Page Structure

#### Section 1 — Page Hero

- Page title.
- Short introduction.
- High-quality destination photograph.

#### Section 2 — Tourism Destinations

Present verified attractions and destinations.

Each destination may include:

- Name.
- Short description.
- Location.
- Supporting photograph.

Use a photography-led editorial layout.

#### Section 3 — Culture and Heritage

Present relevant cultural and heritage information.

Use authentic photographs and accurate descriptions.

#### Section 4 — Investment Opportunities

Present verified information about the city's business and investment environment.

Possible topics:

- Economic activities.
- Tourism-related opportunities.
- Business environment.
- Approved investment priorities.

Avoid unverified claims about investment returns, incentives, or guarantees.

#### Section 5 — Business Environment

Present relevant information about the city's economic identity and business environment.

Keep the section informational rather than transactional.

#### Section 6 — Gallery

Present a curated selection of authentic city photographs.

**Gallery behavior:**

- Responsive image grid.
- Consistent image aspect ratios.
- Descriptive alternative text.
- Accessible image viewing if a lightbox is implemented.

Avoid excessive gallery functionality.

---

## 11. Reusable UI Components

Build reusable components where they reduce duplication and improve consistency.

Suggested components:

| Component | Responsibility |
|---|---|
| `SiteHeader` | Global site header |
| `MainNavigation` | Primary navigation |
| `MobileNavigation` | Responsive navigation |
| `LanguageSwitcher` | Locale selection |
| `SiteFooter` | Global footer |
| `PageHero` | Inner-page hero |
| `SectionHeading` | Consistent section headings |
| `ImageFeature` | Editorial image-and-text section |
| `StatItem` | Verified city information |
| `ProjectItem` | Development project presentation |
| `DestinationItem` | Tourism destination presentation |
| `LeadershipProfile` | Leadership information |
| `GalleryGrid` | Responsive image gallery |

Component names may change to match the actual project architecture.

Do not create unnecessary components for isolated content that does not benefit from reuse.

---

## 12. Interaction Design

Interactions should be simple, predictable, and accessible.

### Required Interactions

- Navigation between the five primary pages.
- Language selection.
- Mobile navigation opening and closing.
- Active navigation indication.
- Internal page links.
- External official links.

### Optional Interactions

Only implement when useful:

- Image lightbox for the gallery.
- Subtle scroll-based visual effects.
- Sticky header.
- Simple expandable content.

### Interaction Rules

- Avoid excessive animation.
- Do not introduce complex interaction patterns.
- Provide visible focus states.
- Support keyboard navigation.
- Respect reduced-motion preferences.
- Ensure all interactive elements have clear accessible names.

---

## 13. Responsive Design

The website must work consistently across mobile, tablet, and desktop.

Suggested breakpoints:

| Device | Width |
|---|---|
| Small mobile | Below 480px |
| Mobile | 480px–767px |
| Tablet | 768px–1023px |
| Desktop | 1024px–1279px |
| Wide desktop | 1280px and above |

Use Tailwind CSS breakpoints where appropriate.

### Mobile Requirements

- Compact header.
- Accessible mobile navigation.
- Single-column content where appropriate.
- Readable typography.
- Properly scaled photographs.
- No horizontal overflow.
- Comfortable touch targets.
- Simplified multi-column layouts.

### Tablet Requirements

- Adapt grids to available space.
- Preserve readable text widths.
- Avoid desktop layouts that become cramped.

### Desktop Requirements

- Use the main centered container.
- Maintain consistent section widths.
- Avoid excessively wide text blocks.
- Use larger imagery where appropriate.

---

## 14. Accessibility

Target WCAG 2.2 AA.

Required practices:

- Semantic HTML.
- Correct heading hierarchy.
- Sufficient color contrast.
- Keyboard-accessible navigation.
- Visible focus indicators.
- Descriptive image alternative text.
- Accessible language selector.
- Appropriate document language.
- Meaningful link text.
- Reduced-motion support.
- Accessible mobile menu behavior.

Do not communicate important information through color alone.

Ensure all three language versions are checked for readability and layout issues.

---

## 15. Motion and Animation

Animation should support usability rather than compete with content.

Acceptable examples:

- Short hover transitions.
- Subtle navigation transitions.
- Gentle image reveal effects.
- Simple mobile menu transitions.

Avoid:

- Continuous decorative animations.
- Large parallax effects.
- Excessive scroll-triggered animations.
- Unnecessary animated counters.
- Long entrance animations.
- Motion that interferes with reading.

Respect `prefers-reduced-motion`.

The site must remain fully usable when animations are disabled.

---

## 16. Image and Asset Guidelines

Photography is a central part of the visual identity.

### Preferred Image Categories

- Bishoftu city views.
- Lakes and natural landscapes.
- Urban infrastructure.
- Development projects.
- Cultural activities.
- Tourism destinations.
- Approved institutional and leadership photographs.

### Image Requirements

- Use authentic and relevant images.
- Maintain image quality.
- Use appropriate aspect ratios.
- Compress and optimize images.
- Use descriptive filenames.
- Add meaningful alt text.
- Avoid unnecessary duplicate images.

### Asset Integrity

Never use an unrelated photograph to represent a real location, project, official, or institution.

If the correct photograph is unavailable, use a clearly temporary placeholder or omit the image.

---

## 17. Design Tokens and Implementation

Centralize the design system in reusable CSS variables or equivalent Tailwind theme configuration.

Suggested tokens:

```css
:root {
  --color-primary: #153b50;
  --color-primary-dark: #102d3d;
  --color-secondary: #287c78;
  --color-accent: #c69a52;

  --color-background: #ffffff;
  --color-surface: #f5f7f8;
  --color-text: #202b33;
  --color-muted: #687780;
  --color-border: #e3e8eb;

  --container-width: 1280px;
  --header-height: 76px;

  --radius-small: 6px;
  --radius-medium: 10px;
  --radius-large: 16px;
}
```

These are provisional tokens. Update them when official branding or approved design decisions become available.

### Implementation Rules

- Avoid repeating raw color values throughout components.
- Maintain consistent spacing.
- Avoid excessive border radii.
- Use shadows sparingly.
- Keep component styling consistent.
- Do not create a complicated design-token framework.

---

## 18. SEO and Metadata Presentation

Each page should have:

- A unique page title.
- A meaningful meta description.
- Appropriate social sharing metadata.
- Correct canonical URL.
- Correct language alternates.
- Descriptive image metadata where applicable.

The visual content and metadata must match the selected locale.

Avoid duplicate titles and descriptions across pages.

---

## 19. Performance Requirements

Design decisions must not compromise performance.

Prioritize:

- Optimized image delivery.
- Proper image dimensions.
- Responsive image loading.
- Minimal JavaScript.
- Efficient font loading.
- Static rendering where appropriate.
- Avoiding unnecessary third-party scripts.
- Avoiding layout shifts.

Performance objectives:

| Metric | Target |
|---|---|
| LCP | ≤ 2.5 seconds |
| INP | ≤ 200 milliseconds |
| CLS | ≤ 0.1 |

Measure actual performance before reporting that these targets have been achieved.

---

## 20. Design Quality Checklist

Before considering the interface complete, verify the following.

### Visual Consistency

- [ ] Consistent colors.
- [ ] Consistent typography.
- [ ] Consistent spacing.
- [ ] Consistent section headings.
- [ ] Consistent image treatment.
- [ ] Consistent navigation.
- [ ] Consistent footer.

### Page Completeness

- [ ] Homepage follows the approved section hierarchy.
- [ ] About page presents city identity and background.
- [ ] Administration page presents verified institutional information.
- [ ] Development page distinguishes projects and achievements accurately.
- [ ] Discover page presents verified tourism, culture, and investment information.

### Multilingual Quality

- [ ] English layout verified.
- [ ] Amharic layout verified.
- [ ] Afaan Oromoo layout verified.
- [ ] Language switching works.
- [ ] No untranslated placeholder content is published.
- [ ] No overflow caused by translated text.

### Responsive Quality

- [ ] Mobile layout verified.
- [ ] Tablet layout verified.
- [ ] Desktop layout verified.
- [ ] No horizontal overflow.
- [ ] Mobile navigation works.
- [ ] Images scale correctly.

### Accessibility

- [ ] Keyboard navigation works.
- [ ] Focus indicators are visible.
- [ ] Color contrast is sufficient.
- [ ] Images have appropriate alt text.
- [ ] Heading hierarchy is logical.
- [ ] Reduced-motion preferences are respected.

---

## 21. Final Design Principles

The final website must be:

1. Professional and institutionally credible.
2. Visually connected to Bishoftu's identity.
3. Simple and easy to navigate.
4. Photography-led without becoming image-heavy.
5. Fully responsive.
6. Consistent across all three languages.
7. Accessible and readable.
8. Fast and maintainable.
9. Accurate in its institutional representation.
10. Free from unnecessary features and visual complexity.

**Final instruction:** During prototype work, use the locale-specific sample data and illustrative media to complete the interface. Before production, replace or remove all unverified content and media with approved material. Never present sample information or stock imagery as verified official information.