import { createLocale } from "@hnamhocit/transle";
import type en from "./en";

export default createLocale<typeof en>()({
  topbar: {
    label: "언어",
    loading: "언어 불러오는 중...",
    nav: {
      demo: "데모",
      features: "기능",
      compare: "비교",
      quickstart: "시작하기",
      benchmarks: "벤치마크",
      ai: "AI",
    },
  },
  hero: {
    eyebrow: "Strict TypeScript i18n · 의존성 0",
    title: "런타임 전에 버그를 잡는 초경량 타입 i18n",
    lede:
      "컴파일 타임 키·파라미터 검증, 복수형 처리, 비동기 lazy-load, 캐시된 Intl 포매터, SSR 안전한 persist까지 2.62 KB gzip으로 제공합니다.",
    badges: {
      strict: "엄격한 파라미터 타입",
      lazy: "비동기 로더",
      plural: "복수형 지원",
      ssr: "SSR 안전 persist",
      intl: "Intl 포매터",
    },
    ctas: {
      quickstart: "시작하기",
      playground: "라이브 데모",
      prompt: "AI 프롬프트",
    },
  },
  playground: {
    eyebrow: "라이브 인터랙티브 데모",
    title: "지연 로딩, 복수형, Intl 포맷을 직접 테스트해 보세요",
    subtitle:
      "이 페이지는 @hnamhocit/transle로 직접 동작합니다. 초기 번들에는 영어만 포함되며, 언어를 바꾸면 해당 locale 청크를 동적으로 불러옵니다.",
    nameLabel: "name 파라미터",
    countLabel: "count 파라미터 (복수형)",
    resultLabel: "렌더링 결과",
    formatLabel: "실시간 Intl 헬퍼 (캐시 적용)",
    currencyLabel: "통화 (locale과 분리)",
    codeLabel: "타입 검증된 호출",
    summary:
      "{name}님에게 {count, plural, =0 {읽지 않은 알림이 없습니다} other {읽지 않은 알림이 #개 있습니다}}",
    statusLoaded: "현재 locale: {locale} · SSR 안전 persist 활성화",
    statusLoading: "{locale} 청크 불러오는 중...",
  },
  reasons: {
    eyebrow: "왜 transle인가",
    title: "프레임워크 부담 없이 실전에 필요한 기능만",
    lede:
      "기존 i18n 스택은 무거운 설정과 런타임 비용을 요구합니다. transle는 API를 작게 유지하면서 엄격한 TypeScript 안전성을 제공합니다.",
    stat: {
      value: "0",
      title: "런타임 의존성",
      body: "복잡한 플러그인이나 거대한 보일러플레이트 없이, 순수 TypeScript와 표준 Intl API만으로 동작합니다.",
    },
    cards: {
      strict: {
        title: "엄격한 보간 파라미터 타입",
        body: "{{name}}, {{count}} 같은 변수를 컴파일 타임에 추출합니다. 누락되거나 잘못된 파라미터는 에디터에서 즉시 에러로 표시됩니다.",
      },
      lazy: {
        title: "비동기 지연 로딩",
        body: "초기 번들에는 defaultLocale만 포함하고, 사용자가 언어를 전환할 때만 나머지 파일을 동적으로 import합니다.",
      },
      ssr: {
        title: "SSR 및 하이드레이션 안전",
        body: "서버와 첫 하이드레이션에서는 항상 defaultLocale을 렌더링한 뒤, useEffect에서 localStorage나 브라우저 언어를 안전하게 복원합니다.",
      },
      plural: {
        title: "복수형 및 캐시된 Intl 헬퍼",
        body: "Intl.PluralRules(=0, =1)와 함께 formatNumber, formatCurrency, formatDate, formatRelativeTime, formatList, formatDisplayName를 기본 제공합니다.",
      },
      mental: {
        title: "언어 파일 키 동기화 검사",
        body: "createLocale<typeof en>()를 사용하면 다른 언어 파일에 빠진 키가 있을 때 컴파일 타임에 바로 잡아냅니다.",
      },
      files: {
        title: "대규모 앱에도 깔끔한 구조",
        body: "언어별 TS 또는 JSON 파일로 분리해 거대한 단일 사전 파일 없이 깔끔하게 확장할 수 있습니다.",
      },
    },
  },
  comparison: {
    eyebrow: "비교",
    title: "기존 i18n 스택과 비교해 보세요",
    subtitle:
      "지연 로딩, 복수형, SSR 안전성을 유지하면서도 초경량 번들과 엄격한 TypeScript 경험을 제공합니다.",
    colFeature: "기능",
    viewBenchmarks: "전체 방법론 및 재현 가능한 벤치마크 보기 →",
    rows: {
      bundle: {
        label: "코어 번들 (gzip)",
        transle: "2.62 KB (2.74 KB React)",
        i18next: "16.74 KB (18.70 KB React)",
        reactIntl: "15.08 KB (17.63 KB React)",
      },
      deps: {
        label: "런타임 의존성",
        transle: "0",
        i18next: "여러 패키지 필요",
        reactIntl: "FormatJS 패키지",
      },
      params: {
        label: "엄격한 파라미터 타입 검사",
        transle: "자동 내장",
        i18next: "수동 / 부분 지원",
        reactIntl: "CLI / 플러그인 필요",
      },
      lazy: {
        label: "비동기 locale 로더",
        transle: "loaders 내장",
        i18next: "플러그인 필요",
        reactIntl: "수동 구성",
      },
      ssr: {
        label: "SSR 안전 persist",
        transle: "내장 (useEffect)",
        i18next: "추가 플러그인 + 설정",
        reactIntl: "수동 구성",
      },
      setup: {
        label: "초기 설정량",
        transle: "함수 1개 · 플러그인 0",
        i18next: "Init + 플러그인 + Provider",
        reactIntl: "Provider + 컴파일러",
      },
    },
  },
  quickstart: {
    eyebrow: "Quickstart",
    title: "2분 만에 프로젝트에 적용하세요",
    tabs: {
      lazy: "Lazy loaders (권장)",
      react: "React + SSR",
      plural: "Strict params, 복수형 & 동기화",
    },
    labels: {
      install: "설치",
    },
  },
  aiPrompt: {
    eyebrow: "AI 친화적",
    title: "코딩 에이전트에 이 규칙을 붙여넣으세요",
    subtitle:
      "명확하고 작은 규칙 덕분에 코딩 에이전트도 첫 시도부터 타입 안전한 i18n 코드를 작성합니다.",
    label: "transle agent prompt",
  },
  footer: {
    note: "@hnamhocit/transle로 제작 · MIT 라이선스",
  },
  copy: {
    idle: "복사",
    success: "복사됨",
    failed: "실패",
  },
});
