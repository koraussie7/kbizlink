import type { Metadata } from "next";

import { PropertyROISim } from "@/components/simulator/PropertyROISim";

export const metadata: Metadata = {
  title: "베트남 부동산 투자 수익률",
  description: "도시별 매입가와 임대료를 기준으로 5년 ROI를 비교하는 계산기",
};

const benchmarkCards = [
  {
    label: "핵심 지표",
    value: "연 임대 수익률",
    note: "월세 기준 현금흐름을 먼저 확인하고 시세 상승분을 별도로 해석합니다.",
  },
  {
    label: "해석 방식",
    value: "5년 누적 ROI",
    note: "단기 월세 수익과 중기 매각 시나리오를 동시에 비교합니다.",
  },
  {
    label: "주의 포인트",
    value: "관리비 · 구조",
    note: "수익률 수치보다 공실과 관리비, 소유 구조가 실제 결과를 크게 바꿉니다.",
  },
];

export default function PropertyPage() {
  return (
    <section className="section-shell section-gap">
      <div className="max-w-[760px]">
        <p className="font-data text-[11px] font-bold tracking-[0.2px] text-[var(--color-primary)]">
          Phase 2
        </p>
        <h1 className="mt-3">부동산 ROI</h1>
        <p className="mt-4 text-[13px] leading-6 text-[var(--color-gray-600)]">
          도시별 성장률 가정과 월세 수익을 분리해, 수익률이 어디서 만들어지는지 명확하게
          보이도록 구성했습니다.
        </p>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {benchmarkCards.map((item) => (
          <article key={item.label} className="card-default p-5">
            <p className="text-[11px] text-[var(--color-gray-600)]">{item.label}</p>
            <p className="mt-2 text-[16px] font-bold text-[var(--color-ink)]">{item.value}</p>
            <p className="mt-3 text-[12px] leading-5 text-[var(--color-gray-600)]">
              {item.note}
            </p>
          </article>
        ))}
      </div>

      <div className="mt-8">
        <PropertyROISim />
      </div>
    </section>
  );
}
