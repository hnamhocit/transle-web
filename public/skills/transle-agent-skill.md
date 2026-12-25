# transle agent skill

Use this when implementing internationalization with `@hnamhocit/transle`.

## Rules

- Use `createI18n` from `@hnamhocit/transle` for vanilla JavaScript or TypeScript.
- Use `createI18n` from `@hnamhocit/transle/react` for React apps.
- Keep `defaultLocale` in `messages: { en }` and lazy-load other locales via `loaders: { vi: () => import("./locales/vi") }`.
- Use `defineLocale(...)` for the default locale and `createLocale<typeof en>()(...)` for secondary locales so TypeScript enforces full key parity.
- Keep locale messages nested and access them with dot-path keys like `auth.signIn`.
- Use `{name}` for interpolation, `{{name}}` for literal braces, and `{count, plural, =0 {none} one {# item} other {# items}}` for pluralization.
- Pass `timeZone` in `createI18n` config (e.g. `"UTC"` or `"Asia/Ho_Chi_Minh"`) to avoid SSR UTC vs client timezone mismatches in `formatDate`.
- Use `formatCurrency(value, currency, { notation? })` with currency decoupled from locale, plus cached helpers: `formatNumber`, `formatDate`, `formatRelativeTime`, `formatList`, `formatDisplayName`.
- Use `persist: true` or `persist: { key: "..." }` and optional `detectBrowserLocale: true` (SSR-safe in React via `useEffect` hydration; call `await i18n.hydrate()` in vanilla JS/TS).

## Starter

```ts
import { createI18n, defineMessages } from "@hnamhocit/transle/react";
import en from "./locales/en";

export const useI18n = createI18n({
  defaultLocale: "en",
  fallbackLocale: "en",
  timeZone: "UTC",
  persist: true,
  detectBrowserLocale: true,
  messages: defineMessages({ en }),
  loaders: {
    vi: () => import("./locales/vi"),
  },
});
```
