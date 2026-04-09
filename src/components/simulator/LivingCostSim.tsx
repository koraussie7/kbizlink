"use client";

import { useState } from "react";

import { Input } from "@/components/ui/input";
import { cities, type CitySlug } from "@/lib/constants/cities";
import { formatUsd } from "@/lib/format";
import {
  calculateLivingCost,
  type HousingStyle,
} from "@/lib/simulators/living-cost";

const housingOptions: { value: HousingStyle; label: string }[] = [
  { value: "central", label: "도심 아파트" },
  { value: "suburban", label: "외곽 거주" },
  { value: "serviced", label: "서비스 레지던스" },
];

const fieldClassName =
  "h-12 w-full rounded-[4px] border border-[var(--color-gray-200)] bg-[var(--color-gray-100)] px-4 text-[16px] text-[var(--color-ink)] outline-none transition-colors duration-150 focus:border-[var(--color-primary)]";

export function LivingCostSim() {
  const [city, setCity] = useState<CitySlug>("danang");
  const [householdSize, setHouseholdSize] = useState(2);
  const [housingStyle, setHousingStyle] = useState<HousingStyle>("central");

  const result = calculateLivingCost({
    city,
    householdSize,
    housingStyle,
  });
  const costRows = [
    { label: "주거비", value: result.rent },
    { label: "식비", value: result.food },
    { label: "교통", value: result.transport },
    { label: "의료", value: result.healthcare },
    { label: "여가", value: result.leisure },
  ];

  return (
    <div className="grid gap-6 xl:grid-cols-[320px_minmax(0,1fr)]">
      <section className="card-default p-6">
        <p className="font-data text-[14px] font-bold text-[var(--color-primary)]">
          Input
        </p>
        <h2 className="mt-3 text-[20px] font-bold text-[var(--color-ink)]">
          생활 조건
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
              가구원 수
            </span>
            <Input
              type="number"
              min={1}
              max={4}
              value={householdSize}
              onChange={(event) =>
                setHouseholdSize(Number(event.target.value) || 1)
              }
            />
          </label>

          <label className="grid gap-2">
            <span className="text-[14px] font-medium text-[var(--color-gray-600)]">
              주거 형태
            </span>
            <select
              value={housingStyle}
              onChange={(event) =>
                setHousingStyle(event.target.value as HousingStyle)
              }
              className={fieldClassName}
            >
              {housingOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </section>

      <section className="grid gap-4">
        <div className="rounded-[8px] border border-[#b8d4fe] bg-[var(--color-blue-light)] p-6">
          <p className="text-[14px] font-medium text-[var(--color-primary)]">
            예상 월 생활비
          </p>
          <p className="font-data mt-3 text-[32px] font-extrabold leading-[1.1] text-[var(--color-ink)]">
            {formatUsd(result.total)}
          </p>
        </div>

        <div className="overflow-hidden rounded-[8px] border border-[var(--color-gray-100)] bg-white">
          {costRows.map((item) => (
            <div
              key={item.label}
              className="flex items-center justify-between gap-4 border-t border-[var(--color-gray-100)] px-6 py-5 first:border-t-0"
            >
              <span className="text-[15px] text-[var(--color-gray-600)]">{item.label}</span>
              <span className="font-data text-[28px] font-extrabold leading-[1.1] text-[var(--color-ink)]">
                {formatUsd(item.value)}
              </span>
            </div>
          ))}
          <div className="flex items-center justify-between gap-4 border-t border-[var(--color-gray-100)] bg-[var(--color-paper)] px-6 py-5">
            <span className="text-[15px] font-semibold text-[var(--color-ink)]">
              연간 합계
            </span>
            <span className="font-data text-[28px] font-extrabold leading-[1.1] text-[var(--color-ink)]">
              {formatUsd(result.total * 12)}
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
