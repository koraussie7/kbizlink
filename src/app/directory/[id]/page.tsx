import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ListingCard } from "@/components/directory/ListingCard";
import { getCityBySlug } from "@/lib/constants/cities";
import {
  getBusinessById,
  getRelatedBusinesses,
} from "@/lib/db/queries/businesses";
import { absoluteUrl, buildLocalBusinessJsonLd } from "@/lib/seo";

interface DirectoryDetailPageProps {
  params: {
    id: string;
  };
}

export async function generateMetadata({
  params,
}: DirectoryDetailPageProps): Promise<Metadata> {
  const { id } = params;
  const business = await getBusinessById(id);

  if (!business) {
    return {
      title: "업체를 찾을 수 없습니다",
      description: "요청한 업체 상세 정보를 찾을 수 없습니다.",
    };
  }

  return {
    title: `${business.nameKo} - KBizLink`,
    description:
      business.descriptionKo ||
      "검증된 베트남 현지 파트너 정보를 KBizLink 디렉토리에서 확인하세요.",
    alternates: {
      canonical: absoluteUrl(`/directory/${business.id}`),
    },
    openGraph: {
      title: `${business.nameKo} | KBizLink`,
      description:
        business.descriptionKo ||
        "검증된 베트남 현지 파트너 정보를 KBizLink 디렉토리에서 확인하세요.",
      url: absoluteUrl(`/directory/${business.id}`),
    },
  };
}

function getPlanLabel(plan: "free" | "premium" | "sponsor") {
  switch (plan) {
    case "premium":
      return "프리미엄";
    case "sponsor":
      return "스폰서";
    default:
      return "기본";
  }
}

