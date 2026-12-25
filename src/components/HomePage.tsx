import { createI18n } from "@hnamhocit/transle/react";
import { defineMessages } from "@hnamhocit/transle";
import { startTransition, useEffect, useLayoutEffect, useRef, useState } from "react";
import InViewMotion from "./InViewMotion";
import en from "../examples/locales/en";

const packageName = "@hnamhocit/transle";
const packageVersion = "v0.2.0";
const installCommand = "npm install @hnamhocit/transle";
const demoDate = new Date("2026-12-25T10:00:00Z");

const currencies = [
  { code: "VND", amount: 1299000 },
  { code: "USD", amount: 1299.5 },
  { code: "EUR", amount: 1180.9 },
  { code: "JPY", amount: 195000 },
] as const;

type CurrencyCode = (typeof currencies)[number]["code"];

const heroExample = `import { createI18n } from "@hnamhocit/transle/react";
import en from "./locales/en";

export const useI18n = createI18n({
  defaultLocale: "en",
  fallbackLocale: "en",
  timeZone: "UTC", // SSR-safe date formatting
  persist: true,   // Hydrates safely in useEffect
  detectBrowserLocale: true,
  messages: { en },
  loaders: {
    vi: () => import("./locales/vi"),
    ja: () => import("./locales/ja"),
  },
});

useI18n.t("inbox.summary", { name: "Nam", count: 2 });
useI18n.formatCurrency(1299000, "VND", { notation: "compact" });`;

const lazyTabExample = `import { createI18n, defineMessages } from "@hnamhocit/transle";
import en from "./locales/en";

export const i18n = createI18n({
  defaultLocale: "en",
  fallbackLocale: "en",
  messages: defineMessages({ en }),
  loaders: {
    vi: () => import("./locales/vi"),
    fr: () => import("./locales/fr.json"),
  },
});

// Dynamically imports ./locales/vi once and caches it
await i18n.setLocale("vi");`;

const reactTabExample = `import { createI18n } from "@hnamhocit/transle/react";
import en from "./locales/en";

const useI18n = createI18n({
  defaultLocale: "en",
  persist: true, // Renders "en" on SSR, hydrates on client
  detectBrowserLocale: true,
  messages: { en },
  loaders: {
    vi: () => import("./locales/vi"),
  },
});

export function Header() {
  const i18n = useI18n();
  return (
    <button onClick={() => i18n.setLocale("vi")}>
      {i18n.isLoading() ? "..." : i18n.t("nav.language")}
    </button>
  );
}`;

const pluralTabExample = `import { createI18n, createLocale, defineLocale } from "@hnamhocit/transle";

const en = defineLocale({
  inbox: {
    summary:
      "{name} has {count, plural, =0 {no messages} one {# message} other {# messages}}",
  },
});

// Compile-time error if \`vi\` misses any key from \`en\`!
const vi = createLocale<typeof en>()({
  inbox: {
    summary: "{name} có {count, plural, =0 {không có tin nhắn} other {# tin nhắn}}",
  },
});

const i18n = createI18n({ defaultLocale: "en", timeZone: "UTC", messages: { en, vi } });
i18n.t("inbox.summary", { name: "Nam", count: 4 });
i18n.formatCurrency(1299000, "VND");                         // "₫1,299,000"
i18n.formatCurrency(1299000, "VND", { notation: "compact" }); // "₫1.3M"
i18n.formatRelativeTime(-2, "hour");                         // "2 hours ago"
i18n.formatList(["TS", "React", "SSR"]);                     // "TS, React, and SSR"
i18n.formatDisplayName("vi");                                // "Vietnamese"`;

