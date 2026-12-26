import { useEffect, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import results from "../data/benchmarkResults.json";

const fmtKB = (bytes: number) => `${(bytes / 1024).toFixed(2)} KB`;
const fmtOps = (ops: number) =>
  ops >= 1_000_000
    ? `${(ops / 1_000_000).toFixed(2)}M`
    : ops >= 1_000
      ? `${Math.round(ops / 1_000).toLocaleString("en-US")}K`
      : String(ops);

const reproduceCmd = `git clone https://github.com/hnamhocit/transle.git
cd transle/benchmarks && npm install
cd .. && npm run bench`;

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

type BarItem = {
  name: string;
  sub?: string;
  gzipBytes: number;
  rawBytes: number;
  highlight?: boolean;
};

type BundleDatum = BarItem & {
  label: string;
  gzipKB: number;
  rawKB: number;
};

function BundleTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: Array<{ payload: BundleDatum }>;
}) {
  if (!active || !payload?.length) return null;
  const item = payload[0].payload;
  return (
    <div className="bench-tooltip">
      <div className="bench-tooltip-title">
        {item.name} {item.sub ? <span>{item.sub}</span> : null}
      </div>
      <div className="bench-tooltip-row">
        <span>Gzip</span>
        <strong>
          {item.gzipKB.toFixed(2)} KB ({item.gzipBytes.toLocaleString("en-US")} B)
        </strong>
      </div>
      <div className="bench-tooltip-row">
        <span>Raw</span>
        <span>
          {item.rawKB.toFixed(2)} KB ({item.rawBytes.toLocaleString("en-US")} B)
        </span>
      </div>
    </div>
  );
}

function OpsTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{ name?: string; value?: number; color?: string }>;
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bench-tooltip">
      <div className="bench-tooltip-title">{label}</div>
      {payload.map((entry) => (
        <div key={entry.name} className="bench-tooltip-row">
          <span className="bench-tooltip-legend">
            <span
              className="bench-tooltip-swatch"
              style={{ background: entry.color }}
            />
            {entry.name}
          </span>
          <strong>
            {typeof entry.value === "number"
              ? `${entry.value.toLocaleString("en-US")} ops/s`
              : "—"}
          </strong>
        </div>
      ))}
    </div>
  );
}