export default async function DirectoryDetailPage({
  params,
}: DirectoryDetailPageProps) {
  const { id } = params;
  const business = await getBusinessById(id);

  if (!business) {
    notFound();
  }

  const relatedBusinesses = await getRelatedBusinesses(
    business.id,
    business.category,
    business.cities,
  );
  const localBusinessJsonLd = buildLocalBusinessJsonLd(business);

  return (
    <section className="section-shell section-gap">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
      />
      <div className="max-w-[1040px]">
        <div className="flex flex-wrap items-center gap-2 text-[14px] text-[var(--color-gray-600)]">
          <Link
            href="/directory"
            className="transition-colors hover:text-[var(--color-primary)]"
          >
            디렉토리
          </Link>
          <span>/</span>
          <span>{business.nameKo}</span>
        </div>

        <div className="mt-5 grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
          <article className="card-default p-6 lg:p-8">
            <div className="flex flex-wrap items-start gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-[8px] border border-dashed border-[var(--color-gray-200)] bg-[var(--color-paper)] text-[12px] font-semibold text-[var(--color-gray-400)]">
                LOGO
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-[36px] font-extrabold tracking-[-0.7px] text-[var(--color-ink)]">
                    {business.nameKo}
                  </h1>
                  {business.isPremium ? (
                    <span className="rounded-[3px] bg-[#FFF3CD] px-2 py-[2px] text-[12px] font-semibold text-[#856404]">
                      프리미엄
                    </span>
                  ) : null}
                  {business.isVerified ? (
                    <span className="rounded-[3px] bg-[var(--color-blue-light)] px-2 py-[2px] text-[12px] font-semibold text-[var(--color-primary)]">
                      검증 완료
                    </span>
                  ) : null}
                </div>

                <p className="mt-2 text-[16px] text-[var(--color-gray-600)]">
                  {business.name}
                </p>

                <p className="mt-5 text-[18px] leading-8 text-[var(--color-gray-600)]">
                  {business.descriptionKo}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  <span className="kbl-pill">{business.category}</span>
                  <span className="kbl-pill">플랜 {getPlanLabel(business.plan)}</span>
                  {business.cities.map((city) => (
                    <Link
                      key={city}
                      href={`/city/${city}`}
                      className="rounded-[4px] px-2.5 py-1 text-[14px] font-medium text-white"
                      style={{
                        backgroundColor:
                          getCityBySlug(city)?.color ?? "var(--color-primary)",
                      }}
                    >
                      {getCityBySlug(city)?.name ?? city}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </article>

          <aside className="grid gap-4">
            <article className="card-default p-6">
              <p className="text-[14px] font-medium text-[var(--color-gray-600)]">
                평점
              </p>
              <p className="font-data mt-3 text-[32px] font-extrabold leading-[1.1] text-[var(--color-ink)]">
                {business.rating.toFixed(1)}
              </p>
              <p className="mt-2 text-[15px] text-[var(--color-gray-600)]">
                리뷰 {business.reviewCount}건
              </p>
            </article>

            <article className="card-default p-6">
              <p className="text-[14px] font-medium text-[var(--color-gray-600)]">
                연락처
              </p>
              <div className="mt-4 grid gap-4 text-[16px] text-[var(--color-gray-600)]">
                <div>
                  <p className="text-[14px]">이메일</p>
                  <p className="mt-1">{business.contactEmail ?? "등록 예정"}</p>
                </div>
                <div>
                  <p className="text-[14px]">전화</p>
                  <p className="mt-1">{business.contactPhone ?? "등록 예정"}</p>
                </div>
                <div>
                  <p className="text-[14px]">웹사이트</p>
                  {business.website ? (
                    <Link
                      href={business.website}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-1 inline-flex font-semibold text-[var(--color-primary)]"
                    >
                      사이트 방문
                    </Link>
                  ) : (
                    <p className="mt-1">등록 예정</p>
                  )}
                </div>
              </div>
            </article>
          </aside>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,1fr)_280px]">
          <article className="card-default p-6">
            <h2>이용 가이드</h2>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              <div className="rounded-[8px] bg-[var(--color-paper)] p-5">
                <p className="text-[18px] font-bold text-[var(--color-ink)]">초기 상담</p>
                <p className="mt-3 text-[16px] leading-7 text-[var(--color-gray-600)]">
                  예산과 일정부터 정리합니다.
                </p>
              </div>
              <div className="rounded-[8px] bg-[var(--color-paper)] p-5">
                <p className="text-[18px] font-bold text-[var(--color-ink)]">견적 비교</p>
                <p className="mt-3 text-[16px] leading-7 text-[var(--color-gray-600)]">
                  서비스 범위와 포함 항목을 나눠 봅니다.
                </p>
              </div>
              <div className="rounded-[8px] bg-[var(--color-paper)] p-5">
                <p className="text-[18px] font-bold text-[var(--color-ink)]">도시 확인</p>
                <p className="mt-3 text-[16px] leading-7 text-[var(--color-gray-600)]">
                  같은 분야의 도시별 차이를 함께 확인합니다.
                </p>
              </div>
            </div>
          </article>

          <article className="card-default p-6">
            <h2 className="text-[20px] font-bold text-[var(--color-ink)]">바로 가기</h2>
            <div className="mt-4 grid gap-3">
              <Link
                href="/business"
                className="rounded-[4px] border border-[var(--color-gray-200)] px-4 py-3 text-[15px] font-medium text-[var(--color-ink)] transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
              >
                법인설립 계산기
              </Link>
              <Link
                href="/property"
                className="rounded-[4px] border border-[var(--color-gray-200)] px-4 py-3 text-[15px] font-medium text-[var(--color-ink)] transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
              >
                부동산 수익률
              </Link>
              <Link
                href="/directory"
                className="rounded-[4px] border border-[var(--color-gray-200)] px-4 py-3 text-[15px] font-medium text-[var(--color-ink)] transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
              >
                목록으로 돌아가기
              </Link>
            </div>
          </article>
        </div>

        <div className="mt-12">
          <div className="mb-5 flex items-end justify-between gap-4">
            <h2>연관 업체</h2>
            <span className="text-[14px] text-[var(--color-gray-600)]">
              같은 카테고리 또는 도시
            </span>
          </div>

          {relatedBusinesses.length > 0 ? (
            <div className="grid gap-4">
              {relatedBusinesses.map((item) => (
                <ListingCard key={item.id} business={item} />
              ))}
            </div>
          ) : (
            <div className="card-default p-6">
              <p className="text-[16px] leading-7 text-[var(--color-gray-600)]">
                아직 연결된 연관 업체가 없습니다.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
