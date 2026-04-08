import type { Metadata } from "next";

const questionRows = [
  ["법인설립", "외국인 대표 단독 설립 시 초기 비용 범위는?", "AI 초안 준비"],
  ["부동산", "호치민 아파트 수익률은 어느 구간이 현실적인가?", "전문가 검토 예정"],
  ["비자", "투자 규모별 체류 경로는 어떻게 달라지나?", "정리 필요"],
];

export const metadata: Metadata = {
  title: "베트남 비즈니스 Q&A",
  description: "질문과 검토 답변을 카테고리별로 정리하는 KBizLink Q&A 페이지",
};

export default function AskPage() {
  return (
    <section className="section-shell section-gap">
      <div className="max-w-[760px]">
        <p className="font-data text-[11px] font-bold tracking-[0.2px] text-[var(--color-primary)]">
          Phase 3 Preview
        </p>
        <h1 className="mt-3">Q&A</h1>
        <p className="mt-4 text-[13px] leading-6 text-[var(--color-gray-600)]">
          실제 질문 데이터와 전문가 검토 답변이 들어갈 화면입니다. 현재는 카테고리 구조와
          리스트 형식만 먼저 정리해 두었습니다.
        </p>
      </div>

      <div className="mt-8 overflow-hidden rounded-[8px] border border-[var(--color-gray-100)] bg-white">
        <div className="grid grid-cols-[150px_1fr_140px] gap-4 border-b border-[var(--color-gray-100)] bg-[var(--color-gray-100)] px-5 py-3">
          <span className="text-[11px] font-semibold uppercase tracking-[0.5px] text-[var(--color-gray-600)]">
            카테고리
          </span>
          <span className="text-[11px] font-semibold uppercase tracking-[0.5px] text-[var(--color-gray-600)]">
            질문
          </span>
          <span className="text-[11px] font-semibold uppercase tracking-[0.5px] text-[var(--color-gray-600)]">
            상태
          </span>
        </div>

        {questionRows.map((row) => (
          <div
            key={row[1]}
            className="grid grid-cols-[150px_1fr_140px] gap-4 border-t border-[var(--color-gray-100)] px-5 py-4 first:border-t-0"
          >
            <span className="text-[13px] font-semibold text-[var(--color-primary)]">{row[0]}</span>
            <span className="text-[13px] text-[var(--color-ink)]">{row[1]}</span>
            <span className="text-[13px] text-[var(--color-gray-600)]">{row[2]}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
