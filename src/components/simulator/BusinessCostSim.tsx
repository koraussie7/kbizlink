"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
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
  "h-11 w-full rounded-[4px] border border-[var(--color-gray-200)] bg-[var(--color-gray-100)] px-3 text-[13px] text-[var(--color-ink)] outline-none transition-colors duration-150 focus:border-[var(--color-primary)]";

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
    { label: "등록 대행", range: result.registration },
    { label: "사무실 임대(월)", range: result.officeRent },
    { label: "인건비(월)", range: result.staffCost },
    { label: "회계 비용(월)", range: result.accounting },
  ];

  return (
    <div className="grid gap-6 xl:grid-cols-[360px_minmax(0,1fr)]">
      <section className="card-default p-6">
        <div className="border-b border-[var(--color-gray-100)] pb-4">
          <p className="text-[11px] font-semibold text-[var(--color-primary)]">
            입력 조건
          </p>
          <h2 className="mt-2 text-[22px]">법인설립 비용 계산기</h2>
        </div>

        <div className="mt-5 grid gap-4">
          <label className="grid gap-2">
            <span className="text-[11px] font-semibold text-[var(--color-gray-600)]">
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
            <span className="text-[11px] font-semibold text-[var(--color-gray-600)]">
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
            <span className="text-[11px] font-semibold text-[var(--color-gray-600)]">
              투자금(USD)
            </span>
            <Input
              type="number"
              min={10000}
              step={5000}
              value={capital}
              onChange={(event) => setCapital(Number(event.target.value) || 0)}
              className="h-11"
            />
          </label>

          <label className="grid gap-2">
            <span className="text-[11px] font-semibold text-[var(--color-gray-600)]">
              초기 채용 인원
            </span>
            <Input
              type="number"
              min={1}
              max={30}
              value={employees}
              onChange={(event) => setEmployees(Number(event.target.value) || 1)}
              className="h-11"
            />
          </label>
        </div>

        <div className="mt-6 rounded-[8px] border border-[var(--color-gray-100)] bg-[var(--color-paper)] p-4">
          <p className="text-[11px] text-[var(--color-gray-600)]">자본 커버율</p>
          <p className="font-data mt-1 text-[22px] font-extrabold text-[var(--color-ink)]">
            {formatNumber(capitalCoverage)}%
          </p>
          <p className="mt-2 text-[12px] leading-5 text-[var(--color-gray-600)]">
            입력한 투자금이 최대 초기비용 기준 어느 정도를 커버하는지 보여줍니다.
          </p>
        </div>

        <div className="mt-6">
          <Button type="button" variant="outline" className="w-full">
            설정값 검토
          </Button>
        </div>
      </section>

      <section className="grid gap-4">
        <div className="rounded-[8px] border border-[#b8d4fe] bg-[var(--color-blue-light)] p-6">
          <p className="text-[11px] font-semibold text-[var(--color-primary)]">
            예상 초기비용
          </p>
          <p className="font-data mt-2 text-[30px] font-extrabold text-[var(--color-ink)]">
            {formatUsd(result.totalInitial.min)} - {formatUsd(result.totalInitial.max)}
          </p>
          <p className="mt-3 max-w-[520px] text-[13px] leading-6 text-[var(--color-gray-600)]">
            설립 대행, 사무실 3개월, 인건비 2개월, 회계 비용 3개월 기준입니다.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {resultCards.map((item) => (
            <article key={item.label} className="card-default p-5">
              <p className="text-[11px] text-[var(--color-gray-600)]">{item.label}</p>
              <p className="font-data mt-2 text-[22px] font-extrabold text-[var(--color-ink)]">
                {formatUsd(item.range.min)} - {formatUsd(item.range.max)}
              </p>
            </article>
          ))}
        </div>

        <div className="card-default p-5">
          <p className="text-[11px] font-semibold text-[var(--color-gray-600)]">
            해석 포인트
          </p>
          <ul className="mt-3 grid gap-2 text-[13px] leading-6 text-[var(--color-gray-600)]">
            <li>도시가 바뀌면 등록비보다 사무실 임대 차이가 먼저 커집니다.</li>
            <li>제조와 IT는 인건비 민감도가 높아 인원 수에 따라 총액 차이가 크게 벌어집니다.</li>
            <li>투자금이 커질수록 설립 서류와 자문 범위가 늘어 등록비 상단이 올라갑니다.</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
