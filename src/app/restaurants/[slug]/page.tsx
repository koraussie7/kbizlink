import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Script from "next/script";

import { KoreanFriendlyBadge } from "@/components/restaurant/KoreanFriendlyBadge";
import { getRestaurantBySlug } from "@/lib/db/queries/restaurants";
import {
  buildRestaurantBreadcrumbJsonLd,
  buildRestaurantJsonLd,
  restaurantAbsoluteUrl,
} from "@/lib/jsonld";
import type { RestaurantEntity } from "@/types/restaurant";

interface RestaurantDetailPageProps {
  params: { slug: string };
}

export async function generateMetadata({
  params,
}: RestaurantDetailPageProps): Promise<Metadata> {
  const entity = await getRestaurantBySlug(params.slug);

  if (!entity) return {};

  const title = `${entity.nameKo} - 다낭 미케비치 한국식당`;
  const description = `${entity.nameKo}(${entity.nameEn})은(는) ${entity.categorySub} ${entity.categoryPrimary}입니다. 평점 ${(entity.reviewsSummary.rating_avg ?? 0).toFixed(1)}, 1인 ${entity.pricing.average_per_person ?? "정보 없음"}, ${entity.distanceFromMyKhe ?? "위치 정보 없음"}.`;

  return {
    title,
    description,
    alternates: {
      canonical: restaurantAbsoluteUrl(`/restaurants/${entity.slug}`),
    },
    openGraph: {
      title,
      description,
      url: restaurantAbsoluteUrl(`/restaurants/${entity.slug}`),
    },
  };
}

function formatHours(entity: RestaurantEntity) {
  const regular = entity.operatingHours.regular ?? {};
  const dayLabels: Record<string, string> = {
    mon: "월",
    tue: "화",
    wed: "수",
    thu: "목",
    fri: "금",
    sat: "토",
    sun: "일",
  };

  const rows = Object.entries(dayLabels).map(([key, label]) => ({
    label,
    value: regular[key] ?? "—",
  }));

  const closedDays = entity.operatingHours.closed_days ?? [];

  return (
    <div className="grid gap-2">
      {rows.map((row) => (
        <div
          key={row.label}
          className="flex items-center justify-between gap-4 text-[15px]"
        >
          <dt className="w-8 font-semibold text-[var(--color-gray-600)]">
            {row.label}
          </dt>
          <dd className="flex-1 text-right">
            {row.value === "Closed" ? (
              <span className="font-medium text-[var(--color-action)]">
                휴무
              </span>
            ) : (
              row.value
            )}
          </dd>
        </div>
      ))}
      {closedDays.length > 0 ? (
        <p className="mt-2 text-[14px] text-[var(--color-gray-600)]">
          정기 휴무: {closedDays.join(", ")}
        </p>
      ) : null}
      {entity.operatingHours.note ? (
        <p className="mt-2 text-[14px] text-[var(--color-gray-600)]">
          {entity.operatingHours.note}
        </p>
      ) : null}
    </div>
  );
}

