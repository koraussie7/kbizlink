import type { Metadata } from "next";

import { BusinessCostSim } from "@/components/simulator/BusinessCostSim";

export const metadata: Metadata = {
  title: "베트남 법인설립 비용 계산기",
  description: "도시와 업종 기준으로 법인설립 비용을 비교하는 KBizLink 계산기",
};

const summaryCards = [
  { label: "도시 범위", value: "호치민 · 하노이 · 다낭" },
  { label: "초기 비용", value: "$2.0k-$4.5k" },
  { label: "월 고정비", value: "$0.7k-$3.4k" },
];

export default function BusinessPage() {
  return (
    <section className="section-shell section-gap">
      <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_320px]">
        <div>
          <p className="font-data text-[14px] font-bold text-[var(--color-primary)]">
            Business
          </p>
          <h1 className="mt-4">법인설립 비용</h1>
          <p className="mt-4 max-w-[720px] text-[16px] text-[var(--color-gray-600)]">
            도시와 업종 기준으로 초기 비용을 바로 계산합니다.
          </p>
        </div>

        <aside className="card-default p-6">
          <p className="text-[14px] font-semibold text-[var(--color-gray-600)]">빠른 비교</p>
          <div className="mt-5 grid gap-4">
            {summaryCards.map((item) => (
              <div key={item.label}>
                <p className="text-[14px] text-[var(--color-gray-600)]">{item.label}</p>
                <p className="mt-1 text-[18px] font-bold text-[var(--color-ink)]">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </aside>
      </div>

      <div className="mt-10">
        <BusinessCostSim />
      </div>
    </section>
  );
}
