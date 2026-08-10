import type { RestaurantEntity } from "@/types/restaurant";

export type ComparisonScenario = {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  metaDescription: string;
  intent: string;
  emoji: string;
  highlightTags: string[];
  relatedScenarios: string[];
  filter: (entity: RestaurantEntity) => boolean;
  sort: (a: RestaurantEntity, b: RestaurantEntity) => number;
};

function ratingSort(a: RestaurantEntity, b: RestaurantEntity) {
  const ratingDiff =
    (b.reviewsSummary.rating_avg ?? 0) - (a.reviewsSummary.rating_avg ?? 0);
  if (Math.abs(ratingDiff) < 0.1) {
    return (
      (b.reviewsSummary.review_count_total ?? 0) -
      (a.reviewsSummary.review_count_total ?? 0)
    );
  }
  return ratingDiff;
}

export const comparisonScenarios: ComparisonScenario[] = [
  {
    slug: "bbq",
    title: "다낭 미케비치 한국식 BBQ 맛집",
    subtitle: "삼겹살·갈비·차돌박이 정통 한국식 바비큐",
    description:
      "다낭 미케비치 지역 한국식당이 운영하는 정통 BBQ 전문점을 평점과 가격대, 거리로 비교합니다.",
    metaDescription:
      "다낭 미케비치 근처 한국식 BBQ 맛집 베스트 5. 삼겹살, 한우 갈비, 차돌박이 정통 한국식 바비큐. 평점·가격·거리 종합 비교.",
    intent: "BBQ/삼겹살/갈비/바비큐",
    emoji: "🥩",
    highlightTags: ["BBQ", "삼겹살", "갈비"],
    relatedScenarios: ["family-friendly", "korean-speaking"],
    filter: (entity) =>
      entity.categoryPrimary === "한식" && entity.categorySub === "BBQ",
    sort: ratingSort,
  },
  {
    slug: "budget",
    title: "다낭 가성비 한국식당 (1인 15USD 이하)",
    subtitle: "저렴하면서도 맛있는 한국식당",
    description:
      "다낭 미케비치 지역에서 1인 평균 15USD 이하로 즐기는 한국식당을 평점과 함께 비교합니다.",
    metaDescription:
      "다낭 가성비 한국식당 추천. 1인 15USD 이하. 평점 4.0 이상 검증된 식당만. 김밥·비빔밥·찌개 전문.",
    intent: "가성비/저렴한/1인 15USD 이하",
    emoji: "💸",
    highlightTags: ["가성비", "김밥", "분식"],
    relatedScenarios: ["bbq", "family-friendly"],
    filter: (entity) => {
      const min = parsePriceMin(entity.pricing.average_per_person);
      return min !== null && min <= 15;
    },
    sort: ratingSort,
  },
  {
    slug: "family-friendly",
    title: "다낭 가족 여행 한국식당",
    subtitle: "아이와 함께 편하게 가는 곳",
    description:
      "키즈 프렌들리 좌석, 넓은 공간, 가족 인기 메뉴를 갖춘 다낭 미케비치 한국식당을 비교합니다.",
    metaDescription:
      "다낭 가족 여행 한국식당 추천. 아이와 함께 가기 좋은 키즈 프렌들리 식당. 넓은 좌석·가족 메뉴 비교.",
    intent: "가족/아이/키즈",
    emoji: "👨‍👩‍👧",
    highlightTags: ["가족", "키즈", "넓은 좌석"],
    relatedScenarios: ["budget", "korean-speaking"],
    filter: (entity) => Boolean(entity.ambiance.kid_friendly),
    sort: ratingSort,
  },
  {
    slug: "my-khe-view",
    title: "다낭 미케비치 뷰 한국식당",
    subtitle: "미케비치 해변과 가까운 식당",
    description:
      "미케비치 해변에서 도보 10분 이내로 접근이 편한 한국식당을 거리와 평점으로 비교합니다.",
    metaDescription:
      "다낭 미케비치 해변 근처 한국식당. 도보 거리 순 정리. 해변 여행 중 가기 좋은 한식당 추천.",
    intent: "미케비치/해변/근처/도보",
    emoji: "🏖️",
    highlightTags: ["미케비치", "해변", "도보"],
    relatedScenarios: ["bbq", "budget"],
    filter: (entity) => true,
    sort: (a, b) => {
      const distA = parseWalkMinutes(a.distanceFromMyKhe);
      const distB = parseWalkMinutes(b.distanceFromMyKhe);
      return distA - distB;
    },
  },
  {
    slug: "korean-speaking",
    title: "다낭 한국어 가능 한국식당",
    subtitle: "한국어 소통이 되는 곳",
    description:
      "한국어 가능 직원이 있거나 한국인이 운영하는 다낭 미케비치 한국식당을 비교합니다.",
    metaDescription:
      "다낭 한국어 가능 한국식당 추천. 한국어 직원·한국인 운영 식당. 커뮤니케이션 걱정 없이 방문.",
    intent: "한국어/한국인 운영/소통",
    emoji: "💬",
    highlightTags: ["한국어", "한국인 운영"],
    relatedScenarios: ["family-friendly", "budget"],
    filter: (entity) =>
      Boolean(entity.koreanFriendly.korean_speaking_staff) ||
      Boolean(entity.koreanFriendly.korean_owned_or_chef),
    sort: ratingSort,
  },
];

function parsePriceMin(avg?: string): number | null {
  if (!avg) return null;
  const match = avg.match(/(\d+(?:\.\d+)?)/);
  if (!match) return null;
  return Number(match[1]);
}

function parseWalkMinutes(distance?: string): number {
  if (!distance) return 999;
  const match = distance.match(/도보 (\d+)/);
  if (!match) return 999;
  return Number(match[1]);
}

export function getScenarioBySlug(slug: string) {
  return comparisonScenarios.find((scenario) => scenario.slug === slug) ?? null;
}

export function getScenarioResults(
  scenario: ComparisonScenario,
  entities: RestaurantEntity[],
) {
  return entities
    .filter((entity) => entity.aiCitationReady && scenario.filter(entity))
    .sort(scenario.sort);
}
