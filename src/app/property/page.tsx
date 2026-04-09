import type { Metadata } from "next";

import { PropertyROISim } from "@/components/simulator/PropertyROISim";

export const metadata: Metadata = {
  title: "베트남 부동산 투자 수익률",
  description: "도시별 부동산 수익률과 5년 ROI를 계산하는 KBizLink 계산기",
};

export default function PropertyPage() {
  return (
    <section className="section-shell section-gap">
      <div className="grid gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">
        <aside className="card-default p-6">
          <p className="text-[14px] font-semibold text-[var(--color-gray-600)]">
            비교 기준
          </p>
          <div className="mt-5 grid gap-4 text-[16px] text-[var(--color-gray-600)]">
            <p>월 임대료 기준 수익률</p>
            <p>5년 시세 상승 가정</p>
            <p>외국인 취득 구조 확인</p>
          </div>
        </aside>

        <div>
          <p className="font-data text-[14px] font-bold text-[var(--color-primary)]">
            Property
          </p>
          <h1 className="mt-4">부동산 수익률</h1>
          <p className="mt-4 max-w-[720px] text-[16px] text-[var(--color-gray-600)]">
            매입가와 임대료 기준으로 수익률을 계산합니다.
          </p>
        </div>
      </div>

      <div className="mt-10">
        <PropertyROISim />
      </div>
    </section>
  );
}
