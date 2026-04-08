import type { Metadata } from "next";

import { LivingCostSim } from "@/components/simulator/LivingCostSim";

export const metadata: Metadata = {
  title: "베트남 은퇴 생활비 비교",
  description: "도시별 주거와 생활비를 비교해 장기 체류 적합성을 검토하는 페이지",
};

const comparisonRows = [
  ["호치민", "$1,050", "$960", "의료 접근성 우수"],
  ["하노이", "$920", "$910", "행정과 의료 균형"],
  ["다낭", "$720", "$790", "생활비 안정적"],
  ["나트랑", "$680", "$765", "해안 거주 선호"],
  ["푸꾸옥", "$860", "$890", "관광지 프리미엄 반영"],
];

export default function RetirePage() {
  return (
    <section className="section-shell section-gap">
      <div className="max-w-[760px]">
        <p className="font-data text-[11px] font-bold tracking-[0.2px] text-[var(--color-primary)]">
          Phase 2
        </p>
        <h1 className="mt-3">은퇴·이주 생활비</h1>
        <p className="mt-4 text-[13px] leading-6 text-[var(--color-gray-600)]">
          거주 도시와 주거 형태에 따라 월 생활비가 어떻게 달라지는지 비교할 수 있게
          구성했습니다. 장기 체류 판단에 필요한 고정비 중심으로 정리했습니다.
        </p>
      </div>

      <div className="mt-8 overflow-hidden rounded-[8px] border border-[var(--color-gray-100)] bg-white">
        <div className="grid grid-cols-[110px_140px_140px_1fr] gap-4 border-b border-[var(--color-gray-100)] bg-[var(--color-gray-100)] px-5 py-3">
          <span className="text-[11px] font-semibold uppercase tracking-[0.5px] text-[var(--color-gray-600)]">
            도시
          </span>
          <span className="text-[11px] font-semibold uppercase tracking-[0.5px] text-[var(--color-gray-600)]">
            주거비
          </span>
          <span className="text-[11px] font-semibold uppercase tracking-[0.5px] text-[var(--color-gray-600)]">
            생활비 총합
          </span>
          <span className="text-[11px] font-semibold uppercase tracking-[0.5px] text-[var(--color-gray-600)]">
            메모
          </span>
        </div>

        {comparisonRows.map((row) => (
          <div
            key={row[0]}
            className="grid grid-cols-[110px_140px_140px_1fr] gap-4 border-t border-[var(--color-gray-100)] px-5 py-4 first:border-t-0"
          >
            <span className="text-[13px] font-semibold text-[var(--color-ink)]">{row[0]}</span>
            <span className="font-data text-[13px] text-[var(--color-ink)]">{row[1]}</span>
            <span className="font-data text-[13px] text-[var(--color-ink)]">{row[2]}</span>
            <span className="text-[13px] text-[var(--color-gray-600)]">{row[3]}</span>
          </div>
        ))}
      </div>

      <div className="mt-8">
        <LivingCostSim />
      </div>
    </section>
  );
}
