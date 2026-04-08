"use client";

import { useState } from "react";

import { Input } from "@/components/ui/input";
import {
  getVisaRecommendation,
  type VisaPurpose,
} from "@/lib/simulators/visa-finder";

const purposeOptions: { value: VisaPurpose; label: string }[] = [
  { value: "explore", label: "시장 조사" },
  { value: "startup", label: "법인 설립 준비" },
  { value: "investment", label: "투자 목적" },
  { value: "employment", label: "현지 취업" },
  { value: "retire", label: "은퇴·장기체류" },
];

const fieldClassName =
  "h-11 w-full rounded-[4px] border border-[var(--color-gray-200)] bg-[var(--color-gray-100)] px-3 text-[13px] text-[var(--color-ink)] outline-none transition-colors duration-150 focus:border-[var(--color-primary)]";

export function VisaFinderSim() {
  const [purpose, setPurpose] = useState<VisaPurpose>("startup");
  const [stayMonths, setStayMonths] = useState(12);
  const [capital, setCapital] = useState(50000);
  const [hasEmployer, setHasEmployer] = useState(false);

  const result = getVisaRecommendation({
    purpose,
    stayMonths,
    capital,
    hasEmployer,
  });

  return (
    <div className="grid gap-6 xl:grid-cols-[360px_minmax(0,1fr)]">
      <section className="card-default p-6">
        <div className="border-b border-[var(--color-gray-100)] pb-4">
          <p className="text-[11px] font-semibold text-[var(--color-primary)]">
            입력 조건
          </p>
          <h2 className="mt-2 text-[22px]">비자 적합도 찾기</h2>
        </div>

        <div className="mt-5 grid gap-4">
          <label className="grid gap-2">
            <span className="text-[11px] font-semibold text-[var(--color-gray-600)]">
              체류 목적
            </span>
            <select
              value={purpose}
              onChange={(event) => setPurpose(event.target.value as VisaPurpose)}
              className={fieldClassName}
            >
              {purposeOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          <label className="grid gap-2">
            <span className="text-[11px] font-semibold text-[var(--color-gray-600)]">
              예상 체류 기간(개월)
            </span>
            <Input
              type="number"
              min={1}
              max={60}
              value={stayMonths}
              onChange={(event) => setStayMonths(Number(event.target.value) || 1)}
              className="h-11"
            />
          </label>

          <label className="grid gap-2">
            <span className="text-[11px] font-semibold text-[var(--color-gray-600)]">
              투자 가능 금액(USD)
            </span>
            <Input
              type="number"
              min={0}
              step={5000}
              value={capital}
              onChange={(event) => setCapital(Number(event.target.value) || 0)}
              className="h-11"
            />
          </label>

          <label className="flex items-center gap-3 rounded-[8px] border border-[var(--color-gray-100)] bg-[var(--color-paper)] px-4 py-3">
            <input
              type="checkbox"
              checked={hasEmployer}
              onChange={(event) => setHasEmployer(event.target.checked)}
              className="h-4 w-4 rounded border-[var(--color-gray-200)]"
            />
            <span className="text-[13px] text-[var(--color-gray-600)]">
              현지 고용 제안이 있습니다
            </span>
          </label>
        </div>
      </section>

      <section className="grid gap-4">
        <div className="rounded-[8px] border border-[#b8d4fe] bg-[var(--color-blue-light)] p-6">
          <p className="text-[11px] font-semibold text-[var(--color-primary)]">
            우선 검토 경로
          </p>
          <p className="mt-2 text-[24px] font-extrabold text-[var(--color-ink)]">
            {result.primary.title}
          </p>
          <p className="mt-3 text-[13px] leading-6 text-[var(--color-gray-600)]">
            {result.primary.summary}
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {result.secondary.map((item) => (
            <article key={item.title} className="card-default p-5">
              <p className="text-[11px] font-semibold text-[var(--color-gray-600)]">
                대안 경로
              </p>
              <p className="mt-2 text-[16px] font-bold text-[var(--color-ink)]">
                {item.title}
              </p>
              <p className="mt-3 text-[13px] leading-6 text-[var(--color-gray-600)]">
                {item.summary}
              </p>
            </article>
          ))}
        </div>

        <article className="card-default p-5">
          <p className="text-[11px] font-semibold text-[var(--color-gray-600)]">
            준비 체크리스트
          </p>
          <ul className="mt-3 grid gap-2 text-[13px] leading-6 text-[var(--color-gray-600)]">
            {result.checklist.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </section>
    </div>
  );
}
