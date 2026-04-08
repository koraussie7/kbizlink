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
    title: `${business.nameKo} | 베트남 한국 업체 디렉토리`,
    description:
      business.descriptionKo ||
      "검증된 베트남 현지 파트너 정보를 KBizLink 디렉토리에서 확인하세요.",
    alternates: {
      canonical: absoluteUrl(`/directory/${business.id}`),
    },
    openGraph: {
      title: `${business.nameKo} | 베트남 한국 업체 디렉토리`,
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
      <div className="max-w-[960px]">
        <div className="flex flex-wrap items-center gap-2 text-[11px] text-[var(--color-gray-600)]">
          <Link
            href="/directory"
            className="transition-colors hover:text-[var(--color-primary)]"
          >
            디렉토리
          </Link>
          <span>/</span>
          <span>{business.nameKo}</span>
        </div>

        <div className="mt-4 grid gap-6 lg:grid-cols-[minmax(0,1fr)_280px]">
          <article className="card-default p-6">
            <div className="flex flex-wrap items-start gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-[8px] border border-dashed border-[var(--color-gray-200)] bg-[var(--color-paper)] text-[11px] font-semibold text-[var(--color-gray-400)]">
                LOGO
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-[22px] font-extrabold tracking-[-0.3px] text-[var(--color-ink)]">
                    {business.nameKo}
                  </h1>
                  {business.isPremium ? (
                    <span className="rounded-[3px] bg-[#FFF3CD] px-2 py-[2px] text-[10px] font-semibold text-[#856404]">
                      프리미엄
                    </span>
                  ) : null}
                  {business.isVerified ? (
                    <span className="rounded-[3px] bg-[var(--color-blue-light)] px-2 py-[2px] text-[10px] font-semibold text-[var(--color-primary)]">
                      검증 완료
                    </span>
                  ) : null}
                </div>

                <p className="mt-2 text-[12px] font-medium text-[var(--color-gray-600)]">
                  {business.name}
                </p>

                <p className="mt-4 text-[13px] leading-6 text-[var(--color-gray-600)]">
                  {business.descriptionKo}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="kbl-pill">{business.category}</span>
                  <span className="kbl-pill">플랜 {getPlanLabel(business.plan)}</span>
                  {business.cities.map((city) => (
                    <Link
                      key={city}
                      href={`/city/${city}`}
                      className="rounded-[3px] bg-[var(--color-blue-light)] px-2 py-[2px] text-[10px] font-semibold text-[var(--color-primary)]"
                    >
                      {getCityBySlug(city)?.name ?? city}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </article>

          <aside className="grid gap-4">
            <article className="card-default p-5">
              <p className="text-[11px] font-semibold text-[var(--color-gray-600)]">
                평점 및 검증
              </p>
              <p className="mt-3 font-data text-[24px] font-extrabold text-[var(--color-ink)]">
                {business.rating.toFixed(1)}
              </p>
              <p className="mt-1 text-[12px] text-[var(--color-gray-600)]">
                리뷰 {business.reviewCount}건
              </p>
              <p className="mt-3 text-[12px] text-[var(--color-gray-600)]">
                {business.isVerified
                  ? "기본 정보와 운영 상태를 확인한 파트너입니다."
                  : "기본 정보 접수 기준으로 등록된 파트너입니다."}
              </p>
            </article>

            <article className="card-default p-5">
              <p className="text-[11px] font-semibold text-[var(--color-gray-600)]">
                연락 정보
              </p>
              <div className="mt-3 grid gap-3 text-[13px] text-[var(--color-gray-600)]">
                <div>
                  <p className="text-[11px] font-semibold text-[var(--color-gray-600)]">
                    이메일
                  </p>
                  <p className="mt-1">{business.contactEmail ?? "등록 예정"}</p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold text-[var(--color-gray-600)]">
                    전화
                  </p>
                  <p className="mt-1">{business.contactPhone ?? "등록 예정"}</p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold text-[var(--color-gray-600)]">
                    웹사이트
                  </p>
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

        <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_280px]">
          <article className="card-default p-6">
            <p className="text-[11px] font-semibold text-[var(--color-gray-600)]">
              추천 활용 방식
            </p>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              <div className="rounded-[8px] border border-[var(--color-gray-100)] bg-[var(--color-paper)] p-4">
                <p className="text-[12px] font-semibold text-[var(--color-ink)]">
                  초기 상담
                </p>
                <p className="mt-2 text-[12px] leading-5 text-[var(--color-gray-600)]">
                  진출 목적과 도시를 정리한 뒤 첫 상담에서 허가, 일정, 예산 범위를 확인합니다.
                </p>
              </div>
              <div className="rounded-[8px] border border-[var(--color-gray-100)] bg-[var(--color-paper)] p-4">
                <p className="text-[12px] font-semibold text-[var(--color-ink)]">
                  견적 비교
                </p>
                <p className="mt-2 text-[12px] leading-5 text-[var(--color-gray-600)]">
                  서비스 범위와 월 유지비 포함 여부를 분리해서 비교하면 비용 판단이 빨라집니다.
                </p>
              </div>
              <div className="rounded-[8px] border border-[var(--color-gray-100)] bg-[var(--color-paper)] p-4">
                <p className="text-[12px] font-semibold text-[var(--color-ink)]">
                  도시 검토
                </p>
                <p className="mt-2 text-[12px] leading-5 text-[var(--color-gray-600)]">
                  지원 도시를 기준으로 호치민, 하노이, 다낭 허브 페이지와 함께 검토하세요.
                </p>
              </div>
            </div>
          </article>

          <article className="card-default p-5">
            <p className="text-[11px] font-semibold text-[var(--color-gray-600)]">
              바로가기
            </p>
            <div className="mt-4 grid gap-3">
              <Link
                href="/business"
                className="rounded-[4px] border border-[var(--color-gray-200)] px-3 py-3 text-[12px] font-semibold text-[var(--color-ink)] transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
              >
                법인설립 비용 시뮬레이터 보기
              </Link>
              <Link
                href="/property"
                className="rounded-[4px] border border-[var(--color-gray-200)] px-3 py-3 text-[12px] font-semibold text-[var(--color-ink)] transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
              >
                부동산 수익률 계산기 보기
              </Link>
              <Link
                href="/directory"
                className="rounded-[4px] border border-[var(--color-gray-200)] px-3 py-3 text-[12px] font-semibold text-[var(--color-ink)] transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
              >
                디렉토리 목록으로 돌아가기
              </Link>
            </div>
          </article>
        </div>

        <div className="mt-8">
          <div className="mb-4 flex items-end justify-between gap-3">
            <div>
              <p className="text-[11px] font-semibold text-[var(--color-gray-600)]">
                연관 파트너
              </p>
              <h2 className="mt-1 text-[16px] font-bold text-[var(--color-ink)]">
                같은 카테고리 또는 동일 도시에서 함께 검토할 업체
              </h2>
            </div>
          </div>

          {relatedBusinesses.length > 0 ? (
            <div className="grid gap-4">
              {relatedBusinesses.map((item) => (
                <ListingCard key={item.id} business={item} />
              ))}
            </div>
          ) : (
            <div className="card-default p-6">
              <p className="text-[13px] leading-6 text-[var(--color-gray-600)]">
                현재 함께 노출할 연관 업체가 없습니다. 등록 요청이 쌓이면 같은 분야 파트너를
                더 정교하게 연결할 예정입니다.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
