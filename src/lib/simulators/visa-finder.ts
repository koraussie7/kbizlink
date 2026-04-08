export type VisaPurpose =
  | "explore"
  | "startup"
  | "investment"
  | "employment"
  | "retire";

export interface VisaFinderInput {
  purpose: VisaPurpose;
  stayMonths: number;
  capital: number;
  hasEmployer: boolean;
}

export interface VisaRecommendation {
  title: string;
  summary: string;
}

export interface VisaFinderResult {
  primary: VisaRecommendation;
  secondary: VisaRecommendation[];
  checklist: string[];
}

export function getVisaRecommendation(
  input: VisaFinderInput,
): VisaFinderResult {
  if (input.purpose === "employment" && input.hasEmployer) {
    return {
      primary: {
        title: "고용 연계 체류",
        summary: "현지 고용계약과 노동허가 절차를 우선 검토하는 경로입니다.",
      },
      secondary: [
        {
          title: "법인 설립 연계",
          summary: "채용과 동시에 법인 설립까지 검토한다면 투자 구조를 병행할 수 있습니다.",
        },
      ],
      checklist: [
        "고용계약서 초안 확인",
        "직무별 노동허가 대상 여부 검토",
        "체류 기간과 가족 동반 여부 확인",
      ],
    };
  }

  if (
    input.purpose === "investment" ||
    (input.purpose === "startup" && input.capital >= 50000)
  ) {
    return {
      primary: {
        title: "투자 연계 체류",
        summary: "법인 설립 또는 지분 투자와 연결해 체류 경로를 설계하는 방식입니다.",
      },
      secondary: [
        {
          title: "단기 입국 후 전환 검토",
          summary: "초기 시장 조사 단계라면 단기 입국 후 투자 실행 시점에 맞춰 전환을 준비합니다.",
        },
      ],
      checklist: [
        "투자금 집행 일정 정리",
        "법인 구조와 대표자 역할 확정",
        "사무실 계약 여부 확인",
      ],
    };
  }

  if (input.purpose === "retire") {
    return {
      primary: {
        title: "장기 체류 대체 경로 검토",
        summary: "은퇴 단독 목적보다는 투자, 가족, 법인 연계 등 대체 체류 구조를 먼저 확인해야 합니다.",
      },
      secondary: [
        {
          title: "단기 방문 반복",
          summary: "장기 구조가 준비되지 않았다면 단기 방문 중심으로 생활비와 거주 적합성을 먼저 검토합니다.",
        },
      ],
      checklist: [
        "장기 거주 목적 정리",
        "투자 또는 가족 연계 가능성 확인",
        "의료 접근성과 주거 계약 조건 점검",
      ],
    };
  }

  if (input.stayMonths <= 3) {
    return {
      primary: {
        title: "단기 방문 체류",
        summary: "시장 조사, 출장, 초기 답사 중심이라면 단기 방문 경로가 가장 단순합니다.",
      },
      secondary: [
        {
          title: "투자 전환 준비",
          summary: "답사 후 바로 진출 계획이 있다면 투자 구조를 병행 설계할 수 있습니다.",
        },
      ],
      checklist: [
        "답사 일정 확정",
        "현지 파트너 미팅 일정 정리",
        "추가 체류 필요성 확인",
      ],
    };
  }

  return {
    primary: {
      title: "시장 진입 준비 체류",
      summary: "장기 체류 전 사업 목적과 투자 규모를 먼저 명확히 해야 하는 단계입니다.",
    },
    secondary: [
      {
        title: "고용 연계 검토",
        summary: "현지 법인 취업이 가능하다면 고용 기반 체류 경로가 더 단순할 수 있습니다.",
      },
      {
        title: "투자 연계 검토",
        summary: "투자 계획이 구체화되면 장기 체류 설계도 함께 명확해집니다.",
      },
    ],
    checklist: [
      "체류 목적 구체화",
      "예상 체류 기간 확정",
      "투자금 또는 고용조건 확인",
    ],
  };
}