function BundleChart({ title, items }: { title: string; items: BarItem[] }) {
  const data: BundleDatum[] = items.map((item) => ({
    ...item,
    label: item.name.replace("@hnamhocit/", ""),
    gzipKB: Number((item.gzipBytes / 1024).toFixed(2)),
    rawKB: Number((item.rawBytes / 1024).toFixed(2)),
  }));

  return (
    <div className="bench-chart-card card">
      <div className="bench-chart-head">
        <h3>{title}</h3>
        <span className="bench-unit">KB (gzip)</span>
      </div>
      <div className="bench-chart-canvas">
        <ResponsiveContainer width="100%" height={240}>
          <BarChart
            data={data}
            layout="vertical"
            margin={{ top: 8, right: 24, left: 8, bottom: 8 }}
            barCategoryGap="28%"
          >
            <CartesianGrid stroke="#ececec" strokeDasharray="3 3" horizontal={false} />
            <XAxis
              type="number"
              tick={{ fill: "#666666", fontSize: 12 }}
              axisLine={{ stroke: "#e5e5e5" }}
              tickLine={false}
              unit=" KB"
            />
            <YAxis
              type="category"
              dataKey="label"
              width={136}
              tick={{ fill: "#171717", fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              cursor={{ fill: "rgba(0,0,0,0.035)" }}
              content={<BundleTooltip />}
            />
            <Bar dataKey="gzipKB" name="Gzip size" radius={[0, 6, 6, 0]} maxBarSize={32}>
              {data.map((entry, idx) => (
                <Cell
                  key={entry.name}
                  fill={entry.highlight ? "#111111" : idx === 1 ? "#737373" : "#b8b8b8"}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default function BenchmarksPage() {
  const [scrolled, setScrolled] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 12);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(reproduceCmd);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  }

  const { meta, bundle, dependencies, runtime } = results;
  const runDate = new Date(meta.generatedAt).toISOString().slice(0, 10);
  const cacheSpeedup = (
    runtime.currencyFormatting.transle.opsPerSec /
    runtime.currencyFormatting.uncachedIntl.opsPerSec
  ).toFixed(1);

  const coreBars: BarItem[] = [
    {
      name: "@hnamhocit/transle",
      sub: `v${meta.versions.transle}`,
      ...bundle.core.transle,
      highlight: true,
    },
    {
      name: "i18next",
      sub: `v${meta.versions.i18next}`,
      ...bundle.core.i18next,
    },
    {
      name: "@formatjs/intl",
      sub: `v${meta.versions.formatjsIntl}`,
      ...bundle.core.formatjsIntl,
    },
  ];

  const reactBars: BarItem[] = [
    {
      name: "@hnamhocit/transle/react",
      sub: `v${meta.versions.transle}`,
      ...bundle.react.transle,
      highlight: true,
    },
    {
      name: "i18next + react-i18next",
      sub: `v${meta.versions.reactI18next}`,
      ...bundle.react.i18next,
    },
    {
      name: "react-intl",
      sub: `v${meta.versions.reactIntl}`,
      ...bundle.react.reactIntl,
    },
  ];

  const throughputRows = [
    {
      scenario: "Static key lookup",
      keyNote: `t("nav.home")`,
      transle: runtime.staticLookup.transle,
      i18next: runtime.staticLookup.i18next,
      reactIntl: runtime.staticLookup.reactIntl,
    },
    {
      scenario: "Interpolation",
      keyNote: `t("greet", { name, app })`,
      transle: runtime.interpolation.transle,
      i18next: runtime.interpolation.i18next,
      reactIntl: runtime.interpolation.reactIntl,
    },
    {
      scenario: "Pluralization (0, 1, 2, 5)",
      keyNote: `t("items", { count })`,
      transle: runtime.pluralization.transle,
      i18next: runtime.pluralization.i18next,
      reactIntl: runtime.pluralization.reactIntl,
    },
  ];

  const throughputData = throughputRows.map((row) => ({
    scenario: row.scenario,
    [`transle v${meta.versions.transle}`]: row.transle.opsPerSec,
    [`i18next v${meta.versions.i18next}`]: row.i18next.opsPerSec,
    [`@formatjs/intl v${meta.versions.formatjsIntl}`]: row.reactIntl.opsPerSec,
  }));

  const currencyChartData = [
    {
      name: "transle (cached)",
      opsPerSec: runtime.currencyFormatting.transle.opsPerSec,
      highlight: true,
    },
    {
      name: "@formatjs/intl (cached)",
      opsPerSec: runtime.currencyFormatting.reactIntl.opsPerSec,
    },
    {
      name: "raw Intl (uncached)",
      opsPerSec: runtime.currencyFormatting.uncachedIntl.opsPerSec,
    },
  ];

  return (
    <div className="page-wrap">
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
              v{meta.versions.transle}
            </a>
          </div>

          <nav className="site-nav" aria-label="Primary">
            <a href="/#playground">Demo</a>
            <a href="/#features">Features</a>
            <a href="/#compare">Compare</a>
            <a href="/#quickstart">Quickstart</a>
            <a href="/benchmarks" className="is-current">
              Benchmarks
            </a>
          </nav>

          <a className="button ghost bench-back-btn" href="/">
            ← Home
          </a>
        </div>
      </header>

      <main className="shell bench-shell">
        <section className="bench-hero">
          <p className="eyebrow">Reproducible benchmarks · {runDate}</p>
          <h1>Measured size &amp; speed, straight from results.json</h1>
          <p className="lede">
            Every number on this page is generated directly by{" "}
            <code className="prompt-inline-code">benchmarks/run.mjs</code> using{" "}
            <code className="prompt-inline-code">esbuild</code>, Node{" "}
            <code className="prompt-inline-code">zlib.gzipSync</code>, and{" "}
            <code className="prompt-inline-code">performance.now()</code>. No
            hand-picked estimates.
          </p>
        </section>

        <section className="bench-summary-grid" aria-label="Benchmark summary">
          <div className="card bench-stat-card">
            <span className="control-label">Core bundle (gzip)</span>
            <strong className="bench-stat-value">
              {fmtKB(bundle.core.transle.gzipBytes)}
            </strong>
            <p>
              vs {fmtKB(bundle.core.i18next.gzipBytes)} i18next ·{" "}
              {fmtKB(bundle.core.formatjsIntl.gzipBytes)} @formatjs/intl
            </p>
          </div>
          <div className="card bench-stat-card">
            <span className="control-label">Static lookup throughput</span>
            <strong className="bench-stat-value">
              {fmtOps(runtime.staticLookup.transle.opsPerSec)}/s
            </strong>
            <p>
              {runtime.staticLookup.transle.msPer100k} ms per 100k calls (median
              of {runtime.staticLookup.transle.runs} runs)
            </p>
          </div>
          <div className="card bench-stat-card">
            <span className="control-label">Runtime dependencies</span>
            <strong className="bench-stat-value">
              {dependencies.transle.coreTransitive}
            </strong>
            <p>
              vs {dependencies.i18next.reactTransitive} i18next+react ·{" "}
              {dependencies.reactIntl.reactTransitive} react-intl (transitive)
            </p>
          </div>
          <div className="card bench-stat-card">
            <span className="control-label">Intl cache speedup</span>
            <strong className="bench-stat-value">{cacheSpeedup}×</strong>
            <p>
              Cached formatCurrency vs creating{" "}
              <code>new Intl.NumberFormat()</code> each call
            </p>
          </div>
        </section>

        <section className="section">
          <div className="section-heading">
            <p className="eyebrow">Bundle size</p>
            <h2>Minified &amp; gzipped payload</h2>
            <p className="section-sub">
              Bundled with <code>{meta.methodology.bundler}</code> on identical
              minimal entry files using translation, interpolation, pluralization,
              and currency formatting.
            </p>
          </div>
          <div className="bench-charts-grid">
            <BundleChart title="Core entry (framework-free)" items={coreBars} />
            <BundleChart
              title="React entry (react externalized)"
              items={reactBars}
            />
          </div>
        </section>

        <section className="section">
          <div className="section-heading">
            <p className="eyebrow">Runtime throughput</p>
            <h2>Operations per second &amp; latency</h2>
            <p className="section-sub">{meta.methodology.runtime}</p>
          </div>

          <div className="bench-charts-grid bench-runtime-charts">
            <div className="bench-chart-card card">
              <div className="bench-chart-head">
                <h3>Lookup, interpolation &amp; pluralization</h3>
                <span className="bench-unit">ops/s (higher is better)</span>
              </div>
              <div className="bench-chart-canvas">
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart
                    data={throughputData}
                    margin={{ top: 8, right: 16, left: 8, bottom: 8 }}
                    barGap={4}
                  >
                    <CartesianGrid stroke="#ececec" strokeDasharray="3 3" vertical={false} />
                    <XAxis
                      dataKey="scenario"
                      tick={{ fill: "#171717", fontSize: 12 }}
                      axisLine={{ stroke: "#e5e5e5" }}
                      tickLine={false}
                    />
                    <YAxis
                      tickFormatter={(v: number) => fmtOps(v)}
                      tick={{ fill: "#666666", fontSize: 12 }}
                      axisLine={false}
                      tickLine={false}
                      width={56}
                    />
                    <Tooltip
                      cursor={{ fill: "rgba(0,0,0,0.035)" }}
                      content={<OpsTooltip />}
                    />
                    <Legend wrapperStyle={{ fontSize: 12, paddingTop: 8 }} />
                    <Bar
                      dataKey={`transle v${meta.versions.transle}`}
                      fill="#111111"
                      radius={[4, 4, 0, 0]}
                    />
                    <Bar
                      dataKey={`i18next v${meta.versions.i18next}`}
                      fill="#737373"
                      radius={[4, 4, 0, 0]}
                    />
                    <Bar
                      dataKey={`@formatjs/intl v${meta.versions.formatjsIntl}`}
                      fill="#b8b8b8"
                      radius={[4, 4, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bench-chart-card card">
              <div className="bench-chart-head">
                <h3>Currency formatting (VND)</h3>
                <span className="bench-unit">ops/s (higher is better)</span>
              </div>
              <div className="bench-chart-canvas">
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart
                    data={currencyChartData}
                    margin={{ top: 8, right: 16, left: 8, bottom: 8 }}
                    barCategoryGap="28%"
                  >
                    <CartesianGrid stroke="#ececec" strokeDasharray="3 3" vertical={false} />
                    <XAxis
                      dataKey="name"
                      tick={{ fill: "#171717", fontSize: 12 }}
                      axisLine={{ stroke: "#e5e5e5" }}
                      tickLine={false}
                    />
                    <YAxis
                      tickFormatter={(v: number) => fmtOps(v)}
                      tick={{ fill: "#666666", fontSize: 12 }}
                      axisLine={false}
                      tickLine={false}
                      width={56}
                    />
                    <Tooltip
                      cursor={{ fill: "rgba(0,0,0,0.035)" }}
                      content={<OpsTooltip />}
                    />
                    <Bar dataKey="opsPerSec" name="Throughput" radius={[4, 4, 0, 0]} maxBarSize={56}>
                      {currencyChartData.map((entry, idx) => (
                        <Cell
                          key={entry.name}
                          fill={entry.highlight ? "#111111" : idx === 1 ? "#737373" : "#b8b8b8"}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          <div className="card table-card">
            <div className="table-scroll-wrap">
              <div className="table-scroll">
                <table className="compare-table bench-table">
                  <thead>
                    <tr>
                      <th>Scenario</th>
                      <th className="col-highlight">
                        transle v{meta.versions.transle}
                      </th>
                      <th>i18next v{meta.versions.i18next}</th>
                      <th>@formatjs/intl v{meta.versions.formatjsIntl}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {throughputRows.map((row) => (
                      <tr key={row.scenario}>
                        <td className="row-label">
                          <div>{row.scenario}</div>
                          <code className="bench-cell-code">{row.keyNote}</code>
                        </td>
                        <td className="col-highlight">
                          <div>{fmtOps(row.transle.opsPerSec)} ops/s</div>
                          <span className="bench-cell-sub">
                            {row.transle.msPer100k} ms / 100k
                          </span>
                        </td>
                        <td>
                          <div>{fmtOps(row.i18next.opsPerSec)} ops/s</div>
                          <span className="bench-cell-sub">
                            {row.i18next.msPer100k} ms / 100k
                          </span>
                        </td>
                        <td>
                          <div>{fmtOps(row.reactIntl.opsPerSec)} ops/s</div>
                          <span className="bench-cell-sub">
                            {row.reactIntl.msPer100k} ms / 100k
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="card table-card bench-currency-table">
            <div className="table-scroll-wrap">
              <div className="table-scroll">
                <table className="compare-table bench-table">
                  <thead>
                    <tr>
                      <th>Currency formatting (16 alternating amounts, VND)</th>
                      <th>Throughput</th>
                      <th>Latency / 100k</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="row-label col-highlight">
                        transle <code>formatCurrency</code> (cached)
                      </td>
                      <td className="col-highlight">
                        {fmtOps(runtime.currencyFormatting.transle.opsPerSec)} ops/s
                      </td>
                      <td className="col-highlight">
                        {runtime.currencyFormatting.transle.msPer100k} ms
                      </td>
                    </tr>
                    <tr>
                      <td className="row-label">
                        @formatjs/intl <code>formatNumber</code> (cached)
                      </td>
                      <td>
                        {fmtOps(runtime.currencyFormatting.reactIntl.opsPerSec)} ops/s
                      </td>
                      <td>{runtime.currencyFormatting.reactIntl.msPer100k} ms</td>
                    </tr>
                    <tr>
                      <td className="row-label">
                        Raw <code>new Intl.NumberFormat()</code> (uncached)
                      </td>
                      <td>
                        {fmtOps(runtime.currencyFormatting.uncachedIntl.opsPerSec)} ops/s
                      </td>
                      <td>
                        {runtime.currencyFormatting.uncachedIntl.msPer100k} ms
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="section-heading">
            <p className="eyebrow">Methodology &amp; trade-offs</p>
            <h2>Environment and honest context</h2>
          </div>

          <div className="bench-meta-grid">
            <div className="card bench-meta-card">
              <h3>Test environment</h3>
              <dl className="bench-dl">
                <div>
                  <dt>Date</dt>
                  <dd>{runDate}</dd>
                </div>
                <div>
                  <dt>Node.js</dt>
                  <dd>{meta.node}</dd>
                </div>
                <div>
                  <dt>OS / Arch</dt>
                  <dd>{meta.platform}</dd>
                </div>
                <div>
                  <dt>CPU</dt>
                  <dd>
                    {meta.cpu} ({meta.cores} cores)
                  </dd>
                </div>
                <div>
                  <dt>Packages</dt>
                  <dd>
                    transle {meta.versions.transle} · i18next{" "}
                    {meta.versions.i18next} · react-i18next{" "}
                    {meta.versions.reactI18next} · @formatjs/intl{" "}
                    {meta.versions.formatjsIntl} · react-intl{" "}
                    {meta.versions.reactIntl}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="card bench-meta-card">
              <h3>Fair trade-off notes</h3>
              <ul className="bench-tradeoffs">
                <li>
                  <strong>i18next</strong> is larger and slower per lookup
                  because it ships full namespace resolution, context suffixes,
                  nesting, post-processors, event hooks, and a mature plugin
                  ecosystem (HTTP backends, extraction CLIs, CMS integrations).
                </li>
                <li>
                  <strong>react-intl / FormatJS</strong> parses the complete ICU
                  MessageFormat spec (select, selectordinal, rich text tags,
                  number/date skeletons) and offers build-time message extraction
                  and AST compilation.
                </li>
                <li>
                  <strong>transle</strong> stays small and fast by targeting the
                  common 90%: strict TypeScript keys/params, lightweight{" "}
                  <code>plural</code>, async loaders, SSR-safe persist, and cached{" "}
                  <code>Intl</code> helpers — intentionally skipping full ICU
                  select/rich-text ASTs and plugin pipelines.
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="section-heading">
            <p className="eyebrow">Reproduce locally</p>
            <h2>Run the benchmark script yourself</h2>
          </div>

          <div className="card quickstart-card">
            <div className="quickstart-bar">
              <span className="panel-filename">terminal</span>
              <button
                className={`copy-button${copied ? " is-copied" : ""}`}
                type="button"
                onClick={handleCopy}
              >
                {copied ? <CheckIcon /> : <CopyIcon />}
                <span>{copied ? "Copied" : "Copy"}</span>
              </button>
            </div>
            <pre className="editor compact">
              <code>
                {reproduceCmd.split("\n").map((line, i) => (
                  <span key={line} className="code-line">
                    <span className="line-no">{i + 1}</span>
                    <span className="line-code">{line}</span>
                  </span>
                ))}
              </code>
            </pre>
          </div>
        </section>

        <footer className="site-footer">
          <p>
            Built with @hnamhocit/transle · <code>v{meta.versions.transle}</code>
          </p>
          <div className="footer-links">
            <a href="/">Home</a>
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
