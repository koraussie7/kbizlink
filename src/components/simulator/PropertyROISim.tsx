"use client";

import { useState } from "react";

import { Input } from "@/components/ui/input";
import { formatPercent, formatUsd } from "@/lib/format";
import { cities, type CitySlug } from "@/lib/constants/cities";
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
  "h-11 w-full rounded-[4px] border border-[var(--color-gray-200)] bg-[var(--color-gray-100)] px-3 text-[13px] text-[var(--color-ink)] outline-none transition-colors duration-150 focus:border-[var(--color-primary)]";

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
    <div className="grid gap-6 xl:grid-cols-[360px_minmax(0,1fr)]">
      <section className="card-default p-6">
        <div className="border-b border-[var(--color-gray-100)] pb-4">
          <p className="text-[11px] font-semibold text-[var(--color-primary)]">
            입력 조건
          </p>
          <h2 className="mt-2 text-[22px]">부동산 ROI 계산기</h2>
        </div>

        <div className="mt-5 grid gap-4">
          <label className="grid gap-2">
            <span className="text-[11px] font-semibold text-[var(--color-gray-600)]">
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
            <span className="text-[11px] font-semibold text-[var(--color-gray-600)]">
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
            <span className="text-[11px] font-semibold text-[var(--color-gray-600)]">
              매입가(USD)
            </span>
            <Input
              type="number"
              min={50000}
              step={10000}
              value={purchasePrice}
              onChange={(event) =>
                setPurchasePrice(Number(event.target.value) || 0)
              }
              className="h-11"
            />
          </label>

          <label className="grid gap-2">
            <span className="text-[11px] font-semibold text-[var(--color-gray-600)]">
              월 임대료(USD)
            </span>
            <Input
              type="number"
              min={300}
              step={50}
              value={monthlyRent}
              onChange={(event) => setMonthlyRent(Number(event.target.value) || 0)}
              className="h-11"
            />
          </label>
        </div>
      </section>

      <section className="grid gap-4">
        <div className="rounded-[8px] border border-[#b8d4fe] bg-[var(--color-blue-light)] p-6">
          <p className="text-[11px] font-semibold text-[var(--color-primary)]">
            5년 총 ROI
          </p>
          <p className="font-data mt-2 text-[30px] font-extrabold text-[var(--color-ink)]">
            {formatPercent(result.totalROI)}
          </p>
          <p className="mt-3 text-[13px] leading-6 text-[var(--color-gray-600)]">
            월세 수익 5년치와 도시별 성장률 가정을 합산한 기준입니다.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <article className="card-default p-5">
            <p className="text-[11px] text-[var(--color-gray-600)]">연 임대 수익률</p>
            <p className="font-data mt-2 text-[22px] font-extrabold text-[var(--color-ink)]">
              {formatPercent(result.annualYield)}
            </p>
          </article>
          <article className="card-default p-5">
            <p className="text-[11px] text-[var(--color-gray-600)]">5년 시세 상승분</p>
            <p className="font-data mt-2 text-[22px] font-extrabold text-[var(--color-ink)]">
              {formatUsd(result.fiveYearAppreciation)}
            </p>
          </article>
        </div>

        <div className="grid gap-4 md:grid-cols-[1fr_280px]">
          <article className="card-default p-5">
            <p className="text-[11px] font-semibold text-[var(--color-gray-600)]">
              외국인 접근성
            </p>
            <p className="mt-2 text-[16px] font-bold text-[var(--color-ink)]">
              {result.foreignOwnership ? "상대적으로 단순" : "구조 검토 필요"}
            </p>
            <p className="mt-3 text-[13px] leading-6 text-[var(--color-gray-600)]">
              아파트는 일반적으로 검토가 단순하고, 토지권이 걸린 자산은 구조 설계가 더 중요합니다.
            </p>
          </article>

          <article className="card-default p-5">
            <p className="text-[11px] font-semibold text-[var(--color-gray-600)]">
              체크 포인트
            </p>
            <ul className="mt-3 grid gap-2 text-[12px] leading-5 text-[var(--color-gray-600)]">
              <li>공실률보다 관리비 구조를 먼저 확인</li>
              <li>도시별 성장률은 보수적으로 가정</li>
              <li>매각 전략까지 포함해 ROI 해석</li>
            </ul>
          </article>
        </div>
      </section>
    </div>
  );
}
