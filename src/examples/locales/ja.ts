import { createLocale } from "@hnamhocit/transle";
import type en from "./en";

export default createLocale<typeof en>()({
  topbar: {
    label: "言語",
    loading: "言語を読み込み中...",
    nav: {
      demo: "デモ",
      features: "機能",
      compare: "比較",
      quickstart: "導入",
      benchmarks: "ベンチマーク",
      ai: "AI",
    },
  },
  hero: {
    eyebrow: "Strict TypeScript i18n · 依存ゼロ",
    title: "実行前にバグを防ぐ、超軽量な型付き i18n",
    lede:
      "コンパイル時のキー・変数チェック、複数形処理、非同期ローダー、キャッシュ済み Intl ヘルパー、SSR 安全な persist を 2.26 KB gzip で提供します。",
    badges: {
      strict: "厳密な変数型",
      lazy: "非同期ローダー",
      plural: "複数形サポート",
      ssr: "SSR 安全 persist",
      intl: "Intl フォーマッター",
    },
    ctas: {
      quickstart: "はじめる",
      playground: "ライブデモ",
      prompt: "AI プロンプト",
    },
  },
  playground: {
    eyebrow: "ライブデモ",
    title: "遅延読み込み・複数形・Intl フォーマットを体験",
    subtitle:
      "このページ自体が @hnamhocit/transle で動いています。初期バンドルには英語のみを含め、言語切替時に各 locale チャンクを動的読み込みします。",
    nameLabel: "name パラメータ",
    countLabel: "count パラメータ (複数形)",
    resultLabel: "出力結果",
    formatLabel: "ライブ Intl ヘルパー (キャッシュ済)",
    currencyLabel: "通貨 (locale と分離)",
    codeLabel: "型チェック済み呼び出し",
    summary:
      "{name} さんの未読通知は {count, plural, =0 {ありません} other {# 件です}}",
    statusLoaded: "現在の locale: {locale} · SSR 安全 persist 有効",
    statusLoading: "{locale} チャンクを読み込み中...",
  },
  reasons: {
    eyebrow: "選ばれる理由",
    title: "本番に必要な機能だけを、軽快に",
    lede:
      "一般的な i18n スタックは設定とランタイムが重くなりがちです。transle は API を小さく保ちながら厳格な TypeScript の安全性を届けます。",
    stat: {
      value: "0",
      title: "ランタイム依存",
      body: "プラグインの迷宮も巨大な設定も不要。純粋な TypeScript と標準 Intl API だけで動作します。",
    },
    cards: {
      strict: {
        title: "厳密な補間パラメータ型",
        body: "{{name}} や {{count}} をコンパイル時に自動抽出。指定漏れや型違いをエディタ上で即座に検知します。",
      },
      lazy: {
        title: "非同期 lazy ローダー",
        body: "defaultLocale のみを初期バンドルに含め、他の言語は切り替え時に動的 import できます。",
      },
      ssr: {
        title: "SSR・ハイドレーション安全",
        body: "サーバーと初回ハイドレーションでは常に defaultLocale を描画し、useEffect で安全に localStorage やブラウザ言語を復元します。",
      },
      plural: {
        title: "複数形 & キャッシュ済み Intl",
        body: "Intl.PluralRules (=0, =1) に加え、formatNumber / formatCurrency / formatDate / formatRelativeTime / formatList / formatDisplayName を内蔵。",
      },
      mental: {
        title: "言語間のキー整合性チェック",
        body: "createLocale<typeof en>() により、他言語ファイルで翻訳キーが欠けていればコンパイル時に即座にエラーになります。",
      },
      files: {
        title: "大規模アプリでも整理しやすい",
        body: "言語ごとに TS または JSON ファイルを分割管理でき、巨大な単一辞書を防ぎます。",
      },
    },
  },
  comparison: {
    eyebrow: "比較",
    title: "定番の i18n スタックとの違い",
    subtitle:
      "遅延読み込み・複数形・SSR への対応を備えながら、超軽量バンドルと厳密な型チェックを両立します。",
    colFeature: "項目",
    viewBenchmarks: "計測手法と再現可能なベンチマークを見る →",
    rows: {
      bundle: {
        label: "コアサイズ (gzip)",
        transle: "2.26 KB (2.36 KB React)",
        i18next: "13.71 KB (15.64 KB React)",
        reactIntl: "15.08 KB (17.63 KB React)",
      },
      deps: {
        label: "ランタイム依存",
        transle: "0",
        i18next: "複数パッケージ",
        reactIntl: "FormatJS パッケージ群",
      },
      params: {
        label: "厳密な変数型チェック",
        transle: "自動内蔵",
        i18next: "手動 / 部分的",
        reactIntl: "CLI / プラグイン必要",
      },
      lazy: {
        label: "非同期ローダー",
        transle: "loaders 内蔵",
        i18next: "プラグイン必要",
        reactIntl: "手動実装",
      },
      ssr: {
        label: "SSR 安全 persist",
        transle: "内蔵 (useEffect)",
        i18next: "追加プラグイン + 設定",
        reactIntl: "手動実装",
      },
      setup: {
        label: "セットアップ量",
        transle: "関数1つ · プラグイン0",
        i18next: "Init + プラグイン + Provider",
        reactIntl: "Provider + コンパイラ",
      },
    },
  },
  quickstart: {
    eyebrow: "Quickstart",
    title: "2分で導入してリリース",
    tabs: {
      lazy: "Lazy ローダー (推奨)",
      react: "React + SSR",
      plural: "Strict params・複数形・整合性",
    },
    labels: {
      install: "インストール",
    },
  },
  aiPrompt: {
    eyebrow: "AI フレンドリー",
    title: "コーディングエージェント用のルール",
    subtitle:
      "小さく一貫した規約により、AI エージェントも最初から型安全な i18n コードを書けます。",
    label: "transle agent prompt",
  },
  footer: {
    note: "@hnamhocit/transle で構築 · MIT ライセンス",
  },
  copy: {
    idle: "コピー",
    success: "コピー完了",
    failed: "失敗",
  },
});
