import type { IndicatorItem, NewsItem } from "@/types/news";

export const fallbackIndicators: IndicatorItem[] = [
  {
    id: "usd-vnd",
    name: "usd_vnd",
    value: "25,420 VND",
    changePct: 0.6,
    updatedAt: new Date("2026-04-09T08:00:00+09:00"),
  },
  {
    id: "krw-vnd",
    name: "krw_vnd",
    value: "18.2 VND",
    changePct: -0.4,
    updatedAt: new Date("2026-04-09T08:00:00+09:00"),
  },
  {
    id: "vn-index",
    name: "vn_index",
    value: "1,284.50",
    changePct: 1.2,
    updatedAt: new Date("2026-04-09T08:00:00+09:00"),
  },
  {
    id: "gdp-growth",
    name: "gdp_growth",
    value: "6.8%",
    changePct: 0.3,
    updatedAt: new Date("2026-04-09T08:00:00+09:00"),
  },
];

export const fallbackNews: NewsItem[] = [
  {
    id: "news-1",
    titleKo: "호치민 제조업 투자 인허가 검토 기준이 2분기부터 조정됩니다.",
    summaryKo:
      "한국 제조업 투자자 입장에서는 토지 사용 계획과 환경 심사 일정을 함께 보는 방식이 더 중요해졌습니다.",
    originalUrl: "https://example.com/news-1",
    source: "kotra",
    cities: ["hochiminh"],
    category: "policy",
    isBreaking: true,
    isBotGenerated: true,
    publishedAt: new Date("2026-04-09T07:30:00+09:00"),
  },
  {
    id: "news-2",
    titleKo: "다낭 해안권 콘도 임대 수익률이 전년 대비 개선 흐름을 보였습니다.",
    summaryKo:
      "단기 체류 수요 회복이 반영됐지만 관리비와 운영 대행 수수료를 차감한 실질 수익률 기준으로 판단해야 합니다.",
    originalUrl: "https://example.com/news-2",
    source: "vnexpress",
    cities: ["danang"],
    category: "property",
    isBreaking: false,
    isBotGenerated: true,
    publishedAt: new Date("2026-04-08T15:10:00+09:00"),
  },
  {
    id: "news-3",
    titleKo: "하노이 북부 산업단지 채용비가 상승하면서 외주 수요가 확대되고 있습니다.",
    summaryKo:
      "제조업 진출 기업은 직접 채용보다 회계·노무와 연결된 아웃소싱 비용을 함께 비교하는 편이 유리합니다.",
    originalUrl: "https://example.com/news-3",
    source: "tuoitre",
    cities: ["hanoi"],
    category: "labor",
    isBreaking: false,
    isBotGenerated: true,
    publishedAt: new Date("2026-04-08T10:00:00+09:00"),
  },
  {
    id: "news-4",
    titleKo: "푸꾸옥 리조트 자산 거래가 늘면서 개발 일정 확인 수요가 커졌습니다.",
    summaryKo:
      "관광지 투자 검토 단계에서는 분양 홍보 자료보다 인허가, 운영사, 공급 시점을 먼저 확인하는 흐름이 강합니다.",
    originalUrl: "https://example.com/news-4",
    source: "vnexpress",
    cities: ["phuquoc"],
    category: "business",
    isBreaking: false,
    isBotGenerated: true,
    publishedAt: new Date("2026-04-07T18:20:00+09:00"),
  },
  {
    id: "news-5",
    titleKo: "나트랑 장기 체류 수요가 늘면서 의료·생활 지원 서비스 문의가 증가했습니다.",
    summaryKo:
      "은퇴와 장기 체류를 함께 고려하는 수요가 늘어 의료 접근성과 주거비 비교 자료의 중요성이 높아졌습니다.",
    originalUrl: "https://example.com/news-5",
    source: "kotra",
    cities: ["nhatrang"],
    category: "business",
    isBreaking: false,
    isBotGenerated: true,
    publishedAt: new Date("2026-04-06T09:40:00+09:00"),
  },
];
