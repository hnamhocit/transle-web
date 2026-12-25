# transle agent skill

Use this when implementing internationalization with `@hnamhocit/transle`.

## Rules

- Use `createI18n` from `@hnamhocit/transle` for vanilla JavaScript or TypeScript.
- Use `createI18n` from `@hnamhocit/transle/react` for React apps.
- Keep `defaultLocale` in `messages: { en }` and lazy-load other locales via `loaders: { vi: () => import("./locales/vi") }`.
- Use `defineLocale(...)` in per-locale TS files so TypeScript preserves literal string types for strict interpolation & plural param checking.
- Use `defineMessages({ en, ... })` when combining separate locale files.
- Keep locale messages nested and access them with dot-path keys like `auth.signIn`.
- Use `{name}` for interpolation and `{count, plural, =0 {none} one {# item} other {# items}}` for pluralization.
- Always define `defaultLocale`, and prefer defining `fallbackLocale`.
- Use `persist: true` or `persist: { key: "..." }` when locale should survive reloads (SSR-safe in React via `useEffect` hydration; call `await i18n.hydrate()` in vanilla JS/TS).
- When adding a new translation key, add the same key path across all supported locales.

## Starter

```ts
import { createI18n, defineMessages } from "@hnamhocit/transle/react";
import en from "./locales/en";

export const useI18n = createI18n({
  defaultLocale: "en",
  fallbackLocale: "en",
  persist: true,
  messages: defineMessages({ en }),
  loaders: {
    vi: () => import("./locales/vi"),
  },
});
```