const aiSkillPrompt = `You are implementing i18n with @hnamhocit/transle.

Rules:
- Use "@hnamhocit/transle" for vanilla JS/TS and "@hnamhocit/transle/react" for React.
- Keep defaultLocale in \`messages: { en }\` and lazy-load other locales via \`loaders: { vi: () => import("./locales/vi") }\`.
- Use \`defineLocale(...)\` for the default locale and \`createLocale<typeof en>()(...)\` for secondary locales to enforce key parity.
- Use ICU-style plural syntax: \`{count, plural, =0 {none} one {# item} other {# items}}\` and \`{{var}}\` for literal braces.
- Use \`formatCurrency(value, currency, { notation? })\` with currency decoupled from locale, and pass \`timeZone\` in config for SSR-safe dates.
- Use cached helpers: \`formatNumber\`, \`formatDate\`, \`formatRelativeTime\`, \`formatList\`, \`formatDisplayName\`.
- Enable \`persist: true\` / \`detectBrowserLocale: true\` (SSR-safe in React via useEffect hydration).`;

const locales = [
  { code: "en", short: "EN", label: "English" },
  { code: "vi", short: "VI", label: "Tiếng Việt" },
  { code: "fr", short: "FR", label: "Français" },
  { code: "es", short: "ES", label: "Español" },
  { code: "ja", short: "JA", label: "日本語" },
  { code: "ko", short: "KO", label: "한국어" },
] as const;

type LocaleCode = (typeof locales)[number]["code"];
type CopyKey = "install" | "hero" | "quickstart" | "prompt";
type QuickstartTab = "lazy" | "react" | "plural";

const useSiteI18n = createI18n({
  defaultLocale: "en",
  fallbackLocale: "en",
  timeZone: "UTC",
  persist: {
    key: "transle_site_locale",
  },
  detectBrowserLocale: true,
  messages: defineMessages({
    en,
  }),
  loaders: {
    vi: () => import("../examples/locales/vi"),
    fr: () => import("../examples/locales/fr"),
    es: () => import("../examples/locales/es"),
    ja: () => import("../examples/locales/ja"),
    ko: () => import("../examples/locales/ko"),
  },
});

