import type { QuestionSummary } from "@/types/qa";

export const fallbackQuestions: QuestionSummary[] = [
  {
    id: "question-1",
    title: "호치민 도소매 법인 설립 시 초기 비용 범위가 어느 정도인가요?",
    content:
      "사무실 임차와 회계 대행을 포함해서 3개월 안에 셋업하려고 합니다. 현실적인 예산 범위를 알고 싶습니다.",
    category: "법인설립",
    cities: ["hochiminh"],
    status: "ai_answered",
    viewCount: 182,
    answerCount: 2,
    latestAnswer:
      "법인 형태와 업종 허가 범위에 따라 차이가 있지만 초기 등록비와 첫 분기 운영비를 함께 보는 방식이 일반적입니다.",
    createdAt: new Date("2026-04-05T09:00:00+09:00"),
    answers: [
      {
        id: "question-1-answer-1",
        content:
          "법인 형태와 업종 허가 범위에 따라 차이가 있지만 초기 등록비와 첫 분기 운영비를 함께 보는 방식이 일반적입니다.",
        isAi: true,
        isExpert: false,
        upvotes: 0,
        createdAt: new Date("2026-04-05T10:00:00+09:00"),
      },
      {
        id: "question-1-answer-2",
        content:
          "실행 예산을 잡을 때는 등록비만 보지 말고 임차보증금, 회계, 첫 채용비까지 묶어서 판단하는 편이 안전합니다.",
        isAi: false,
        isExpert: true,
        upvotes: 3,
        createdAt: new Date("2026-04-05T13:30:00+09:00"),
      },
    ],
  },
  {
    id: "question-2",
    title: "다낭 콘도 임대 수익률은 어느 구간부터 투자 검토가 가능한가요?",
    content:
      "장기 임대보다 단기 체류 수요를 보고 있는데 공실률과 관리비를 감안한 기준이 궁금합니다.",
    category: "부동산",
    cities: ["danang"],
    status: "expert_verified",
    viewCount: 126,
    answerCount: 2,
    latestAnswer:
      "단기 운영은 관리비와 수수료 차감 후 순수익률 기준으로 판단해야 하며 성수기·비수기 편차를 함께 봐야 합니다.",
    createdAt: new Date("2026-04-04T14:30:00+09:00"),
    answers: [
      {
        id: "question-2-answer-1",
        content:
          "표면 수익률보다 실운영 기준 수익률을 먼저 계산해야 합니다. 관리 대행 수수료와 공실 기간이 핵심 변수입니다.",
        isAi: true,
        isExpert: false,
        upvotes: 0,
        createdAt: new Date("2026-04-04T15:00:00+09:00"),
      },
      {
        id: "question-2-answer-2",
        content:
          "단기 운영은 관리비와 수수료 차감 후 순수익률 기준으로 판단해야 하며 성수기·비수기 편차를 함께 봐야 합니다.",
        isAi: false,
        isExpert: true,
        upvotes: 5,
        createdAt: new Date("2026-04-04T18:20:00+09:00"),
      },
    ],
  },
  {
    id: "question-3",
    title: "가족 동반 체류를 기준으로 사업 비자와 투자 비자 경로가 어떻게 달라지나요?",
    content:
      "배우자와 자녀까지 같이 체류할 계획이라 비자 유지 비용과 갱신 난이도를 같이 비교하고 싶습니다.",
    category: "비자",
    cities: ["hanoi", "hochiminh"],
    status: "open",
    viewCount: 88,
    answerCount: 0,
    createdAt: new Date("2026-04-03T11:15:00+09:00"),
    answers: [],
  },
];
