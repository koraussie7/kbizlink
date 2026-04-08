import Link from "next/link";

import { SectionHeader } from "@/components/layout/SectionHeader";
import { cities } from "@/lib/constants/cities";

const headers = ["도시", "설립 비용", "사무실 임대", "임대 수익률", "판단 메모"];

export function CityCompareGrid() {
  return (
    <section className="section-shell section-gap">
      <div className="grid gap-6 lg:grid-cols-[220px_1fr] lg:gap-12">
        <div>
          <SectionHeader title="도시별 비교" href="/business" className="mb-3" />
          <p className="max-w-[210px] text-[13px] leading-6 text-[var(--color-gray-600)]">
            도시별 핵심 지표를 같은 표에 배치해 설명보다 수치가 먼저 보이도록 정리했습니다.
          </p>
        </div>

        <div className="overflow-hidden rounded-[8px] border border-[var(--color-gray-100)] bg-white">
          <div className="hidden grid-cols-[140px_150px_140px_130px_1fr] gap-4 border-b border-[var(--color-gray-100)] bg-[var(--color-gray-100)] px-5 py-3 md:grid">
            {headers.map((header) => (
              <span
                key={header}
                className="text-[11px] font-semibold uppercase tracking-[0.5px] text-[var(--color-gray-600)]"
              >
                {header}
              </span>
            ))}
          </div>

          <div className="divide-y divide-[var(--color-gray-100)]">
            {cities.map((city) => (
              <Link
                key={city.slug}
                href={`/city/${city.slug}`}
                className="grid gap-3 px-5 py-5 transition-colors duration-150 hover:bg-[var(--color-paper)] md:grid-cols-[140px_150px_140px_130px_1fr] md:items-center md:gap-4"
              >
                <div className="flex items-center gap-3">
                  <span
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: city.color }}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[13px] font-bold text-[var(--color-ink)]">{city.name}</p>
                    <p className="text-[10px] tracking-[0.2px] text-[var(--color-gray-400)]">
                      {city.slug}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 md:block">
                  <span className="text-[11px] text-[var(--color-gray-600)] md:hidden">
                    설립 비용
                  </span>
                  <span className="stat-value text-[16px] text-[var(--color-ink)]">
                    {city.stats[0]?.value}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4 md:block">
                  <span className="text-[11px] text-[var(--color-gray-600)] md:hidden">
                    사무실 임대
                  </span>
                  <span className="stat-value text-[16px] text-[var(--color-ink)]">
                    {city.stats[1]?.value}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4 md:block">
                  <span className="text-[11px] text-[var(--color-gray-600)] md:hidden">
                    임대 수익률
                  </span>
                  <span className="stat-value text-[16px] text-[var(--color-ink)]">
                    {city.stats[2]?.value}
                  </span>
                </div>

                <p className="text-[12px] leading-5 text-[var(--color-gray-600)]">
                  {city.summary}
                </p>
              </Link>
            ))}
          </div>

          <div className="flex items-center justify-between gap-4 border-t border-[var(--color-gray-100)] bg-[var(--color-paper)] px-5 py-3">
            <p className="text-[11px] text-[var(--color-gray-600)]">
              기준값은 홈 화면 요약용 샘플 데이터입니다.
            </p>
            <span className="text-[10px] font-medium text-[var(--color-gray-400)]">
              상세 계산은 시뮬레이터에서 확인
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
