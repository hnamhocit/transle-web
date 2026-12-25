import { createLocale } from "@hnamhocit/transle";
import type en from "./en";

export default createLocale<typeof en>()({
  topbar: {
    label: "Idioma",
    loading: "Cargando idioma...",
    nav: {
      demo: "Demo",
      features: "Funciones",
      compare: "Comparar",
      quickstart: "Inicio",
      benchmarks: "Benchmarks",
      ai: "IA",
    },
  },
  hero: {
    eyebrow: "i18n TypeScript estricto · Cero dependencias",
    title: "i18n diminuto y tipado que detecta errores antes de ejecutar",
    lede:
      "Claves y parámetros validados al compilar, pluralización, carga diferida, formateadores Intl con caché y persistencia segura en SSR en 2.26 KB gzip.",
    badges: {
      strict: "params estrictos",
      lazy: "loaders async",
      plural: "pluralización",
      ssr: "persist seguro SSR",
      intl: "formateadores Intl",
    },
    ctas: {
      quickstart: "Empezar",
      playground: "Probar demo",
      prompt: "Prompt IA",
    },
  },
  playground: {
    eyebrow: "Demo interactiva",
    title: "Prueba la carga diferida, pluralización y formato Intl",
    subtitle:
      "Esta página funciona con @hnamhocit/transle. Solo inglés va en el bundle inicial — al cambiar de idioma se carga cada archivo bajo demanda.",
    nameLabel: "Parámetro name",
    countLabel: "Parámetro count (plural)",
    resultLabel: "Resultado en vivo",
    formatLabel: "Helpers Intl en vivo (con caché)",
    currencyLabel: "Moneda (separada del locale)",
    codeLabel: "Llamada con tipos",
    summary:
      "{name} tiene {count, plural, =0 {ninguna notificación sin leer} one {# notificación sin leer} other {# notificaciones sin leer}}",
    statusLoaded: "Locale activo: {locale} · Persistencia SSR activa",
    statusLoading: "Cargando chunk {locale}...",
  },
  reasons: {
    eyebrow: "Por qué transle",
    title: "Lo esencial para producción, sin peso extra",
    lede:
      "La mayoría de librerías i18n sacrifican DX por configuraciones enormes. transle mantiene una API mínima con seguridad estricta de TypeScript.",
    stat: {
      value: "0",
      title: "Dependencias runtime",
      body: "Sin laberinto de plugins ni boilerplate gigante — solo TypeScript puro y las APIs estándar de Intl.",
    },
    cards: {
      strict: {
        title: "Parámetros de interpolación estrictos",
        body: "Variables como {{name}} y {{count}} se extraen al compilar. Si falta un parámetro o el tipo no coincide, el editor avisa al instante.",
      },
      lazy: {
        title: "Carga diferida por idioma",
        body: "Incluye solo defaultLocale al inicio e importa dinámicamente los demás idiomas cuando el usuario cambia de locale.",
      },
      ssr: {
        title: "Seguro para SSR e hidratación",
        body: "Renderiza siempre defaultLocale en el servidor y primer render, luego restaura localStorage o el idioma del navegador en useEffect.",
      },
      plural: {
        title: "Pluralización e Intl con caché",
        body: "Intl.PluralRules (=0, =1) junto a formatNumber, formatCurrency, formatDate, formatRelativeTime, formatList y formatDisplayName.",
      },
      mental: {
        title: "Paridad de claves entre idiomas",
        body: "Usa createLocale<typeof en>() para que los archivos secundarios fallen al compilar si falta cualquier clave.",
      },
      files: {
        title: "Escala limpiamente por idioma",
        body: "Un archivo TS o JSON por locale para crecer con orden sin un diccionario monolítico.",
      },
    },
  },
  comparison: {
    eyebrow: "Comparación",
    title: "Cómo se compara transle con las opciones habituales",
    subtitle:
      "Mantén el tipado estricto y un bundle diminuto sin renunciar a carga diferida, pluralización ni seguridad SSR.",
    colFeature: "Capacidad",
    viewBenchmarks: "Ver metodología completa y benchmarks reproducibles →",
    rows: {
      bundle: {
        label: "Bundle core (gzip)",
        transle: "2.26 KB (2.36 KB React)",
        i18next: "13.71 KB (15.64 KB React)",
        reactIntl: "15.08 KB (17.63 KB React)",
      },
      deps: {
        label: "Dependencias runtime",
        transle: "0",
        i18next: "Múltiples paquetes",
        reactIntl: "Paquetes FormatJS",
      },
      params: {
        label: "Tipado estricto de params",
        transle: "Integrado (automático)",
        i18next: "Manual / parcial",
        reactIntl: "Requiere CLI / plugin",
      },
      lazy: {
        label: "Loaders async",
        transle: "loaders integrados",
        i18next: "Requiere plugin",
        reactIntl: "Configuración manual",
      },
      ssr: {
        label: "Persistencia SSR segura",
        transle: "Integrada (useEffect)",
        i18next: "Plugin extra + config",
        reactIntl: "Configuración manual",
      },
      setup: {
        label: "Configuración inicial",
        transle: "1 llamada · 0 plugins",
        i18next: "Init + plugins + Provider",
        reactIntl: "Provider + compilador",
      },
    },
  },
  quickstart: {
    eyebrow: "Inicio rápido",
    title: "Integra y publica en dos minutos",
    tabs: {
      lazy: "Lazy loaders (Recomendado)",
      react: "React + SSR",
      plural: "Params estrictos, Plural y Paridad",
    },
    labels: {
      install: "Instalación",
    },
  },
  aiPrompt: {
    eyebrow: "Listo para IA",
    title: "Copia esta regla para tu agente",
    subtitle:
      "Convenciones pequeñas y predecibles permiten que los agentes generen i18n tipado a la primera.",
    label: "transle agent prompt",
  },
  footer: {
    note: "Hecho con @hnamhocit/transle · Licencia MIT",
  },
  copy: {
    idle: "Copiar",
    success: "Copiado",
    failed: "Error",
  },
});
