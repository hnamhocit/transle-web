import { defineLocale } from "@hnamhocit/transle";

export default defineLocale({
  topbar: {
    label: "Language",
    loading: "Loading locale...",
    nav: {
      demo: "Demo",
      features: "Features",
      compare: "Compare",
      quickstart: "Quickstart",
      benchmarks: "Benchmarks",
      ai: "AI",
    },
  },
  hero: {
    eyebrow: "Strict TypeScript i18n · Zero dependencies",
    title: "Tiny typed i18n that catches bugs before runtime",
    lede:
      "Strict compile-time keys and interpolation params, ICU-style pluralization, async lazy-loaded locales, cached Intl formatters, and SSR-safe persistence in 2.62 KB gzip.",
    badges: {
      strict: "strict param types",
      lazy: "async loaders",
      plural: "pluralization",
      ssr: "SSR-safe persist",
      intl: "Intl formatters",
    },
    ctas: {
      quickstart: "Get started",
      playground: "Try live demo",
      prompt: "AI prompt",
    },
  },
  playground: {
    eyebrow: "Live interactive demo",
    title: "Test lazy locales, pluralization & Intl formatting",
    subtitle:
      "This landing page runs on @hnamhocit/transle itself. Only English ships in the initial bundle — switching languages dynamically loads each locale chunk on demand.",
    nameLabel: "Name param",
    countLabel: "Count param (plural)",
    resultLabel: "Rendered output",
    formatLabel: "Live Intl helpers (cached)",
    currencyLabel: "Currency (decoupled from locale)",
    codeLabel: "Type-checked call",
    summary:
      "{name} has {count, plural, =0 {no unread notifications} one {# unread notification} other {# unread notifications}}",
    statusLoaded: "Active locale: {locale} · SSR-safe persist enabled",
    statusLoading: "Loading {locale} chunk...",
  },
  reasons: {
    eyebrow: "Why transle",
    title: "Production essentials without framework bloat",
    lede:
      "Most i18n stacks trade away developer experience for heavy configs and runtime weight. transle keeps the API tiny while giving you strict TypeScript safety.",
    stat: {
      value: "0",
      title: "Runtime dependencies",
      body: "No plugin maze, no giant boilerplate, and no extra weight in your bundle — just pure TypeScript and standard Intl APIs.",
    },
    cards: {
      strict: {
        title: "Strict interpolation params",
        body: "Placeholders like {{name}} and {{count}} are extracted at compile time. Missing or mistyped params fail immediately in your editor.",
      },
      lazy: {
        title: "Async lazy loaders",
        body: "Keep defaultLocale in the initial bundle and dynamically import other locales only when users switch languages.",
      },
      ssr: {
        title: "SSR & hydration safe",
        body: "Always renders defaultLocale on the server and first hydration pass, then restores localStorage or browser locale safely in useEffect.",
      },
      plural: {
        title: "Pluralization & cached Intl",
        body: "Intl.PluralRules (=0, =1) plus cached formatNumber, formatCurrency, formatDate, formatRelativeTime, formatList, and formatDisplayName.",
      },
      mental: {
        title: "Locale key parity",
        body: "Use createLocale<typeof en>() so secondary locale files fail at compile time whenever a translation key is missing.",
      },
      files: {
        title: "Scales cleanly by locale",
        body: "Organize one TS or JSON file per locale and grow cleanly without cramming everything into a monolith dictionary.",
      },
    },
  },
  comparison: {
    eyebrow: "Comparison",
    title: "How transle compares to the usual stacks",
    subtitle:
      "Keep the strict TypeScript ergonomics and tiny footprint without giving up lazy loading, pluralization, or SSR safety.",
    colFeature: "Capability",
    viewBenchmarks: "View full methodology & reproducible benchmarks →",
    rows: {
      bundle: {
        label: "Core bundle (gzip)",
        transle: "2.62 KB (2.74 KB React)",
        i18next: "16.74 KB (18.70 KB React)",
        reactIntl: "15.08 KB (17.63 KB React)",
      },
      deps: {
        label: "Runtime dependencies",
        transle: "0",
        i18next: "Multiple packages",
        reactIntl: "FormatJS packages",
      },
      params: {
        label: "Strict param type-checking",
        transle: "Built-in (automatic)",
        i18next: "Manual / partial",
        reactIntl: "Needs CLI / plugin",
      },
      lazy: {
        label: "Async locale loaders",
        transle: "Built-in loaders",
        i18next: "Plugin required",
        reactIntl: "Manual wiring",
      },
      ssr: {
        label: "SSR-safe persistence",
        transle: "Built-in (useEffect)",
        i18next: "Extra plugin + setup",
        reactIntl: "Manual wiring",
      },
      setup: {
        label: "Setup footprint",
        transle: "1 call · 0 plugins",
        i18next: "Init + plugins + Provider",
        reactIntl: "Provider + compiler",
      },
    },
  },
  quickstart: {
    eyebrow: "Quickstart",
    title: "Drop it in and ship in two minutes",
    tabs: {
      lazy: "Lazy loaders (Recommended)",
      react: "React + SSR",
      plural: "Strict params, Plural & Parity",
    },
    labels: {
      install: "Install",
    },
  },
  aiPrompt: {
    eyebrow: "AI-ready",
    title: "Paste this rule into your coding agent",
    subtitle:
      "Small, predictable conventions make coding agents generate clean, type-safe i18n on the first try.",
    label: "transle agent prompt",
  },
  footer: {
    note: "Built with @hnamhocit/transle · MIT License",
  },
  copy: {
    idle: "Copy",
    success: "Copied",
    failed: "Failed",
  },
});
