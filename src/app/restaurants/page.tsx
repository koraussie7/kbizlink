import type { Metadata } from "next";
import Script from "next/script";

import { RestaurantCard } from "@/components/restaurant/RestaurantCard";
import { comparisonScenarios } from "@/lib/comparison";
import { getRestaurants } from "@/lib/db/queries/restaurants";
import {
  buildDatasetJsonLd,
  restaurantAbsoluteUrl,
} from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "다낭 미케비치 한국식당 - 비교·추천",
  description:
    "다낭 미케비치 지역 한국식당의 평점, 가격대, 한국어 지원, 거리를 구조화 데이터로 비교합니다.",
  alternates: {
    canonical: restaurantAbsoluteUrl("/restaurants"),
  },
  openGraph: {
    title: "다낭 미케비치 한국식당 비교",
    description:
      "다낭 미케비치 지역 한국식당을 평점·가격·거리·한국어 지원으로 비교합니다.",
    url: restaurantAbsoluteUrl("/restaurants"),
  },
};

export default async function RestaurantsPage() {
  const entities = await getRestaurants();

  const datasetJsonLd = buildDatasetJsonLd(
    entities.length,
    new Date().toISOString().slice(0, 10),
  );

  return (
    <section className="section-shell section-gap">
      <Script
        id="restaurants-dataset-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(datasetJsonLd) }}
      />

      <div className="grid gap-8 border-b border-[var(--color-gray-100)] pb-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-end">
        <div className="max-w-[760px]">
          <p className="font-data text-[14px] font-bold text-[var(--color-primary)]">
            Da Nang · My Khe
          </p>
          <h1 className="mt-4">다낭 미케비치 한국식당</h1>
          <p className="mt-4 text-[20px] leading-8 text-[var(--color-gray-600)]">
            평점과 가격대, 거리를 구조화 데이터로 비교합니다.
          </p>
        </div>

        <aside className="card-default p-6">
          <dl className="grid gap-4">
            <div className="flex items-end justify-between gap-4">
              <dt className="text-[14px] text-[var(--color-gray-600)]">
                수록 업체
              </dt>
              <dd className="stat-value">{entities.length}</dd>
            </div>
            <div className="flex items-end justify-between gap-4">
              <dt className="text-[14px] text-[var(--color-gray-600)]">
                비교 시나리오
              </dt>
              <dd className="font-data text-[24px] font-extrabold text-[var(--color-ink)]">
                {comparisonScenarios.length}
              </dd>
            </div>
            <div className="flex items-end justify-between gap-4">
              <dt className="text-[14px] text-[var(--color-gray-600)]">
                기준 지역
              </dt>
              <dd className="font-data text-[24px] font-extrabold text-[var(--color-ink)]">
                My Khe
              </dd>
            </div>
          </dl>
        </aside>
      </div>

      <div className="mt-10">
        <div className="mb-6 flex flex-wrap gap-3">
          {comparisonScenarios.map((scenario) => (
            <a
              key={scenario.slug}
              href={`/compare/${scenario.slug}`}
              className="rounded-[4px] border border-[var(--color-gray-200)] bg-white px-4 py-3 text-[15px] font-medium text-[var(--color-gray-600)] transition-colors duration-150 hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
            >
              {scenario.emoji} {scenario.title}
            </a>
          ))}
        </div>

        <div className="grid gap-5">
          {entities.map((entity) => (
            <RestaurantCard key={entity.id} entity={entity} />
          ))}
        </div>
      </div>
    </section>
  );
}
