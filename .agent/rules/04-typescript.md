# .agent/rules/04-typescript.md

## TypeScript

- **Strict Mode:** Keep `strict: true` in `tsconfig.json`. Do not relax type checking.
- **Avoid `any`:** Use proper types. If a type is truly unknown, prefer `unknown` over `any`.
- **Shared Types:** Define reusable types for recurring data structures (navigation items, city statistics, leadership profiles, development projects, tourism destinations, gallery images, footer content) in `types/` or alongside the data files.
- **Typed Locales:** Use a `Locale` type for locale values. Example:
  ```ts
  export const locales = ['en', 'am', 'om'] as const;
  export type Locale = (typeof locales)[number];
  ```
- **Type-Safe Content Access:** Create helper functions or modules to load locale-specific data with full type inference. Avoid manual casting when accessing `data/` content.
- **No Unnecessary Assertions:** Do not use `as Type` or non-null assertions (`!`) unless absolutely necessary and justified.
- **Component Props:** Type component props explicitly. Avoid inline type definitions for reusable props; extract to shared type definitions.
- **Data File Types:** Content files in `data/` must export typed objects matching the shared type definitions.
