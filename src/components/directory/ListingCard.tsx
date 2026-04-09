import Link from "next/link";

import { getCityBySlug } from "@/lib/constants/cities";
import type { BusinessListing } from "@/types/directory";

interface ListingCardProps {
  business: BusinessListing;
}

export function ListingCard({ business }: ListingCardProps) {
  return (
    <article className="card-default card-hover p-6">
      <div className="grid gap-4 md:grid-cols-[56px_minmax(0,1fr)_120px] md:items-start">
        <div className="flex h-14 w-14 items-center justify-center rounded-[8px] border border-dashed border-[var(--color-gray-200)] bg-[var(--color-paper)] text-[12px] font-semibold text-[var(--color-gray-400)]">
          LOGO
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-[18px] font-bold text-[var(--color-ink)]">
              <Link
                href={`/directory/${business.id}`}
                className="transition-colors hover:text-[var(--color-primary)]"
              >
                {business.nameKo}
              </Link>
            </h3>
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

          <p className="mt-3 text-[16px] leading-7 text-[var(--color-gray-600)]">
            {business.descriptionKo}
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            <span className="kbl-pill">{business.category}</span>
            {business.cities.map((city) => (
              <Link
                key={city}
                href={`/city/${city}`}
                className="rounded-[4px] px-2.5 py-1 text-[14px] font-medium text-white"
                style={{ backgroundColor: getCityBySlug(city)?.color ?? "var(--color-primary)" }}
              >
                {getCityBySlug(city)?.name ?? city}
              </Link>
            ))}
          </div>

          <div className="mt-5">
            <Link
              href={`/directory/${business.id}`}
              className="text-[15px] font-semibold text-[var(--color-primary)]"
            >
              상세 보기 →
            </Link>
          </div>
        </div>

        <div className="md:text-right">
          <p className="font-data text-[28px] font-extrabold leading-[1.1] text-[var(--color-ink)]">
            {business.rating.toFixed(1)}
          </p>
          <p className="mt-1 text-[14px] text-[var(--color-gray-600)]">
            리뷰 {business.reviewCount}건
          </p>
          {business.website ? (
            <Link
              href={business.website}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex text-[14px] font-semibold text-[var(--color-primary)]"
            >
              웹사이트
            </Link>
          ) : null}
        </div>
      </div>
    </article>
  );
}
