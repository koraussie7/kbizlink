import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { getCityBySlug, cities } from "@/lib/constants/cities";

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
    description: `${city.name} 법인설립, 부동산, 생활 정보를 준비 중입니다.`,
  };
}

export default function CityPage({ params }: CityPageProps) {
  const city = getCityBySlug(params.slug);

  if (!city) {
    notFound();
  }

  return (
    <section className="section-shell section-gap">
      <div className="max-w-[760px]">
        <p className="text-[11px] font-semibold tracking-[0.2px] text-[var(--color-gray-600)]">
          도시 허브
        </p>
        <h1 className="mt-3">{city.name}</h1>
        <p className="mt-4 text-[13px] leading-6 text-[var(--color-gray-600)]">
          {city.summary}
        </p>
      </div>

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
    </section>
  );
}
