import type { Metadata } from "next";

import { LivingCostSim } from "@/components/simulator/LivingCostSim";

export const metadata: Metadata = {
  title: "베트남 은퇴 생활비 비교",
  description: "도시별 생활비와 주거비를 비교하는 KBizLink 생활비 계산기",
};

const comparisonRows = [
  ["호치민", "$1,050", "$960", "의료 접근성 높음"],
  ["하노이", "$920", "$910", "행정·의료 균형"],
  ["다낭", "$720", "$790", "생활비 안정적"],
  ["나트랑", "$680", "$765", "해안 거주 선호"],
  ["푸꾸옥", "$860", "$890", "리조트 프리미엄 반영"],
];

export default function RetirePage() {
  return (
    <section className="section-shell section-gap">
      <div className="max-w-[760px]">
        <p className="font-data text-[14px] font-bold text-[var(--color-primary)]">
          Retire
        </p>
        <h1 className="mt-4">은퇴·이주 생활비</h1>
        <p className="mt-4 text-[16px] text-[var(--color-gray-600)]">
          도시별 주거비와 월 생활비를 함께 비교합니다.
        </p>
      </div>

      <div className="mt-10 overflow-hidden rounded-[8px] border border-[var(--color-gray-100)] bg-white">
        <div className="grid grid-cols-[120px_160px_160px_1fr] gap-6 border-b border-[var(--color-gray-100)] bg-[var(--color-gray-100)] px-6 py-4">
          <span className="text-[13px] font-semibold tracking-[0.4px] text-[var(--color-gray-600)]">
            도시
          </span>
          <span className="text-[13px] font-semibold tracking-[0.4px] text-[var(--color-gray-600)]">
            주거비
          </span>
          <span className="text-[13px] font-semibold tracking-[0.4px] text-[var(--color-gray-600)]">
            월 생활비
          </span>
          <span className="text-[13px] font-semibold tracking-[0.4px] text-[var(--color-gray-600)]">
            메모
          </span>
        </div>

        {comparisonRows.map((row) => (
          <div
            key={row[0]}
            className="grid grid-cols-[120px_160px_160px_1fr] gap-6 border-t border-[var(--color-gray-100)] px-6 py-5 first:border-t-0"
          >
            <span className="text-[15px] font-semibold text-[var(--color-ink)]">{row[0]}</span>
            <span className="font-data text-[15px] text-[var(--color-ink)]">{row[1]}</span>
            <span className="font-data text-[15px] text-[var(--color-ink)]">{row[2]}</span>
            <span className="text-[15px] text-[var(--color-gray-600)]">{row[3]}</span>
          </div>
        ))}
      </div>

      <div className="mt-10">
        <LivingCostSim />
      </div>
    </section>
  );
}
