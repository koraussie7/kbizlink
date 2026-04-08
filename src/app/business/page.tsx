import type { Metadata } from "next";

import { BusinessCostSim } from "@/components/simulator/BusinessCostSim";

export const metadata: Metadata = {
  title: "베트남 법인설립 비용 계산기",
  description: "도시별 법인설립 비용과 초기 운영비를 비교하는 시뮬레이터",
};

const highlights = [
  {
    label: "비용 민감도",
    value: "사무실 + 인건비",
    note: "도시와 업종 조합에서 가장 큰 차이를 만드는 구간",
  },
  {
    label: "검토 순서",
    value: "설립 → 임대 → 채용",
    note: "실제 초기 집행 순서에 맞춰 비용을 해석",
  },
  {
    label: "비교 도시",
    value: "호치민 · 하노이 · 다낭",
    note: "설립과 운영비를 동시에 비교하기 적합한 3개 도시",
  },
];

export default function BusinessPage() {
  return (
    <section className="section-shell section-gap">
      <div className="max-w-[760px]">
        <p className="font-data text-[11px] font-bold tracking-[0.2px] text-[var(--color-primary)]">
          Phase 2
        </p>
        <h1 className="mt-3">법인설립 비용</h1>
        <p className="mt-4 text-[13px] leading-6 text-[var(--color-gray-600)]">
          도시, 업종, 채용 인원 기준으로 초기 집행 비용을 빠르게 비교할 수 있게 구성했습니다.
          설명형 콘텐츠보다 실제 결정에 필요한 숫자를 먼저 배치했습니다.
        </p>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {highlights.map((item) => (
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
        <BusinessCostSim />
      </div>
    </section>
  );
}
