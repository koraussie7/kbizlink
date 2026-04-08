import type { Metadata } from "next";

import { IndicatorBar } from "@/components/news/IndicatorBar";
import { NewsList } from "@/components/news/NewsList";
import { getIndicators, getInsightNews } from "@/lib/db/queries/news";

export const metadata: Metadata = {
  title: "베트남 뉴스·인사이트",
  description:
    "정책, 부동산, 노동, 비즈니스 뉴스를 도시별로 정리하고 주요 지표와 함께 보여주는 KBizLink 인사이트 페이지",
};

export default async function InsightPage() {
  const [indicators, newsItems] = await Promise.all([
    getIndicators(),
    getInsightNews(),
  ]);

  return (
    <section className="section-shell section-gap">
      <div className="max-w-[760px]">
        <p className="font-data text-[11px] font-bold tracking-[0.2px] text-[var(--color-primary)]">
          Phase 4 Foundation
        </p>
        <h1 className="mt-3">뉴스·인사이트</h1>
        <p className="mt-4 text-[13px] leading-6 text-[var(--color-gray-600)]">
          뉴스와 지표를 한 화면에서 확인할 수 있게 정리했습니다. 현재는 PostgreSQL
          조회를 우선 사용하고, 데이터가 비어 있으면 fallback 인사이트를 표시합니다.
        </p>
      </div>

      <div className="mt-8">
        <IndicatorBar items={indicators} />
      </div>

      <div className="mt-8">
        <NewsList items={newsItems} />
      </div>
    </section>
  );
}
