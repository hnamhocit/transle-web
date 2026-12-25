import { createLocale } from "@hnamhocit/transle";
import type en from "./en";

export default createLocale<typeof en>()({
  topbar: {
    label: "Ngôn ngữ",
    loading: "Đang tải ngôn ngữ...",
    nav: {
      demo: "Demo",
      features: "Tính năng",
      compare: "So sánh",
      quickstart: "Bắt đầu",
      benchmarks: "Benchmarks",
      ai: "AI",
    },
  },
  hero: {
    eyebrow: "Strict TypeScript i18n · 0 dependency",
    title: "i18n siêu nhẹ, bắt lỗi ngay lúc code",
    lede:
      "Kiểm tra chặt cả tên key lẫn biến nội suy lúc biên dịch, hỗ trợ số nhiều, lazy-load từng file ngôn ngữ, Intl helpers có cache và persist chuẩn SSR chỉ 2.26 KB gzip.",
    badges: {
      strict: "strict biến nội suy",
      lazy: "tải động async",
      plural: "hỗ trợ số nhiều",
      ssr: "persist chuẩn SSR",
      intl: "format Intl",
    },
    ctas: {
      quickstart: "Bắt đầu nhanh",
      playground: "Thử trực tiếp",
      prompt: "AI prompt",
    },
  },
  playground: {
    eyebrow: "Demo trực tiếp",
    title: "Thử lazy-load, số nhiều & format Intl ngay tại đây",
    subtitle:
      "Trang này đang chạy trực tiếp bằng @hnamhocit/transle. Chỉ tiếng Anh nằm trong bundle ban đầu — khi bạn chọn ngôn ngữ khác, file locale mới được tải động.",
    nameLabel: "Biến name",
    countLabel: "Biến count (số nhiều)",
    resultLabel: "Kết quả hiển thị",
    formatLabel: "Live Intl helpers (đã cache)",
    currencyLabel: "Tiền tệ (tách riêng khỏi locale)",
    codeLabel: "Lời gọi đã check type",
    summary:
      "{name} có {count, plural, =0 {không có thông báo mới} one {# thông báo chưa đọc} other {# thông báo chưa đọc}}",
    statusLoaded: "Đang dùng locale: {locale} · Đã bật persist chuẩn SSR",
    statusLoading: "Đang tải chunk {locale}...",
  },
  reasons: {
    eyebrow: "Vì sao chọn transle",
    title: "Đủ tính năng production, không rườm rà",
    lede:
      "Nhiều thư viện i18n quá cồng kềnh về cấu hình và runtime. transle giữ API tối giản nhưng vẫn đảm bảo an toàn TypeScript ở mức cao nhất.",
    stat: {
      value: "0",
      title: "Dependency runtime",
      body: "Không mê cung plugin, không boilerplate thừa và không làm phình bundle — chỉ thuần TypeScript và chuẩn Intl có sẵn.",
    },
    cards: {
      strict: {
        title: "Strict type cho biến nội suy",
        body: "Biến như {{name}} hay {{count}} được suy luận ngay lúc compile. Truyền thiếu hoặc sai tên biến sẽ báo lỗi đỏ trong editor.",
      },
      lazy: {
        title: "Lazy-load từng ngôn ngữ",
        body: "Chỉ bundle defaultLocale ban đầu và import động các ngôn ngữ khác khi người dùng bấm chuyển đổi.",
      },
      ssr: {
        title: "An toàn SSR & Hydration",
        body: "Luôn render defaultLocale ở lượt đầu trên server và client, sau đó mới đọc localStorage hoặc ngôn ngữ trình duyệt trong useEffect.",
      },
      plural: {
        title: "Số nhiều & Intl helpers có cache",
        body: "Intl.PluralRules (=0, =1) kèm formatNumber, formatCurrency, formatDate, formatRelativeTime, formatList và formatDisplayName được cache sẵn.",
      },
      mental: {
        title: "Đồng bộ key giữa các locale",
        body: "Dùng createLocale<typeof en>() để file ngôn ngữ phụ báo lỗi đỏ ngay lúc compile nếu quên dịch một key nào đó.",
      },
      files: {
        title: "Dễ mở rộng cho app lớn",
        body: "Tách mỗi ngôn ngữ thành một file TS hoặc JSON riêng, tránh dồn hết vào một file từ điển khổng lồ.",
      },
    },
  },
  comparison: {
    eyebrow: "So sánh",
    title: "transle khác gì so với các thư viện phổ biến?",
    subtitle:
      "Giữ trải nghiệm TypeScript chặt chẽ và kích thước siêu nhỏ mà không phải đánh đổi lazy-load, số nhiều hay SSR.",
    colFeature: "Tính năng",
    viewBenchmarks: "Xem phương pháp đo & benchmark chi tiết →",
    rows: {
      bundle: {
        label: "Dung lượng core (gzip)",
        transle: "2.26 KB (2.36 KB React)",
        i18next: "13.71 KB (15.64 KB React)",
        reactIntl: "15.08 KB (17.63 KB React)",
      },
      deps: {
        label: "Dependency runtime",
        transle: "0",
        i18next: "Nhiều package phụ",
        reactIntl: "Bộ package FormatJS",
      },
      params: {
        label: "Strict type biến nội suy",
        transle: "Tự động có sẵn",
        i18next: "Thủ công / một phần",
        reactIntl: "Cần CLI / plugin",
      },
      lazy: {
        label: "Lazy-load ngôn ngữ",
        transle: "Tích hợp loaders",
        i18next: "Cần thêm plugin",
        reactIntl: "Tự nối thủ công",
      },
      ssr: {
        label: "Persist chuẩn SSR",
        transle: "Có sẵn (useEffect)",
        i18next: "Cần plugin + cấu hình",
        reactIntl: "Tự nối thủ công",
      },
      setup: {
        label: "Độ gọn khi setup",
        transle: "1 hàm · 0 plugin",
        i18next: "Init + plugin + Provider",
        reactIntl: "Provider + compiler",
      },
    },
  },
  quickstart: {
    eyebrow: "Quickstart",
    title: "Tích hợp và chạy thật trong 2 phút",
    tabs: {
      lazy: "Lazy loaders (Khuyên dùng)",
      react: "React + SSR",
      plural: "Strict params, Số nhiều & Đồng bộ",
    },
    labels: {
      install: "Cài đặt",
    },
  },
  aiPrompt: {
    eyebrow: "Thân thiện với AI",
    title: "Copy quy tắc này cho coding agent",
    subtitle:
      "Quy ước rõ ràng và API nhỏ gọn giúp coding agent sinh code i18n chuẩn type ngay từ lần đầu.",
    label: "transle agent prompt",
  },
  footer: {
    note: "Xây dựng với @hnamhocit/transle · Giấy phép MIT",
  },
  copy: {
    idle: "Sao chép",
    success: "Đã chép",
    failed: "Lỗi",
  },
});
