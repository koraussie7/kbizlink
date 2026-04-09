"use client";

import { useState } from "react";

import { Input } from "@/components/ui/input";
import { cities, type CitySlug } from "@/lib/constants/cities";
import { formatPercent, formatUsd } from "@/lib/format";
import {
  calculatePropertyROI,
  type PropertyType,
} from "@/lib/simulators/property-roi";

const propertyTypes: { value: PropertyType; label: string }[] = [
  { value: "apartment", label: "아파트" },
  { value: "villa", label: "빌라" },
  { value: "townhouse", label: "타운하우스" },
];

const fieldClassName =
  "h-12 w-full rounded-[4px] border border-[var(--color-gray-200)] bg-[var(--color-gray-100)] px-4 text-[16px] text-[var(--color-ink)] outline-none transition-colors duration-150 focus:border-[var(--color-primary)]";

export function PropertyROISim() {
  const [city, setCity] = useState<CitySlug>("hochiminh");
  const [type, setType] = useState<PropertyType>("apartment");
  const [purchasePrice, setPurchasePrice] = useState(220000);
  const [monthlyRent, setMonthlyRent] = useState(1200);

  const result = calculatePropertyROI({
    city,
    type,
    purchasePrice,
    monthlyRent,
  });

  return (
    <div className="grid gap-6 xl:grid-cols-[320px_minmax(0,1fr)]">
      <section className="card-default p-6">
        <p className="font-data text-[14px] font-bold text-[var(--color-primary)]">
          Input
        </p>
        <h2 className="mt-3 text-[20px] font-bold text-[var(--color-ink)]">
          투자 조건
        </h2>

        <div className="mt-6 grid gap-4">
          <label className="grid gap-2">
            <span className="text-[14px] font-medium text-[var(--color-gray-600)]">
              도시
            </span>
            <select
              value={city}
              onChange={(event) => setCity(event.target.value as CitySlug)}
              className={fieldClassName}
            >
              {cities.map((option) => (
                <option key={option.slug} value={option.slug}>
                  {option.name}
                </option>
              ))}
            </select>
          </label>

          <label className="grid gap-2">
            <span className="text-[14px] font-medium text-[var(--color-gray-600)]">
              자산 유형
            </span>
            <select
              value={type}
              onChange={(event) => setType(event.target.value as PropertyType)}
              className={fieldClassName}
            >
              {propertyTypes.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          <label className="grid gap-2">
            <span className="text-[14px] font-medium text-[var(--color-gray-600)]">
              매입가
            </span>
            <Input
              type="number"
              min={50000}
              step={10000}
              value={purchasePrice}
              onChange={(event) =>
                setPurchasePrice(Number(event.target.value) || 0)
              }
            />
          </label>

          <label className="grid gap-2">
            <span className="text-[14px] font-medium text-[var(--color-gray-600)]">
              월 임대료
            </span>
            <Input
              type="number"
              min={300}
              step={50}
              value={monthlyRent}
              onChange={(event) => setMonthlyRent(Number(event.target.value) || 0)}
            />
          </label>
        </div>
      </section>

      <section className="grid gap-4">
        <div className="rounded-[8px] border border-[#b8d4fe] bg-[var(--color-blue-light)] p-6">
          <p className="text-[14px] font-medium text-[var(--color-primary)]">
            5년 총 ROI
          </p>
          <p className="font-data mt-3 text-[32px] font-extrabold leading-[1.1] text-[var(--color-ink)]">
            {formatPercent(result.totalROI)}
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <article className="card-default p-6">
            <p className="text-[14px] text-[var(--color-gray-600)]">연 임대 수익률</p>
            <p className="font-data mt-3 text-[28px] font-extrabold text-[var(--color-ink)]">
              {formatPercent(result.annualYield)}
            </p>
          </article>
          <article className="card-default p-6">
            <p className="text-[14px] text-[var(--color-gray-600)]">5년 시세 차익</p>
            <p className="font-data mt-3 text-[28px] font-extrabold text-[var(--color-ink)]">
              {formatUsd(result.fiveYearAppreciation)}
            </p>
          </article>
        </div>

        <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_280px]">
          <article className="card-default p-6">
            <h2 className="text-[20px] font-bold text-[var(--color-ink)]">소유 구조</h2>
            <p className="mt-3 text-[18px] font-semibold text-[var(--color-ink)]">
              {result.foreignOwnership ? "외국인 소유 가능" : "구조 검토 필요"}
            </p>
            <p className="mt-4 text-[16px] leading-7 text-[var(--color-gray-600)]">
              아파트는 단순하고, 개발형 자산은 법무 구조를 먼저 확인해야 합니다.
            </p>
          </article>

          <article className="card-default p-6">
            <h2 className="text-[20px] font-bold text-[var(--color-ink)]">체크</h2>
            <ul className="mt-4 grid gap-3 text-[16px] leading-7 text-[var(--color-gray-600)]">
              <li>관리비와 공실 구간을 먼저 넣습니다.</li>
              <li>성장률은 보수적으로 잡습니다.</li>
              <li>매각 비용까지 포함해 봅니다.</li>
            </ul>
          </article>
        </div>
      </section>
    </div>
  );
}
