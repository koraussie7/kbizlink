import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ListingGrid } from "@/components/directory/ListingGrid";
import { CityFilterTabs } from "@/components/layout/CityFilterTabs";
import { cities, getCityBySlug } from "@/lib/constants/cities";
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
    title: `${city.name} 비즈니스 가이드 - KBizLink`,
    description: `${city.name} 법인설립, 부동산, 생활비, 파트너 정보를 한 화면에서 정리합니다.`,
    alternates: {
      canonical: absoluteUrl(`/city/${city.slug}`),
    },
    openGraph: {
      title: `${city.name} 비즈니스 가이드 | KBizLink`,
      description: `${city.name} 법인설립, 부동산, 생활비, 파트너 정보를 한 화면에서 정리합니다.`,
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
        <div className="grid gap-8 border-b border-[var(--color-gray-100)] pb-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-end">
          <div className="max-w-[760px]">
            <p
              className="font-data text-[14px] font-bold"
              style={{ color: city.color }}
            >
              City Hub
            </p>
            <h1 className="mt-4">{city.name}</h1>
            <p className="mt-4 text-[20px] leading-8 text-[var(--color-gray-600)]">
              {city.summary}
            </p>
          </div>

          <aside className="card-default p-6">
            <dl className="grid gap-4">
              <div className="flex items-end justify-between gap-4">
                <dt className="text-[14px] text-[var(--color-gray-600)]">추천 파트너</dt>
                <dd className="stat-value">{localBusinesses.length}</dd>
              </div>
              <div className="flex items-end justify-between gap-4">
                <dt className="text-[14px] text-[var(--color-gray-600)]">대표 컬러</dt>
                <dd
                  className="font-data text-[24px] font-extrabold"
                  style={{ color: city.color }}
                >
                  {city.emoji}
                </dd>
              </div>
            </dl>
          </aside>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {city.stats.map((stat) => (
            <article key={stat.label} className="card-default p-6">
              <p className="text-[14px] text-[var(--color-gray-600)]">{stat.label}</p>
              <p className="stat-value mt-3">{stat.value}</p>
            </article>
          ))}
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div>
            <div className="mb-5 flex items-end justify-between gap-4">
              <h2>추천 업체</h2>
              <span className="text-[14px] text-[var(--color-gray-600)]">
                {city.name} 기준
              </span>
            </div>
            <ListingGrid items={localBusinesses} />
          </div>

          <aside className="card-default h-fit p-6">
            <h2 className="text-[20px] font-bold text-[var(--color-ink)]">빠른 확인</h2>
            <ul className="mt-4 grid gap-3 text-[16px] leading-7 text-[var(--color-gray-600)]">
              <li>법인설립 비용과 사무실 임대를 먼저 봅니다.</li>
              <li>생활비와 수익률 차이를 같이 봅니다.</li>
              <li>도시별 파트너 목록으로 바로 연결합니다.</li>
            </ul>
          </aside>
        </div>
      </section>
    </>
  );
}
