export const MONITORING_THRESHOLDS = {
  // 폐업 감지 임계값
  closure: {
    no_review_months: 6, // 리뷰 6개월 이상 없음 → 폐업 의심
    google_business_closed: true, // Google에 "영구폐업" 표시
    website_down_days: 14, // 웹사이트 14일 이상 접속 불가
    social_inactive_months: 4, // SNS 4개월 이상 무게시
    multiple_source_agreement: 2, // 2개 이상 소스에서 폐업 신호
  },
  // 갱신 필요 신호
  needs_update: {
    last_review_months: 2, // 최근 리뷰 2개월 이상 없음 (활성 신호 약화)
    rating_drop: 0.5, // 평점 0.5 이상 하락
    price_range_change: true, // 가격대 변경 감지
    operating_hours_change: true, // 영업시간 변경
    phone_change: true, // 전화번호 변경
    address_change: true, // 주소 변경
  },
  // 데이터 신뢰도 등급
  confidence: {
    high_min_sources: 3, // 3개 이상 소스 → 신뢰
    medium_min_sources: 2,
    low_min_sources: 1,
  },
  // 모니터링 주기
  frequency: {
    high_priority_days: 7, // 인기 식당: 주 1회
    medium_priority_days: 14, // 일반
    low_priority_days: 30, // 저활성
  },
} as const;
