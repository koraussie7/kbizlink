"use client";

import { useState } from "react";

import { Input } from "@/components/ui/input";
import { formatNumber, formatUsd } from "@/lib/format";
import {
  calculateBusinessCost,
  type BusinessCity,
  type BusinessIndustry,
} from "@/lib/simulators/business-cost";

const cityOptions: { value: BusinessCity; label: string }[] = [
  { value: "hochiminh", label: "호치민" },
  { value: "hanoi", label: "하노이" },
  { value: "danang", label: "다낭" },
];

const industryOptions: { value: BusinessIndustry; label: string }[] = [
  { value: "trade", label: "무역" },
  { value: "manufacturing", label: "제조" },
  { value: "fnb", label: "F&B" },
  { value: "it", label: "IT" },
];

const fieldClassName =
  "h-12 w-full rounded-[4px] border border-[var(--color-gray-200)] bg-[var(--color-gray-100)] px-4 text-[16px] text-[var(--color-ink)] outline-none transition-colors duration-150 focus:border-[var(--color-primary)]";

export function BusinessCostSim() {
  const [city, setCity] = useState<BusinessCity>("hochiminh");
  const [industry, setIndustry] = useState<BusinessIndustry>("trade");
  const [capital, setCapital] = useState(50000);
  const [employees, setEmployees] = useState(4);

  const result = calculateBusinessCost({
    city,
    industry,
    capital,
    employees,
  });
  const capitalCoverage = Math.round((capital / result.totalInitial.max) * 100);
  const resultCards = [
    { label: "등록 비용", range: result.registration },
    { label: "월 사무실 임대", range: result.officeRent },
    { label: "월 인건비", range: result.staffCost },
    { label: "월 회계 비용", range: result.accounting },
  ];

  return (
    <div className="grid gap-6 xl:grid-cols-[320px_minmax(0,1fr)]">
      <section className="card-default p-6">
        <p className="font-data text-[14px] font-bold text-[var(--color-primary)]">
          Input
        </p>
        <h2 className="mt-3 text-[20px] font-bold text-[var(--color-ink)]">
          조건 입력
        </h2>

        <div className="mt-6 grid gap-4">
          <label className="grid gap-2">
            <span className="text-[14px] font-medium text-[var(--color-gray-600)]">
              도시
            </span>
            <select
              value={city}
              onChange={(event) => setCity(event.target.value as BusinessCity)}
              className={fieldClassName}
            >
              {cityOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          <label className="grid gap-2">
            <span className="text-[14px] font-medium text-[var(--color-gray-600)]">
              업종
            </span>
            <select
              value={industry}
              onChange={(event) =>
                setIndustry(event.target.value as BusinessIndustry)
              }
              className={fieldClassName}
            >
              {industryOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          <label className="grid gap-2">
            <span className="text-[14px] font-medium text-[var(--color-gray-600)]">
              자본금
            </span>
            <Input
              type="number"
              min={10000}
              step={5000}
              value={capital}
              onChange={(event) => setCapital(Number(event.target.value) || 0)}
            />
          </label>

          <label className="grid gap-2">
            <span className="text-[14px] font-medium text-[var(--color-gray-600)]">
              채용 인원
            </span>
            <Input
              type="number"
              min={1}
              max={30}
              value={employees}
              onChange={(event) => setEmployees(Number(event.target.value) || 1)}
            />
          </label>
        </div>

        <div className="mt-6 rounded-[8px] bg-[var(--color-paper)] p-5">
          <p className="text-[14px] text-[var(--color-gray-600)]">자본금 커버율</p>
          <p className="stat-value mt-2">{formatNumber(capitalCoverage)}%</p>
        </div>
      </section>

      <section className="grid gap-4">
        <div className="rounded-[8px] border border-[#b8d4fe] bg-[var(--color-blue-light)] p-6">
          <p className="text-[14px] font-medium text-[var(--color-primary)]">
            초기 비용
          </p>
          <p className="font-data mt-3 text-[32px] font-extrabold leading-[1.1] text-[var(--color-ink)]">
            {formatUsd(result.totalInitial.min)} - {formatUsd(result.totalInitial.max)}
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {resultCards.map((item) => (
            <article key={item.label} className="card-default p-6">
              <p className="text-[14px] text-[var(--color-gray-600)]">{item.label}</p>
              <p className="font-data mt-3 text-[28px] font-extrabold leading-[1.1] text-[var(--color-ink)]">
                {formatUsd(item.range.min)} - {formatUsd(item.range.max)}
              </p>
            </article>
          ))}
        </div>

        <div className="card-default p-6">
          <h2 className="text-[20px] font-bold text-[var(--color-ink)]">빠른 확인</h2>
          <ul className="mt-4 grid gap-3 text-[16px] leading-7 text-[var(--color-gray-600)]">
            <li>도시가 바뀌면 등록비와 임대료 차이가 먼저 벌어집니다.</li>
            <li>제조와 IT는 인원 수에 따라 월 고정비 차이가 큽니다.</li>
            <li>자본금이 넉넉할수록 초기 서류 범위가 넓어집니다.</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
