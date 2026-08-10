import type { Metadata } from "next";
import Link from "next/link";

import { comparisonScenarios } from "@/lib/comparison";
import { restaurantAbsoluteUrl } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "다낭 한국식당 비교 가이드",
  description:
    "다낭 미케비치 한국식당을 BBQ, 가성비, 가족, 미케비치 뷰, 한국어 지원 시나리오별로 비교합니다.",
  alternates: {
    canonical: restaurantAbsoluteUrl("/compare"),
  },
};

export default function ComparePage() {
  return (
    <section className="section-shell section-gap">
      <div className="grid gap-8 border-b border-[var(--color-gray-100)] pb-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-end">
        <div className="max-w-[760px]">
          <p className="font-data text-[14px] font-bold text-[var(--color-primary)]">
            Compare
          </p>
          <h1 className="mt-4">다낭 한국식당 비교 가이드</h1>
          <p className="mt-4 text-[20px] leading-8 text-[var(--color-gray-600)]">
            상황별로 어떤 식당이 맞는지 한눈에 비교합니다.
          </p>
        </div>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {comparisonScenarios.map((scenario) => (
          <Link
            key={scenario.slug}
            href={`/compare/${scenario.slug}`}
            className="card-default card-hover p-6"
          >
            <div className="text-[28px]">{scenario.emoji}</div>
            <h2 className="mt-4 text-[18px] font-bold text-[var(--color-ink)]">
              {scenario.title}
            </h2>
            <p className="mt-2 text-[15px] leading-7 text-[var(--color-gray-600)]">
              {scenario.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {scenario.highlightTags.map((tag) => (
                <span key={tag} className="kbl-pill">
                  {tag}
                </span>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