function escapeHtml(input: string) {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function renderCode(code: string, type: "ts" | "bash" | "txt" = "ts") {
  const lines = escapeHtml(code).split("\n");

  return lines
    .map((line, index) => {
      let html = line;
      const stashed: string[] = [];

      function wrap(pattern: RegExp, className: string) {
        html = html.replace(pattern, (match) => {
          const token = `__TOK_${stashed.length}__`;
          stashed.push(`<span class="${className}">${match}</span>`);
          return token;
        });
      }

      if (type === "bash") {
        html = html.replace(/^(npm)(.*)$/u, (_, command, rest) => {
          const highlightedRest = rest.replace(
            /(@hnamhocit\/transle(?:\/react)?)/gu,
            '<span class="tok-string">$1</span>',
          );
          return `<span class="tok-cmd">${command}</span><span class="tok-base">${highlightedRest}</span>`;
        });
      }

      if (type === "txt") {
        wrap(/(@hnamhocit\/transle(?:\/react)?)/gu, "tok-string");
        wrap(/(`[^`]+`)/gu, "tok-prop");
        wrap(/^(Rules:)/u, "tok-key");
      }

      if (type === "ts") {
        wrap(/(\/\/.*)$/gu, "tok-comment");
        wrap(/("(?:[^"\\]|\\.)*")/gu, "tok-string");
        wrap(
          /\b(createI18n|defineMessages|defineLocale|createLocale|setLocale|isLoading|formatNumber|formatCurrency|formatDate|formatRelativeTime|formatList|formatDisplayName)\b/gu,
          "tok-fn",
        );
        wrap(
          /\b(defaultLocale|fallbackLocale|timeZone|persist|detectBrowserLocale|messages|loaders|notation|name|count)\b/gu,
          "tok-prop",
        );
        wrap(/\b(import|export|const|function|return|await|from|typeof)\b/gu, "tok-key");
        wrap(/\b(true|false|\d+)\b/gu, "tok-num");
      }

      html = html.replace(/__TOK_(\d+)__/gu, (_, tokenIndex) => stashed[Number(tokenIndex)]);

      return `<span class="code-line"><span class="line-no">${index + 1}</span><span class="line-code">${html}</span></span>`;
    })
    .join("");
}

function CopyIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="9" y="9" width="11" height="11" rx="2" stroke="currentColor" strokeWidth="1.8" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12.5 10 17.5 19 7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function FeatureIcon({ kind }: { kind: "TS" | "ASYNC" | "SSR" | "INTL" | "PARITY" | "SCALE" }) {
  switch (kind) {
    case "TS":
      return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="m8 9-4 3 4 3m8-6 4 3-4 3M13.5 6l-3 12" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "ASYNC":
      return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M13 2 4 14h7l-1 8 10-12h-7l0-8Z" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
        </svg>
      );
    case "SSR":
      return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="4" width="18" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.75" />
          <rect x="3" y="14" width="18" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.75" />
          <circle cx="7" cy="7" r="0.9" fill="currentColor" />
          <circle cx="7" cy="17" r="0.9" fill="currentColor" />
        </svg>
      );
    case "INTL":
      return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.75" />
          <path d="M3.5 12h17M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case "PARITY":
      return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M9 12.5 11.5 15 16 9.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="4" y="4" width="16" height="16" rx="3" stroke="currentColor" strokeWidth="1.75" />
        </svg>
      );
    case "SCALE":
      return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 3 3 8l9 5 9-5-9-5ZM3 12l9 5 9-5M3 16l9 5 9-5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}

function renderPromptMarkdown(text: string) {
  return text.split("\n").map((line, index) => {
    const trimmed = line.trim();
    if (!trimmed) {
      return <div key={index} className="prompt-spacer" />;
    }

    const parts = line.split(/(`[^`]+`)/g).map((part, i) => {
      if (part.startsWith("`") && part.endsWith("`")) {
        return (
          <code key={i} className="prompt-inline-code">
            {part.slice(1, -1)}
          </code>
        );
      }
      return <span key={i}>{part}</span>;
    });

    if (trimmed.startsWith("- ")) {
      return (
        <div key={index} className="prompt-line prompt-bullet">
          <span className="prompt-dash" aria-hidden="true">–</span>
          <span>
            {line
              .slice(2)
              .split(/(`[^`]+`)/g)
              .map((part, i) =>
                part.startsWith("`") && part.endsWith("`") ? (
                  <code key={i} className="prompt-inline-code">
                    {part.slice(1, -1)}
                  </code>
                ) : (
                  <span key={i}>{part}</span>
                ),
              )}
          </span>
        </div>
      );
    }

    const isHeading = trimmed === "Rules:";
    return (
      <p key={index} className={isHeading ? "prompt-heading" : "prompt-line"}>
        {parts}
      </p>
    );
  });
}

export default function HomePage() {
  const i18n = useSiteI18n();
  const [copyState, setCopyState] = useState<Partial<Record<CopyKey, "copied" | "failed">>>({});
  const [activeTab, setActiveTab] = useState<QuickstartTab>("lazy");
  const [demoName, setDemoName] = useState("Nam");
  const [demoCount, setDemoCount] = useState(2);
  const [demoCurrency, setDemoCurrency] = useState<CurrencyCode>("VND");
  const [scrolled, setScrolled] = useState(false);
  const [pendingLocale, setPendingLocale] = useState<LocaleCode | null>(null);
  const tabListRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Partial<Record<QuickstartTab, HTMLButtonElement | null>>>({});
  const [indicatorStyle, setIndicatorStyle] = useState<{ left: number; width: number }>({
    left: 0,
    width: 0,
  });

  const locale = i18n.getLocale() as LocaleCode;
  const loading = i18n.isLoading();
  const copyIdle = i18n.t("copy.idle");

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 12);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    if (!loading) {
      setPendingLocale(null);
    }
  }, [loading]);

  useLayoutEffect(() => {
    function measure() {
      const container = tabListRef.current;
      const btn = tabRefs.current[activeTab];
      if (!container || !btn) return;
      setIndicatorStyle({
        left: btn.offsetLeft,
        width: btn.offsetWidth,
      });
    }
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [activeTab, locale]);

  function switchLocale(nextLocale: LocaleCode) {
    if (nextLocale !== locale) {
      setPendingLocale(nextLocale);
    }
    startTransition(() => {
      void i18n.setLocale(nextLocale);
    });
  }

  async function handleCopy(key: CopyKey, text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopyState((current) => ({ ...current, [key]: "copied" }));
    } catch {
      setCopyState((current) => ({ ...current, [key]: "failed" }));
    }
    window.setTimeout(() => {
      setCopyState((current) => ({ ...current, [key]: undefined }));
    }, 1500);
  }

  function renderCopyLabel(key: CopyKey) {
    const state = copyState[key];
    if (state === "copied") {
      return (
        <>
          <CheckIcon />
          <span>{i18n.t("copy.success")}</span>
        </>
      );
    }
    if (state === "failed") {
      return <span>{i18n.t("copy.failed")}</span>;
    }
    return (
      <>
        <CopyIcon />
        <span>{copyIdle}</span>
      </>
    );
  }

  const quickstartCode =
    activeTab === "lazy"
      ? lazyTabExample
      : activeTab === "react"
        ? reactTabExample
        : pluralTabExample;

  const quickstartFile =
    activeTab === "lazy"
      ? "i18n.ts"
      : activeTab === "react"
        ? "Header.tsx"
        : "plural.ts";

  const liveCodeSnippet = `i18n.t("playground.summary", {\n  name: ${JSON.stringify(demoName || "Nam")},\n  count: ${demoCount},\n});`;

  const outputKey = `${locale}-${demoName.trim() || "Nam"}-${demoCount}`;

  const featureCards = [
    {
      badge: "TS" as const,
      title: i18n.t("reasons.cards.strict.title"),
      body: i18n.t("reasons.cards.strict.body"),
    },
    {
      badge: "ASYNC" as const,
      title: i18n.t("reasons.cards.lazy.title"),
      body: i18n.t("reasons.cards.lazy.body"),
    },
    {
      badge: "SSR" as const,
      title: i18n.t("reasons.cards.ssr.title"),
      body: i18n.t("reasons.cards.ssr.body"),
    },
    {
      badge: "INTL" as const,
      title: i18n.t("reasons.cards.plural.title"),
      body: i18n.t("reasons.cards.plural.body"),
    },
    {
      badge: "PARITY" as const,
      title: i18n.t("reasons.cards.mental.title"),
      body: i18n.t("reasons.cards.mental.body"),
    },
    {
      badge: "SCALE" as const,
      title: i18n.t("reasons.cards.files.title"),
      body: i18n.t("reasons.cards.files.body"),
    },
  ];

  const comparisonRows = [
    {
      label: i18n.t("comparison.rows.bundle.label"),
      transle: i18n.t("comparison.rows.bundle.transle"),
      i18next: i18n.t("comparison.rows.bundle.i18next"),
      reactIntl: i18n.t("comparison.rows.bundle.reactIntl"),
    },
    {
      label: i18n.t("comparison.rows.deps.label"),
      transle: i18n.t("comparison.rows.deps.transle"),
      i18next: i18n.t("comparison.rows.deps.i18next"),
      reactIntl: i18n.t("comparison.rows.deps.reactIntl"),
    },
    {
      label: i18n.t("comparison.rows.params.label"),
      transle: i18n.t("comparison.rows.params.transle"),
      i18next: i18n.t("comparison.rows.params.i18next"),
      reactIntl: i18n.t("comparison.rows.params.reactIntl"),
    },
    {
      label: i18n.t("comparison.rows.lazy.label"),
      transle: i18n.t("comparison.rows.lazy.transle"),
      i18next: i18n.t("comparison.rows.lazy.i18next"),
      reactIntl: i18n.t("comparison.rows.lazy.reactIntl"),
    },
    {
      label: i18n.t("comparison.rows.ssr.label"),
      transle: i18n.t("comparison.rows.ssr.transle"),
      i18next: i18n.t("comparison.rows.ssr.i18next"),
      reactIntl: i18n.t("comparison.rows.ssr.reactIntl"),
    },
    {
      label: i18n.t("comparison.rows.setup.label"),
      transle: i18n.t("comparison.rows.setup.transle"),
      i18next: i18n.t("comparison.rows.setup.i18next"),
      reactIntl: i18n.t("comparison.rows.setup.reactIntl"),
    },
  ];

  const heroFeatures = [
    i18n.t("hero.badges.strict"),
    i18n.t("hero.badges.lazy"),
    i18n.t("hero.badges.plural"),
    i18n.t("hero.badges.ssr"),
    i18n.t("hero.badges.intl"),
  ];

  const activeCurrency =
    currencies.find((item) => item.code === demoCurrency) ?? currencies[0];
  const formattedCurrency = i18n.formatCurrency(
    activeCurrency.amount,
    activeCurrency.code,
  );
  const formattedCompactCurrency = i18n.formatCurrency(
    activeCurrency.amount,
    activeCurrency.code,
    { notation: "compact" },
  );
  const formattedDate = i18n.formatDate(demoDate, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
  const formattedRelative = i18n.formatRelativeTime(-2, "hour");
  const formattedList = i18n.formatList(["TS", "React", "SSR"]);
  const formattedLangName = i18n.formatDisplayName(locale);

  return (
    <div className="page-wrap">
      <div className="hero-bg-grid" aria-hidden="true" />

      <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
        <div className="header-inner">
          <div className="brand-cluster">
            <a className="site-brand" href="/">
              <span className="site-brand-mark">T</span>
              <span className="site-brand-text">transle</span>
            </a>
            <a
              className="version-pill"
              href="https://www.npmjs.com/package/@hnamhocit/transle"
              target="_blank"
              rel="noreferrer"
            >
              {packageVersion}
            </a>
          </div>

          <nav className="site-nav" aria-label="Primary">
            <a href="#playground">{i18n.t("topbar.nav.demo")}</a>
            <a href="#features">{i18n.t("topbar.nav.features")}</a>
            <a href="#compare">{i18n.t("topbar.nav.compare")}</a>
            <a href="#quickstart">{i18n.t("topbar.nav.quickstart")}</a>
            <a href="/benchmarks">{i18n.t("topbar.nav.benchmarks")}</a>
            <a href="#ai-skill">{i18n.t("topbar.nav.ai")}</a>
          </nav>

          <div className="locale-controls">
            <div
              className="locale-pills"
              role="group"
              aria-label={i18n.t("topbar.label")}
            >
              {locales.map((item) => {
                const isBtnLoading = loading && pendingLocale === item.code;
                return (
                  <button
                    key={item.code}
                    type="button"
                    className={`locale-pill${locale === item.code ? " is-active" : ""}${isBtnLoading ? " is-loading" : ""}`}
                    onClick={() => switchLocale(item.code)}
                    title={i18n.formatDisplayName(item.code)}
                  >
                    {item.short}
                  </button>
                );
              })}
            </div>

            <select
              className="locale-select-mobile"
              aria-label={i18n.t("topbar.label")}
              value={locale}
              onChange={(event) => switchLocale(event.target.value as LocaleCode)}
            >
              {locales.map((item) => (
                <option key={item.code} value={item.code}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </header>

      <main className="shell">
        <section className="hero">
          <div className="hero-copy">
            <div className="hero-top-pills hero-enter hero-enter-1">
              <p className="eyebrow">{i18n.t("hero.eyebrow")}</p>
              <div className="stat-pills">
                <span>2.26 KB gzip</span>
                <span>0 deps</span>
                <a
                  href="https://github.com/hnamhocit/transle"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub ↗
                </a>
              </div>
            </div>

            <h1 className="hero-enter hero-enter-2">{i18n.t("hero.title")}</h1>
            <p className="lede hero-enter hero-enter-3">{i18n.t("hero.lede")}</p>

            <ul className="hero-meta hero-enter hero-enter-3" aria-label="Core capabilities">
              {heroFeatures.map((item, idx) => (
                <li key={item}>
                  {idx > 0 && <span className="hero-meta-dot" aria-hidden="true" />}
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="install-bar hero-enter hero-enter-4">
              <code>
                <span className="tok-cmd">$</span> {installCommand}
              </code>
              <button
                className={`copy-button install-copy${copyState.install === "copied" ? " is-copied" : ""}`}
                type="button"
                onClick={() => handleCopy("install", installCommand)}
              >
                {renderCopyLabel("install")}
              </button>
            </div>

            <div className="cta-row hero-enter hero-enter-4">
              <a className="button primary" href="#quickstart">
                {i18n.t("hero.ctas.quickstart")}
              </a>
              <a className="button ghost" href="#playground">
                {i18n.t("hero.ctas.playground")}
              </a>
              <a className="button ghost" href="#ai-skill">
                {i18n.t("hero.ctas.prompt")}
              </a>
            </div>
          </div>

          <div className="hero-panel hero-enter hero-enter-3">
            <div className="panel-header">
              <div className="window-dots" aria-hidden="true">
                <span className="dot"></span>
                <span className="dot"></span>
                <span className="dot"></span>
              </div>
              <span className="panel-filename">i18n.ts</span>
              <span className="panel-pkg">{packageName}</span>
              <button
                className={`copy-button subtle${copyState.hero === "copied" ? " is-copied" : ""}`}
                type="button"
                onClick={() => handleCopy("hero", heroExample)}
              >
                {renderCopyLabel("hero")}
              </button>
            </div>
            <pre className="editor">
              <code dangerouslySetInnerHTML={{ __html: renderCode(heroExample) }} />
            </pre>
          </div>
        </section>

        <section className="section" id="playground">
          <InViewMotion className="card playground-card">
            <div className="playground-header">
              <div>
                <p className="eyebrow">{i18n.t("playground.eyebrow")}</p>
                <h2>{i18n.t("playground.title")}</h2>
                <p className="playground-sub">{i18n.t("playground.subtitle")}</p>
              </div>
              <div className="status-chip" data-loading={loading ? "true" : "false"}>
                <span className="status-dot" />
                <span>
                  {loading
                    ? i18n.t("playground.statusLoading", { locale })
                    : i18n.t("playground.statusLoaded", { locale })}
                </span>
              </div>
            </div>

            <div className="playground-grid">
              <div className="playground-controls">
                <div className="control-group">
                  <label className="control-label" htmlFor="demo-name">
                    {i18n.t("playground.nameLabel")}
                  </label>
                  <input
                    id="demo-name"
                    className="text-input"
                    type="text"
                    value={demoName}
                    onChange={(event) => setDemoName(event.target.value)}
                    placeholder="Nam"
                  />
                </div>

                <div className="control-group">
                  <span className="control-label">
                    {i18n.t("playground.countLabel")}
                  </span>
                  <div className="count-stepper">
                    <button
                      type="button"
                      className="stepper-btn"
                      onClick={() => setDemoCount((c) => Math.max(0, c - 1))}
                      aria-label="Decrease count"
                    >
                      −
                    </button>
                    {[0, 1, 2, 5].map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        className={`preset-btn${demoCount === preset ? " is-active" : ""}`}
                        onClick={() => setDemoCount(preset)}
                      >
                        {preset}
                      </button>
                    ))}
                    <button
                      type="button"
                      className="stepper-btn"
                      onClick={() => setDemoCount((c) => c + 1)}
                      aria-label="Increase count"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="control-group">
                  <span className="control-label">
                    {i18n.t("playground.currencyLabel")}
                  </span>
                  <div className="count-stepper">
                    {currencies.map((item) => (
                      <button
                        key={item.code}
                        type="button"
                        className={`preset-btn currency-btn${demoCurrency === item.code ? " is-active" : ""}`}
                        onClick={() => setDemoCurrency(item.code)}
                      >
                        {item.code}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="control-group">
                  <span className="control-label">{i18n.t("topbar.label")}</span>
                  <div className="playground-locales">
                    {locales.map((item) => {
                      const isBtnLoading = loading && pendingLocale === item.code;
                      return (
                        <button
                          key={item.code}
                          type="button"
                          className={`lang-chip${locale === item.code ? " is-active" : ""}${isBtnLoading ? " is-loading" : ""}`}
                          onClick={() => switchLocale(item.code)}
                        >
                          <span className="lang-chip-code">{item.short}</span>
                          <span>{item.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="playground-output">
                <div className="output-box">
                  <span className="output-label">
                    {i18n.t("playground.resultLabel")}
                  </span>
                  <p key={outputKey} className="output-text output-swap">
                    {i18n.t("playground.summary", {
                      name: demoName.trim() || "Nam",
                      count: demoCount,
                    })}
                  </p>
                  <div className="intl-preview">
                    <span className="output-label">
                      {i18n.t("playground.formatLabel")}
                    </span>
                    <div key={`${locale}-${demoCurrency}`} className="intl-values output-swap">
                      <span title="formatCurrency">{formattedCurrency}</span>
                      <span className="intl-sep">·</span>
                      <span title="formatCurrency (compact)">{formattedCompactCurrency}</span>
                      <span className="intl-sep">·</span>
                      <span title="formatDate (timeZone: UTC)">{formattedDate}</span>
                    </div>
                    <div key={`extra-${locale}`} className="intl-values intl-values-sub output-swap">
                      <span title="formatRelativeTime">{formattedRelative}</span>
                      <span className="intl-sep">·</span>
                      <span title="formatList">{formattedList}</span>
                      <span className="intl-sep">·</span>
                      <span title="formatDisplayName">{formattedLangName}</span>
                    </div>
                  </div>
                </div>

                <div className="output-code">
                  <span className="output-label">
                    {i18n.t("playground.codeLabel")}
                  </span>
                  <pre className="editor compact">
                    <code
                      dangerouslySetInnerHTML={{
                        __html: renderCode(liveCodeSnippet),
                      }}
                    />
                  </pre>
                </div>
              </div>
            </div>
          </InViewMotion>
        </section>

        <section className="section" id="features">
          <div className="features-top">
            <InViewMotion className="card feature-intro">
              <p className="eyebrow">{i18n.t("reasons.eyebrow")}</p>
              <h2>{i18n.t("reasons.title")}</h2>
              <p>{i18n.t("reasons.lede")}</p>
            </InViewMotion>

            <InViewMotion className="card stat-card" delay={0.05}>
              <span className="metric-value">{i18n.t("reasons.stat.value")}</span>
              <h3>{i18n.t("reasons.stat.title")}</h3>
              <p>{i18n.t("reasons.stat.body")}</p>
            </InViewMotion>
          </div>

          <div className="features-grid">
            {featureCards.map((card, index) => (
              <InViewMotion
                key={card.badge}
                className="card feature-card"
                delay={index * 0.035}
              >
                <span className="feature-icon">
                  <FeatureIcon kind={card.badge} />
                </span>
                <h3>{card.title}</h3>
                <p>{card.body}</p>
              </InViewMotion>
            ))}
          </div>
        </section>

        <section className="section" id="compare">
          <div className="section-heading">
            <p className="eyebrow">{i18n.t("comparison.eyebrow")}</p>
            <h2>{i18n.t("comparison.title")}</h2>
            <p className="section-sub">{i18n.t("comparison.subtitle")}</p>
          </div>

          <InViewMotion className="card table-card">
            <div className="table-scroll-wrap">
              <div className="table-scroll">
                <table className="compare-table">
                  <thead>
                    <tr>
                      <th>{i18n.t("comparison.colFeature")}</th>
                      <th className="col-highlight">transle</th>
                      <th>i18next</th>
                      <th>react-intl</th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparisonRows.map((row) => (
                      <tr key={row.label}>
                        <td className="row-label">{row.label}</td>
                        <td className="col-highlight">{row.transle}</td>
                        <td>{row.i18next}</td>
                        <td>{row.reactIntl}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </InViewMotion>
          <p className="bench-link-row">
            <a href="/benchmarks" className="bench-link">
              {i18n.t("comparison.viewBenchmarks")}
            </a>
          </p>
        </section>

        <section className="section" id="quickstart">
          <div className="section-heading">
            <p className="eyebrow">{i18n.t("quickstart.eyebrow")}</p>
            <h2>{i18n.t("quickstart.title")}</h2>
          </div>

          <InViewMotion className="card quickstart-card">
            <div className="quickstart-bar">
              <div className="tab-list" role="tablist" ref={tabListRef}>
                <span
                  className="tab-indicator"
                  aria-hidden="true"
                  style={{
                    transform: `translateX(${indicatorStyle.left}px)`,
                    width: `${indicatorStyle.width}px`,
                  }}
                />
                {(
                  [
                    ["lazy", i18n.t("quickstart.tabs.lazy")],
                    ["react", i18n.t("quickstart.tabs.react")],
                    ["plural", i18n.t("quickstart.tabs.plural")],
                  ] as const
                ).map(([tabId, label]) => (
                  <button
                    key={tabId}
                    ref={(el) => {
                      tabRefs.current[tabId] = el;
                    }}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tabId}
                    className={`tab-btn${activeTab === tabId ? " is-active" : ""}`}
                    onClick={() => setActiveTab(tabId)}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="quickstart-actions">
                <span className="panel-filename">{quickstartFile}</span>
                <button
                  className={`copy-button subtle${copyState.quickstart === "copied" ? " is-copied" : ""}`}
                  type="button"
                  onClick={() => handleCopy("quickstart", quickstartCode)}
                >
                  {renderCopyLabel("quickstart")}
                </button>
              </div>
            </div>

            <pre className="editor">
              <code
                dangerouslySetInnerHTML={{
                  __html: renderCode(quickstartCode),
                }}
              />
            </pre>
          </InViewMotion>
        </section>

        <section className="section" id="ai-skill">
          <div className="section-heading">
            <p className="eyebrow">{i18n.t("aiPrompt.eyebrow")}</p>
            <h2>{i18n.t("aiPrompt.title")}</h2>
            <p className="section-sub">{i18n.t("aiPrompt.subtitle")}</p>
          </div>

          <InViewMotion className="card prompt-card">
            <div className="quickstart-bar">
              <span className="panel-filename">{i18n.t("aiPrompt.label")}</span>
              <button
                className={`copy-button${copyState.prompt === "copied" ? " is-copied" : ""}`}
                type="button"
                onClick={() => handleCopy("prompt", aiSkillPrompt)}
              >
                {renderCopyLabel("prompt")}
              </button>
            </div>
            <div className="prompt-body">{renderPromptMarkdown(aiSkillPrompt)}</div>
          </InViewMotion>
        </section>

        <footer className="site-footer">
          <p>
            {i18n.t("footer.note")} · <code>{packageVersion}</code>
          </p>
          <div className="footer-links">
            <a
              href="https://www.npmjs.com/package/@hnamhocit/transle"
              target="_blank"
              rel="noreferrer"
            >
              npm
            </a>
            <a
              href="https://github.com/hnamhocit/transle"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
          </div>
        </footer>
      </main>
    </div>
  );
}
