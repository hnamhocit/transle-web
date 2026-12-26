import { createLocale } from "@hnamhocit/transle";
import type en from "./en";

export default createLocale<typeof en>()({
  topbar: {
    label: "Langue",
    loading: "Chargement...",
    nav: {
      demo: "Démo",
      features: "Fonctions",
      compare: "Comparer",
      quickstart: "Démarrer",
      benchmarks: "Benchmarks",
      ai: "IA",
    },
  },
  hero: {
    eyebrow: "i18n TypeScript strict · Zéro dépendance",
    title: "Un i18n typé minuscule qui attrape les bugs avant le runtime",
    lede:
      "Clés et variables vérifiées à la compilation, pluralisation, chargement asynchrone, formateurs Intl mis en cache et persistance SSR dans 2.62 Ko gzip.",
    badges: {
      strict: "params stricts",
      lazy: "chargeurs async",
      plural: "pluralisation",
      ssr: "persist sûr SSR",
      intl: "formateurs Intl",
    },
    ctas: {
      quickstart: "Démarrer",
      playground: "Essayer la démo",
      prompt: "Prompt IA",
    },
  },
  playground: {
    eyebrow: "Démo interactive",
    title: "Testez le chargement à la demande, le pluriel et Intl",
    subtitle:
      "Cette page utilise directement @hnamhocit/transle. Seul l'anglais est dans le bundle initial — chaque autre langue est chargée dynamiquement au clic.",
    nameLabel: "Paramètre name",
    countLabel: "Paramètre count (pluriel)",
    resultLabel: "Rendu en direct",
    formatLabel: "Helpers Intl en direct (mis en cache)",
    currencyLabel: "Devise (séparée de la locale)",
    codeLabel: "Appel vérifié par TypeScript",
    summary:
      "{name} a {count, plural, =0 {aucune notification non lue} one {# notification non lue} other {# notifications non lues}}",
    statusLoaded: "Locale active : {locale} · Persistance SSR active",
    statusLoading: "Chargement du chunk {locale}...",
  },
  reasons: {
    eyebrow: "Pourquoi transle",
    title: "L'essentiel en production, sans la lourdeur",
    lede:
      "La plupart des stacks i18n sacrifient l'expérience développeur au profit de configurations lourdes. transle garde l'API minuscule et strictement typée.",
    stat: {
      value: "0",
      title: "Dépendance runtime",
      body: "Aucun labyrinthe de plugins ni boilerplate inutile — uniquement du TypeScript pur et les API Intl standard.",
    },
    cards: {
      strict: {
        title: "Paramètres d'interpolation stricts",
        body: "Les variables comme {{name}} et {{count}} sont extraites à la compilation. Un paramètre manquant déclenche immédiatement une erreur.",
      },
      lazy: {
        title: "Chargement asynchrone",
        body: "Incluez uniquement defaultLocale au démarrage et importez dynamiquement les autres langues à la demande.",
      },
      ssr: {
        title: "Sûr pour SSR & hydratation",
        body: "Rend toujours defaultLocale sur le serveur et au premier rendu client, puis restaure localStorage ou la langue du navigateur dans useEffect.",
      },
      plural: {
        title: "Pluralisation & Intl mis en cache",
        body: "Intl.PluralRules (=0, =1) avec formatNumber, formatCurrency, formatDate, formatRelativeTime, formatList et formatDisplayName.",
      },
      mental: {
        title: "Parité des clés entre langues",
        body: "Utilisez createLocale<typeof en>() pour détecter à la compilation toute clé manquante dans vos fichiers de traduction.",
      },
      files: {
        title: "Évolutif par fichier de locale",
        body: "Un fichier TS ou JSON par langue pour grandir proprement sans dictionnaire monolithique.",
      },
    },
  },
  comparison: {
    eyebrow: "Comparaison",
    title: "Comment transle se positionne face aux standards",
    subtitle:
      "Gardez un typage strict et un bundle minuscule sans sacrifier le lazy-loading, la pluralisation ou la sûreté SSR.",
    colFeature: "Critère",
    viewBenchmarks: "Voir la méthodologie & les benchmarks reproductibles →",
    rows: {
      bundle: {
        label: "Taille core (gzip)",
        transle: "2.62 Ko (2.74 Ko React)",
        i18next: "16.74 Ko (18.70 Ko React)",
        reactIntl: "15.08 Ko (17.63 Ko React)",
      },
      deps: {
        label: "Dépendances runtime",
        transle: "0",
        i18next: "Plusieurs paquets",
        reactIntl: "Paquets FormatJS",
      },
      params: {
        label: "Typage strict des params",
        transle: "Intégré (automatique)",
        i18next: "Manuel / partiel",
        reactIntl: "CLI / plugin requis",
      },
      lazy: {
        label: "Chargeurs async",
        transle: "loaders intégrés",
        i18next: "Plugin requis",
        reactIntl: "Câblage manuel",
      },
      ssr: {
        label: "Persistance SSR sûre",
        transle: "Intégrée (useEffect)",
        i18next: "Plugin + config",
        reactIntl: "Câblage manuel",
      },
      setup: {
        label: "Configuration initiale",
        transle: "1 appel · 0 plugin",
        i18next: "Init + plugins + Provider",
        reactIntl: "Provider + compilateur",
      },
    },
  },
  quickstart: {
    eyebrow: "Démarrage rapide",
    title: "Intégrez et livrez en deux minutes",
    tabs: {
      lazy: "Lazy loaders (Recommandé)",
      react: "React + SSR",
      plural: "Params stricts, Pluriel & Parité",
    },
    labels: {
      install: "Installation",
    },
  },
  aiPrompt: {
    eyebrow: "Prêt pour l'IA",
    title: "Copiez cette règle pour votre agent",
    subtitle:
      "Des conventions courtes et claires permettent aux agents de générer un code i18n typé dès le premier essai.",
    label: "transle agent prompt",
  },
  footer: {
    note: "Construit avec @hnamhocit/transle · Licence MIT",
  },
  copy: {
    idle: "Copier",
    success: "Copié",
    failed: "Échec",
  },
});
