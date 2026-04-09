import type { Metadata } from "next";

import { IndicatorBar } from "@/components/news/IndicatorBar";
import { NewsList } from "@/components/news/NewsList";
import { getIndicators, getInsightNews } from "@/lib/db/queries/news";

export const metadata: Metadata = {
  title: "베트남 뉴스·인사이트 - KBizLink",
  description: "정책, 부동산, 노동, 비즈니스 뉴스를 핵심 숫자와 함께 정리합니다.",
};

export default async function InsightPage() {
  const [indicators, newsItems] = await Promise.all([
    getIndicators(),
    getInsightNews(),
  ]);

  return (
    <section className="section-shell section-gap">
      <div className="grid gap-8 border-b border-[var(--color-gray-100)] pb-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-end">
        <div className="max-w-[760px]">
          <p className="font-data text-[14px] font-bold text-[var(--color-primary)]">
            Insight
          </p>
          <h1 className="mt-4">최신 뉴스와 지표</h1>
          <p className="mt-4 text-[20px] leading-8 text-[var(--color-gray-600)]">
            뉴스는 짧게, 숫자는 크게 보여줍니다.
          </p>
        </div>

        <aside className="card-default p-6">
          <dl className="grid gap-4">
            <div className="flex items-end justify-between gap-4">
              <dt className="text-[14px] text-[var(--color-gray-600)]">핵심 지표</dt>
              <dd className="stat-value">{indicators.length}</dd>
            </div>
            <div className="flex items-end justify-between gap-4">
              <dt className="text-[14px] text-[var(--color-gray-600)]">뉴스 건수</dt>
              <dd className="font-data text-[24px] font-extrabold text-[var(--color-ink)]">
                {newsItems.length}
              </dd>
            </div>
          </dl>
        </aside>
      </div>

      <div className="mt-10">
        <IndicatorBar items={indicators} />
      </div>

      <div className="mt-12">
        <NewsList items={newsItems} />
      </div>
    </section>
  );
}
