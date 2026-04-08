export type CitySlug =
  | "hochiminh"
  | "hanoi"
  | "danang"
  | "nhatrang"
  | "phuquoc";

export interface CityStat {
  label: string;
  value: string;
}

export interface CityItem {
  slug: CitySlug;
  name: string;
  emoji: string;
  color: string;
  summary: string;
  stats: CityStat[];
}

export const cities: CityItem[] = [
  {
    slug: "hochiminh",
    name: "호치민",
    emoji: "🏙",
    color: "var(--color-city-hcm)",
    summary: "법인 설립과 소비 시장 접근성이 가장 높은 상업 중심 도시입니다.",
    stats: [
      { label: "설립 비용", value: "$3.0k-$4.5k" },
      { label: "사무실 임대", value: "$1.0k-$2.0k" },
      { label: "임대 수익률", value: "7.1%" },
      { label: "소비 시장", value: "1,800만+" },
    ],
  },
  {
    slug: "hanoi",
    name: "하노이",
    emoji: "🏛",
    color: "var(--color-city-hanoi)",
    summary: "정책 변화와 공공 네트워크 접근성이 강한 행정 중심 도시입니다.",
    stats: [
      { label: "설립 비용", value: "$2.8k-$4.0k" },
      { label: "사무실 임대", value: "$0.8k-$1.5k" },
      { label: "임대 수익률", value: "3.8%" },
      { label: "행정 접근성", value: "중앙 집중" },
    ],
  },
  {
    slug: "danang",
    name: "다낭",
    emoji: "🌊",
    color: "var(--color-city-danang)",
    summary: "관광, 서비스, IT 운영비가 안정적인 중부 거점 도시입니다.",
    stats: [
      { label: "설립 비용", value: "$2.0k-$3.5k" },
      { label: "사무실 임대", value: "$0.5k-$1.0k" },
      { label: "임대 수익률", value: "4.2%" },
      { label: "생활비", value: "HCM 대비 -18%" },
    ],
  },
  {
    slug: "nhatrang",
    name: "나트랑",
    emoji: "🏖",
    color: "var(--color-city-nhatrang)",
    summary: "은퇴와 장기 체류 수요가 강한 해안 생활형 도시입니다.",
    stats: [
      { label: "주거 임대", value: "$600-$1.1k" },
      { label: "임대 수익률", value: "2.5%" },
      { label: "거주 만족도", value: "계절 편차" },
      { label: "장기 체류", value: "은퇴 수요" },
    ],
  },
  {
    slug: "phuquoc",
    name: "푸꾸옥",
    emoji: "🌴",
    color: "var(--color-city-phuquoc)",
    summary: "리조트 개발과 관광 자산 투자 관심이 집중되는 섬 지역입니다.",
    stats: [
      { label: "관광 투자", value: "확장 구간" },
      { label: "임대 수익률", value: "5.1%" },
      { label: "개발 선호", value: "높음" },
      { label: "개발 속도", value: "빠름" },
    ],
  },
];

export function getCityBySlug(slug: string) {
  return cities.find((city) => city.slug === slug);
}
