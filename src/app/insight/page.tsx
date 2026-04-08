import type { Metadata } from "next";

const insightRows = [
  ["정책", "외국인 투자 절차 변경 가능성 점검", "2026.04.08"],
  ["부동산", "다낭 해안권 임대 수익률 흐름", "2026.04.06"],
  ["노동", "북부 제조업 채용 시장 비용 상승", "2026.04.05"],
];

export const metadata: Metadata = {
  title: "베트남 뉴스·인사이트",
  description: "정책, 부동산, 노동 이슈를 구조화해서 보여주는 KBizLink 인사이트 페이지",
};

export default function InsightPage() {
  return (
    <section className="section-shell section-gap">
      <div className="max-w-[760px]">
        <p className="font-data text-[11px] font-bold tracking-[0.2px] text-[var(--color-primary)]">
          Phase 4 Preview
        </p>
        <h1 className="mt-3">뉴스·인사이트</h1>
        <p className="mt-4 text-[13px] leading-6 text-[var(--color-gray-600)]">
          자동 수집된 뉴스와 수작업 검토 인사이트가 함께 들어갈 화면입니다. 현재는 리포트형
          목록 구조를 먼저 맞췄습니다.
        </p>
      </div>

      <div className="mt-8 overflow-hidden rounded-[8px] border border-[var(--color-gray-100)] bg-white">
        <div className="grid grid-cols-[120px_1fr_110px] gap-4 border-b border-[var(--color-gray-100)] bg-[var(--color-gray-100)] px-5 py-3">
          <span className="text-[11px] font-semibold uppercase tracking-[0.5px] text-[var(--color-gray-600)]">
            분류
          </span>
          <span className="text-[11px] font-semibold uppercase tracking-[0.5px] text-[var(--color-gray-600)]">
            제목
          </span>
          <span className="text-[11px] font-semibold uppercase tracking-[0.5px] text-[var(--color-gray-600)]">
            발행일
          </span>
        </div>

        {insightRows.map((row) => (
          <div
            key={row[1]}
            className="grid grid-cols-[120px_1fr_110px] gap-4 border-t border-[var(--color-gray-100)] px-5 py-4 first:border-t-0"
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
