import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Script from "next/script";

import { ComparisonTable } from "@/components/restaurant/ComparisonTable";
import {
  comparisonScenarios,
  getScenarioBySlug,
  getScenarioResults,
} from "@/lib/comparison";
import { getRestaurants } from "@/lib/db/queries/restaurants";
import {
  buildComparisonJsonLd,
  restaurantAbsoluteUrl,
} from "@/lib/jsonld";

interface ScenarioPageProps {
  params: { scenario: string };
}

export async function generateMetadata({
  params,
}: ScenarioPageProps): Promise<Metadata> {
  const scenario = getScenarioBySlug(params.scenario);

  if (!scenario) return {};

  return {
    title: scenario.title,
    description: scenario.metaDescription,
    alternates: {
      canonical: restaurantAbsoluteUrl(`/compare/${scenario.slug}`),
    },
    openGraph: {
      title: scenario.title,
      description: scenario.metaDescription,
      url: restaurantAbsoluteUrl(`/compare/${scenario.slug}`),
    },
  };
}

export default async function ScenarioPage({ params }: ScenarioPageProps) {
  const scenario = getScenarioBySlug(params.scenario);

  if (!scenario) {
    notFound();
  }

  const entities = await getRestaurants();
  const results = getScenarioResults(scenario, entities);

  const comparisonJsonLd = buildComparisonJsonLd(
    scenario.title,
    scenario.description,
    results.map((entity) => ({
      name: entity.nameKo,
      url: restaurantAbsoluteUrl(`/restaurants/${entity.slug}`),
    })),
  );

  return (
    <section className="section-shell section-gap">
      <Script
        id="comparison-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(comparisonJsonLd) }}
      />

      <nav className="mb-6 text-[14px] text-[var(--color-gray-600)]" aria-label="breadcrumb">
        <ol className="flex flex-wrap items-center gap-1">
          <li>
            <Link href="/" className="hover:text-[var(--color-primary)]">
              홈
            </Link>
          </li>
          <li>/</li>
          <li>
            <Link href="/compare" className="hover:text-[var(--color-primary)]">
              비교 가이드
            </Link>
          </li>
          <li>/</li>
          <li className="font-medium text-[var(--color-ink)]">
            {scenario.title}
          </li>
        </ol>
      </nav>

      <div className="grid gap-8 border-b border-[var(--color-gray-100)] pb-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-end">
        <div className="max-w-[760px]">
          <p className="font-data text-[14px] font-bold text-[var(--color-primary)]">
            {scenario.emoji} {scenario.intent}
          </p>
          <h1 className="mt-4">{scenario.title}</h1>
          <p className="mt-4 text-[20px] leading-8 text-[var(--color-gray-600)]">
            {scenario.description}
          </p>
        </div>

        <aside className="card-default p-6">
          <dl className="grid gap-4">
            <div className="flex items-end justify-between gap-4">
              <dt className="text-[14px] text-[var(--color-gray-600)]">
                비교 대상
              </dt>
              <dd className="stat-value">{results.length}</dd>
            </div>
            <div className="flex items-end justify-between gap-4">
              <dt className="text-[14px] text-[var(--color-gray-600)]">
                관련 키워드
              </dt>
              <dd className="font-data text-[24px] font-extrabold text-[var(--color-ink)]">
                {scenario.highlightTags.length}
              </dd>
            </div>
          </dl>
        </aside>
      </div>

      <div className="mt-10">
        <ComparisonTable entities={results} highlightTags={scenario.highlightTags} />
      </div>

      <div className="mt-10">
        <h2 className="text-[18px] font-bold">다른 비교 보기</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          {scenario.relatedScenarios.map((slug) => {
            const related = getScenarioBySlug(slug);
            if (!related) return null;
            return (
              <Link
                key={slug}
                href={`/compare/${slug}`}
                className="rounded-[4px] border border-[var(--color-gray-200)] bg-white px-4 py-3 text-[15px] font-medium text-[var(--color-gray-600)] transition-colors duration-150 hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
              >
                {related.emoji} {related.title}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