export default async function RestaurantDetailPage({
  params,
}: RestaurantDetailPageProps) {
  const entity = await getRestaurantBySlug(params.slug);

  if (!entity) {
    notFound();
  }

  const rating = entity.reviewsSummary.rating_avg ?? 0;
  const reviewCount = entity.reviewsSummary.review_count_total ?? 0;
  const signatureDishes = entity.pricing.signature_dishes_price ?? [];
  const menu = entity.menu.signature ?? [];
  const attractions = entity.nearbyAttractions ?? [];

  const jsonLd = buildRestaurantJsonLd(entity);
  const breadcrumbJsonLd = buildRestaurantBreadcrumbJsonLd(entity);

  return (
    <section className="section-shell section-gap">
      <Script
        id="restaurant-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Script
        id="restaurant-breadcrumb-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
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
            <Link
              href="/restaurants"
              className="hover:text-[var(--color-primary)]"
            >
              다낭 한국식당
            </Link>
          </li>
          <li>/</li>
          <li className="font-medium text-[var(--color-ink)]">
            {entity.nameKo}
          </li>
        </ol>
      </nav>

      <div className="grid gap-8 border-b border-[var(--color-gray-100)] pb-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-end">
        <div className="max-w-[760px]">
          <div className="flex flex-wrap items-center gap-2">
            <p className="font-data text-[14px] font-bold text-[var(--color-primary)]">
              {entity.nameEn}
            </p>
            <KoreanFriendlyBadge
              speakingStaff={entity.koreanFriendly.korean_speaking_staff}
              ownedOrChef={entity.koreanFriendly.korean_owned_or_chef}
            />
          </div>
          <h1 className="mt-3">{entity.nameKo}</h1>
          <p className="mt-4 text-[18px] leading-8 text-[var(--color-gray-600)]">
            {entity.categoryPrimary} · {entity.categorySub}
            {entity.addressShort ? ` · ${entity.addressShort}` : ""}
          </p>
        </div>

        <aside className="card-default p-6">
          <dl className="grid gap-4">
            <div className="flex items-end justify-between gap-4">
              <dt className="text-[14px] text-[var(--color-gray-600)]">평점</dt>
              <dd className="stat-value">
                {rating.toFixed(1)}
                <span className="ml-1 text-[14px] font-bold text-[var(--color-gray-600)]">
                  ({reviewCount})
                </span>
              </dd>
            </div>
            <div className="flex items-end justify-between gap-4">
              <dt className="text-[14px] text-[var(--color-gray-600)]">가격대</dt>
              <dd className="font-data text-[20px] font-extrabold text-[var(--color-ink)]">
                {entity.pricing.average_per_person ?? "—"}
              </dd>
            </div>
            <div className="flex items-end justify-between gap-4">
              <dt className="text-[14px] text-[var(--color-gray-600)]">미케비치</dt>
              <dd className="font-data text-[20px] font-extrabold text-[var(--color-ink)]">
                {entity.distanceFromMyKhe ?? "—"}
              </dd>
            </div>
          </dl>
        </aside>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <div className="card-default p-6">
          <h2 className="text-[18px] font-bold">대표 메뉴</h2>
          {signatureDishes.length > 0 ? (
            <ul className="mt-4 grid gap-2">
              {signatureDishes.map((dish, index) => (
                <li
                  key={index}
                  className="flex items-center justify-between border-b border-[var(--color-gray-100)] pb-2 last:border-0 last:pb-0"
                >
                  <span className="text-[15px] text-[var(--color-ink)]">
                    {dish.menu}
                  </span>
                  <span className="font-data text-[15px] font-bold text-[var(--color-ink)]">
                    {dish.price}
                  </span>
                </li>
              ))}
            </ul>
          ) : null}
          {menu.length > 0 ? (
            <div className="mt-4 flex flex-wrap gap-2">
              {menu.map((item) => (
                <span key={item} className="kbl-pill">
                  {item}
                </span>
              ))}
            </div>
          ) : null}
        </div>

        <div className="card-default p-6">
          <h2 className="text-[18px] font-bold">영업시간</h2>
          <dl className="mt-4">{formatHours(entity)}</dl>
        </div>

        <div className="card-default p-6">
          <h2 className="text-[18px] font-bold">위치</h2>
          <dl className="mt-4 grid gap-3">
            {entity.addressFull ? (
              <div>
                <dt className="text-[14px] font-semibold text-[var(--color-gray-600)]">
                  주소
                </dt>
                <dd className="mt-1 text-[15px] text-[var(--color-ink)]">
                  {entity.addressFull}
                </dd>
              </div>
            ) : null}
            {entity.phone ? (
              <div>
                <dt className="text-[14px] font-semibold text-[var(--color-gray-600)]">
                  전화
                </dt>
                <dd className="mt-1 text-[15px] text-[var(--color-ink)]">
                  {entity.phone}
                </dd>
              </div>
            ) : null}
          </dl>
          {attractions.length > 0 ? (
            <div className="mt-5">
              <h3 className="text-[15px] font-bold text-[var(--color-ink)]">
                주변 명소
              </h3>
              <ul className="mt-3 grid gap-2">
                {attractions.map((attraction, index) => (
                  <li
                    key={index}
                    className="flex items-center justify-between gap-4 text-[15px]"
                  >
                    <span className="text-[var(--color-gray-600)]">
                      {attraction.name}
                    </span>
                    <span className="text-[var(--color-ink)]">
                      {attraction.distance}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>

        <div className="card-default p-6">
          <h2 className="text-[18px] font-bold">이용 팁</h2>
          <dl className="mt-4 grid gap-3">
            {entity.ambiance.seating_capacity ? (
              <div className="flex items-center justify-between gap-4">
                <dt className="text-[15px] text-[var(--color-gray-600)]">좌석</dt>
                <dd className="text-[15px] font-medium text-[var(--color-ink)]">
                  {entity.ambiance.seating_capacity}
                </dd>
              </div>
            ) : null}
            <div className="flex items-center justify-between gap-4">
              <dt className="text-[15px] text-[var(--color-gray-600)]">
                가족 친화
              </dt>
              <dd className="text-[15px] font-medium text-[var(--color-ink)]">
                {entity.ambiance.kid_friendly ? "가능" : "불가"}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt className="text-[15px] text-[var(--color-gray-600)]">
                단체
              </dt>
              <dd className="text-[15px] font-medium text-[var(--color-ink)]">
                {entity.ambiance.group_friendly ? "가능" : "불가"}
              </dd>
            </div>
            {entity.ambiance.private_room ? (
              <div className="flex items-center justify-between gap-4">
                <dt className="text-[15px] text-[var(--color-gray-600)]">
                  프라이빗 룸
                </dt>
                <dd className="text-[15px] font-medium text-[var(--color-ink)]">
                  가능
                </dd>
              </div>
            ) : null}
            {entity.website ? (
              <div className="mt-2">
                <a
                  href={entity.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex rounded-[4px] bg-[var(--color-primary)] px-4 py-2.5 text-[14px] font-semibold text-white transition-opacity hover:opacity-90"
                >
                  공식 웹사이트
                </a>
              </div>
            ) : null}
          </dl>
        </div>
      </div>

      <div className="mt-12">
        <Link
          href="/compare"
          className="text-[15px] font-semibold text-[var(--color-primary)]"
        >
          ← 다른 식당과 비교하기
        </Link>
      </div>
    </section>
  );
}
