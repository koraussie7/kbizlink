import Link from "next/link";

import { KoreanFriendlyBadge } from "@/components/restaurant/KoreanFriendlyBadge";
import type { RestaurantEntity } from "@/types/restaurant";

interface RestaurantCardProps {
  entity: RestaurantEntity;
}

export function RestaurantCard({ entity }: RestaurantCardProps) {
  const rating = entity.reviewsSummary.rating_avg ?? 0;
  const reviewCount = entity.reviewsSummary.review_count_total ?? 0;
  const price = entity.pricing.average_per_person;
  const signature = entity.menu.signature ?? [];

  return (
    <article className="card-default card-hover p-6">
      <div className="grid gap-4 md:grid-cols-[56px_minmax(0,1fr)_120px] md:items-start">
        <div className="flex h-14 w-14 items-center justify-center rounded-[8px] border border-dashed border-[var(--color-gray-200)] bg-[var(--color-paper)] text-[22px]">
          🍜
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-[18px] font-bold text-[var(--color-ink)]">
              <Link
                href={`/restaurants/${entity.slug}`}
                className="transition-colors hover:text-[var(--color-primary)]"
              >
                {entity.nameKo}
              </Link>
            </h3>
            <KoreanFriendlyBadge
              speakingStaff={entity.koreanFriendly.korean_speaking_staff}
              ownedOrChef={entity.koreanFriendly.korean_owned_or_chef}
            />
          </div>

          <p className="mt-2 text-[15px] text-[var(--color-gray-600)]">
            {entity.nameEn} · {entity.categorySub}
          </p>

          {signature.length > 0 ? (
            <p className="mt-3 text-[15px] leading-7 text-[var(--color-gray-600)]">
              <span className="font-semibold text-[var(--color-ink)]">
                대표 메뉴
              </span>
              : {signature.join(" · ")}
            </p>
          ) : null}

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="kbl-pill">{entity.categorySub}</span>
            {entity.distanceFromMyKhe ? (
              <span className="kbl-pill">📍 {entity.distanceFromMyKhe}</span>
            ) : null}
            {entity.ambiance.kid_friendly ? (
              <span className="kbl-pill">👨‍👩‍👧 가족</span>
            ) : null}
          </div>

          <div className="mt-5">
            <Link
              href={`/restaurants/${entity.slug}`}
              className="text-[15px] font-semibold text-[var(--color-primary)]"
            >
              상세 보기 →
            </Link>
          </div>
        </div>

        <div className="md:text-right">
          <p className="font-data text-[28px] font-extrabold leading-[1.1] text-[var(--color-ink)]">
            {rating.toFixed(1)}
          </p>
          <p className="mt-1 text-[14px] text-[var(--color-gray-600)]">
            리뷰 {reviewCount}건
          </p>
          {price ? (
            <p className="mt-2 text-[14px] font-medium text-[var(--color-ink)]">
              1인 {price}
            </p>
          ) : null}
        </div>
      </div>
    </article>
  );
}
