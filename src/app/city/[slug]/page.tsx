import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ListingGrid } from "@/components/directory/ListingGrid";
import { CityFilterTabs } from "@/components/layout/CityFilterTabs";
import { getCityBySlug, cities } from "@/lib/constants/cities";
import { getBusinessesByCity } from "@/lib/db/queries/businesses";
import { absoluteUrl } from "@/lib/seo";

interface CityPageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return cities.map((city) => ({ slug: city.slug }));
}

export function generateMetadata({ params }: CityPageProps): Metadata {
  const city = getCityBySlug(params.slug);

  if (!city) {
    return {};
  }

  return {
    title: `${city.name} 비즈니스 가이드`,
    description: `${city.name} 법인설립, 부동산, 생활비 비교를 한 화면에서 정리한 도시 허브 페이지`,
    alternates: {
      canonical: absoluteUrl(`/city/${city.slug}`),
    },
    openGraph: {
      title: `${city.name} 비즈니스 가이드 | KBizLink`,
      description: `${city.name} 법인설립, 부동산, 생활비 비교를 한 화면에서 정리한 도시 허브 페이지`,
      url: absoluteUrl(`/city/${city.slug}`),
    },
  };
}

export default async function CityPage({ params }: CityPageProps) {
  const city = getCityBySlug(params.slug);

  if (!city) {
    notFound();
  }

  const localBusinesses = (await getBusinessesByCity(city.slug)).slice(0, 3);

  return (
    <>
      <CityFilterTabs activeCity={city.slug} />

      <section className="section-shell section-gap">
        <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_320px]">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.2px] text-[var(--color-gray-600)]">
              도시 허브
            </p>
            <h1 className="mt-3">{city.name}</h1>
            <p className="mt-4 max-w-[760px] text-[13px] leading-6 text-[var(--color-gray-600)]">
              {city.summary}
            </p>

            <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {city.stats.map((stat) => (
                <div key={stat.label} className="card-default p-5">
                  <p className="text-[11px] text-[var(--color-gray-600)]">{stat.label}</p>
                  <p className="font-data mt-2 text-[20px] font-extrabold text-[var(--color-ink)]">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <aside className="card-default h-fit p-5">
            <p className="text-[11px] font-semibold text-[var(--color-primary)]">빠른 판단</p>
            <ul className="mt-3 grid gap-3 text-[13px] leading-6 text-[var(--color-gray-600)]">
              <li>{city.name} 비교를 시작할 때는 먼저 비용 구조와 투자 회수 속도를 함께 보세요.</li>
              <li>법인설립, 부동산, 생활비 세 축을 같이 검토해야 도시 선택이 더 정확해집니다.</li>
              <li>도시별 검토 뒤에는 시뮬레이터와 디렉토리 파트너를 연결해 실행 계획으로 넘길 수 있습니다.</li>
            </ul>
          </aside>
        </div>

        <div className="mt-10">
          <div className="mb-5 flex items-center justify-between gap-4">
            <h2 className="text-[16px] font-bold text-[var(--color-ink)]">
              {city.name} 추천 파트너
            </h2>
            <span className="text-[11px] text-[var(--color-gray-600)]">
              Phase 3 디렉토리 연동
            </span>
          </div>
          <ListingGrid items={localBusinesses} />
        </div>
      </section>
    </>
  );
}
