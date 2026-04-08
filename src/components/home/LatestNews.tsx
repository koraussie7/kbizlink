import Link from "next/link";

import { SectionHeader } from "@/components/layout/SectionHeader";
import { Button } from "@/components/ui/button";

const featuredNews = {
  category: "정책",
  title: "호치민 제조업 단지 임대료가 1분기 기준 추가 조정됐습니다.",
  summary:
    "수출형 진출 기업은 장기 임대 계약 조건과 인프라 접근성을 함께 비교해야 합니다.",
  source: "KOTRA",
  date: "2026.04.07",
};

const newsItems = [
  {
    category: "부동산",
    title: "다낭 해안권 단기 임대 수익률이 전년 대비 개선됐습니다.",
    summary:
      "관광 회복 구간에서는 공실률보다 관리비와 세금 구조를 먼저 확인해야 합니다.",
    source: "VNExpress",
    date: "2026.04.06",
    badge: "AI 요약",
  },
  {
    category: "노동",
    title: "북부 제조업 채용 시장에서 기술직 임금 경쟁이 강화되고 있습니다.",
    summary:
      "하노이 인접 산업단지 기준으로 숙련 인력 확보 비용이 다시 상승하는 추세입니다.",
    source: "KOTRA",
    date: "2026.04.05",
    badge: "전문가 검토",
  },
];

export function LatestNews() {
  return (
    <section className="section-shell section-gap">
      <div className="grid gap-6 lg:grid-cols-[220px_1fr] lg:gap-12">
        <div>
          <SectionHeader title="최신 인사이트" href="/insight" className="mb-3" />
          <p className="max-w-[210px] text-[13px] leading-6 text-[var(--color-gray-600)]">
            정책과 시장 변화는 카드형보다 리포트형 목록으로 빠르게 훑을 수 있게 구성했습니다.
          </p>
        </div>

        <div className="grid gap-4 xl:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
          <article className="card-default p-6">
            <div className="flex items-center justify-between gap-3 border-b border-[var(--color-gray-100)] pb-4">
              <span className="text-[11px] font-semibold text-[var(--color-primary)]">
                {featuredNews.category}
              </span>
              <span className="text-[11px] text-[var(--color-gray-600)]">
                {featuredNews.date}
              </span>
            </div>

            <h3 className="mt-6 max-w-[430px] text-[22px] font-extrabold leading-[1.32] tracking-[-0.4px] text-[var(--color-ink)]">
              {featuredNews.title}
            </h3>

            <p className="mt-4 max-w-[455px] text-[13px] leading-6 text-[var(--color-gray-600)]">
              {featuredNews.summary}
            </p>

            <div className="mt-7 flex items-center gap-3 text-[11px] text-[var(--color-gray-600)]">
              <span>{featuredNews.source}</span>
              <span className="h-1 w-1 rounded-full bg-[var(--color-gray-400)]" />
              <span>주간 헤드라인</span>
            </div>

            <div className="mt-8">
              <Button asChild variant="outline">
                <Link href="/insight">인사이트 더 보기</Link>
              </Button>
            </div>
          </article>

          <div className="overflow-hidden rounded-[8px] border border-[var(--color-gray-100)] bg-white">
            <div className="hidden grid-cols-[90px_1fr_95px_90px] gap-4 border-b border-[var(--color-gray-100)] bg-[var(--color-gray-100)] px-5 py-3 md:grid">
              <span className="text-[11px] font-semibold uppercase tracking-[0.5px] text-[var(--color-gray-600)]">
                분류
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.5px] text-[var(--color-gray-600)]">
                제목
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.5px] text-[var(--color-gray-600)]">
                출처
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.5px] text-[var(--color-gray-600)]">
                발행일
              </span>
            </div>

            {newsItems.map((item) => (
              <article
                key={item.title}
                className="grid gap-3 border-t border-[var(--color-gray-100)] px-5 py-5 first:border-t-0 md:grid-cols-[90px_1fr_95px_90px] md:items-start md:gap-4"
              >
                <div className="text-[11px] font-semibold text-[var(--color-primary)]">
                  {item.category}
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="text-[13px] font-bold text-[var(--color-ink)]">
                      {item.title}
                    </h4>
                    <span
                      className={
                        item.badge === "AI 요약"
                          ? "inline-flex rounded-[3px] bg-[var(--color-green-light)] px-2 py-[2px] text-[10px] font-bold text-[var(--color-success)]"
                          : "inline-flex rounded-[3px] bg-[var(--color-blue-light)] px-2 py-[2px] text-[10px] font-bold text-[var(--color-primary)]"
                      }
                    >
                      {item.badge}
                    </span>
                  </div>
                  <p className="mt-2 text-[13px] leading-6 text-[var(--color-gray-600)]">
                    {item.summary}
                  </p>
                </div>
                <div className="text-[11px] text-[var(--color-gray-600)]">{item.source}</div>
                <div className="text-[11px] text-[var(--color-gray-600)]">{item.date}</div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
