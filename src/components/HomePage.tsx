import { createI18n } from "@hnamhocit/transle/react";
import { defineMessages } from "@hnamhocit/transle";
import { startTransition, useState } from "react";
import InViewMotion from "./InViewMotion";
import en from "../examples/locales/en";

const packageName = "@hnamhocit/transle";
const packageVersion = "v0.1.0";
const installCommand = "npm install @hnamhocit/transle";
const demoDate = new Date("2026-12-25T10:00:00Z");

const heroExample = `import { createI18n } from "@hnamhocit/transle/react";
import en from "./locales/en";

export const useI18n = createI18n({
  defaultLocale: "en",
  fallbackLocale: "en",
  persist: true, // SSR-safe: hydrates in useEffect
  detectBrowserLocale: true,
  messages: { en },
  loaders: {
    vi: () => import("./locales/vi"),
    ja: () => import("./locales/ja"),
  },
});

// Compile-time check on key + { name, count }!
useI18n.t("inbox.summary", { name: "Nam", count: 2 });`;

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

const i18n = createI18n({ defaultLocale: "en", messages: { en, vi } });
i18n.t("inbox.summary", { name: "Nam", count: 4 }); // "Nam has 4 messages"
i18n.formatNumber(1299000);                         // "1,299,000"`;

const aiSkillPrompt = `You are implementing i18n with @hnamhocit/transle.

Rules:
- Use "@hnamhocit/transle" for vanilla JS/TS and "@hnamhocit/transle/react" for React.
- Keep defaultLocale in \`messages: { en }\` and lazy-load other locales via \`loaders: { vi: () => import("./locales/vi") }\`.
- Use \`defineLocale(...)\` for the default locale and \`createLocale<typeof en>()(...)\` for secondary locales to enforce key parity.
- Use ICU-style plural syntax: \`{count, plural, =0 {none} one {# item} other {# items}}\` and \`{{var}}\` for literal braces.
- Use \`i18n.formatNumber(...)\` and \`i18n.formatDate(...)\` for locale-aware formatting.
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
          /\b(createI18n|defineMessages|defineLocale|createLocale|setLocale|isLoading|formatNumber|formatDate)\b/gu,
          "tok-fn",
        );
        wrap(
          /\b(defaultLocale|fallbackLocale|persist|detectBrowserLocale|messages|loaders|name|count)\b/gu,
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

export default function HomePage() {
  const i18n = useSiteI18n();
  const [copyState, setCopyState] = useState<Partial<Record<CopyKey, string>>>({});
  const [activeTab, setActiveTab] = useState<QuickstartTab>("lazy");
  const [demoName, setDemoName] = useState("Nam");
  const [demoCount, setDemoCount] = useState(2);

  const locale = i18n.getLocale() as LocaleCode;
  const loading = i18n.isLoading();
  const copyIdle = i18n.t("copy.idle");

  function switchLocale(nextLocale: LocaleCode) {
    startTransition(() => {
      void i18n.setLocale(nextLocale);
    });
  }

  async function handleCopy(key: CopyKey, text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopyState((current) => ({ ...current, [key]: i18n.t("copy.success") }));
    } catch {
      setCopyState((current) => ({ ...current, [key]: i18n.t("copy.failed") }));
    }
    window.setTimeout(() => {
      setCopyState((current) => ({ ...current, [key]: undefined }));
    }, 1400);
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

  const featureCards = [
    {
      badge: "TS",
      title: i18n.t("reasons.cards.strict.title"),
      body: i18n.t("reasons.cards.strict.body"),
    },
    {
      badge: "ASYNC",
      title: i18n.t("reasons.cards.lazy.title"),
      body: i18n.t("reasons.cards.lazy.body"),
    },
    {
      badge: "SSR",
      title: i18n.t("reasons.cards.ssr.title"),
      body: i18n.t("reasons.cards.ssr.body"),
    },
    {
      badge: "INTL",
      title: i18n.t("reasons.cards.plural.title"),
      body: i18n.t("reasons.cards.plural.body"),
    },
    {
      badge: "PARITY",
      title: i18n.t("reasons.cards.mental.title"),
      body: i18n.t("reasons.cards.mental.body"),
    },
    {
      badge: "SCALE",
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

  const formattedNumber = i18n.formatNumber(1299500.75, {
    maximumFractionDigits: 2,
  });
  const formattedDate = i18n.formatDate(demoDate, {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });

  return (
    <div className="page-wrap">
      <header className="site-header">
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
            <a href="#ai-skill">{i18n.t("topbar.nav.ai")}</a>
          </nav>

          <div className="locale-controls">
            <div
              className="locale-pills"
              role="group"
              aria-label={i18n.t("topbar.label")}
            >
              {locales.map((item) => (
                <button
                  key={item.code}
                  type="button"
                  className={`locale-pill${locale === item.code ? " is-active" : ""}`}
                  onClick={() => switchLocale(item.code)}
                  title={item.label}
                >
                  {item.short}
                </button>
              ))}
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
          <InViewMotion className="hero-copy">
            <div className="hero-top-pills">
              <p className="eyebrow">{i18n.t("hero.eyebrow")}</p>
              <div className="stat-pills">
                <span>~2 KB gzip</span>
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
            <h1>{i18n.t("hero.title")}</h1>
            <p className="lede">{i18n.t("hero.lede")}</p>

            <div className="hero-meta">
              <span>{i18n.t("hero.badges.strict")}</span>
              <span>{i18n.t("hero.badges.lazy")}</span>
              <span>{i18n.t("hero.badges.plural")}</span>
              <span>{i18n.t("hero.badges.ssr")}</span>
              <span>{i18n.t("hero.badges.intl")}</span>
            </div>

            <div className="install-bar">
              <code>
                <span className="tok-cmd">$</span> {installCommand}
              </code>
              <button
                className="copy-button"
                type="button"
                onClick={() => handleCopy("install", installCommand)}
              >
                {copyState.install ?? copyIdle}
              </button>
            </div>

            <div className="cta-row">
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
          </InViewMotion>

          <InViewMotion className="hero-panel" delay={0.08}>
            <div className="panel-header">
              <div className="window-dots" aria-hidden="true">
                <span className="dot"></span>
                <span className="dot"></span>
                <span className="dot"></span>
              </div>
              <span className="panel-filename">i18n.ts</span>
              <span className="panel-pkg">{packageName}</span>
              <button
                className="copy-button subtle"
                type="button"
                onClick={() => handleCopy("hero", heroExample)}
              >
                {copyState.hero ?? copyIdle}
              </button>
            </div>
            <pre className="editor">
              <code dangerouslySetInnerHTML={{ __html: renderCode(heroExample) }} />
            </pre>
          </InViewMotion>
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
                  <span className="control-label">{i18n.t("topbar.label")}</span>
                  <div className="playground-locales">
                    {locales.map((item) => (
                      <button
                        key={item.code}
                        type="button"
                        className={`lang-chip${locale === item.code ? " is-active" : ""}`}
                        onClick={() => switchLocale(item.code)}
                      >
                        <span className="lang-chip-code">{item.short}</span>
                        <span>{item.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="playground-output">
                <div className="output-box">
                  <span className="output-label">
                    {i18n.t("playground.resultLabel")}
                  </span>
                  <p className="output-text">
                    {i18n.t("playground.summary", {
                      name: demoName.trim() || "Nam",
                      count: demoCount,
                    })}
                  </p>
                  <div className="intl-preview">
                    <span className="output-label">
                      {i18n.t("playground.formatLabel")}
                    </span>
                    <div className="intl-values">
                      <span>{formattedNumber}</span>
                      <span>·</span>
                      <span>{formattedDate}</span>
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

            <InViewMotion className="card stat-card" delay={0.06}>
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
                delay={index * 0.04}
              >
                <span className="feature-badge">{card.badge}</span>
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
          </InViewMotion>
        </section>

        <section className="section" id="quickstart">
          <div className="section-heading">
            <p className="eyebrow">{i18n.t("quickstart.eyebrow")}</p>
            <h2>{i18n.t("quickstart.title")}</h2>
          </div>

          <InViewMotion className="card quickstart-card">
            <div className="quickstart-bar">
              <div className="tab-list" role="tablist">
                {(
                  [
                    ["lazy", i18n.t("quickstart.tabs.lazy")],
                    ["react", i18n.t("quickstart.tabs.react")],
                    ["plural", i18n.t("quickstart.tabs.plural")],
                  ] as const
                ).map(([tabId, label]) => (
                  <button
                    key={tabId}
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
                  className="copy-button"
                  type="button"
                  onClick={() => handleCopy("quickstart", quickstartCode)}
                >
                  {copyState.quickstart ?? copyIdle}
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

          <InViewMotion className="card quickstart-card">
            <div className="quickstart-bar">
              <span className="panel-filename">{i18n.t("aiPrompt.label")}</span>
              <button
                className="copy-button"
                type="button"
                onClick={() => handleCopy("prompt", aiSkillPrompt)}
              >
                {copyState.prompt ?? copyIdle}
              </button>
            </div>
            <pre className="editor">
              <code
                dangerouslySetInnerHTML={{
                  __html: renderCode(aiSkillPrompt, "txt"),
                }}
              />
            </pre>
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
