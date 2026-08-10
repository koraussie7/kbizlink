import Link from "next/link";

import type { RestaurantEntity } from "@/types/restaurant";

interface ComparisonTableProps {
  entities: RestaurantEntity[];
  highlightTags?: string[];
}

function boolMark(value: boolean | undefined) {
  return value ? "✓" : "—";
}

export function ComparisonTable({
  entities,
  highlightTags = [],
}: ComparisonTableProps) {
  if (entities.length === 0) {
    return (
      <div className="card-default p-8 text-center text-[15px] text-[var(--color-gray-600)]">
        아직 데이터를 준비 중입니다.
      </div>
    );
  }

  return (
    <div className="card-default overflow-x-auto">
      <table className="w-full min-w-[720px] border-collapse text-left">
        <thead>
          <tr className="border-b border-[var(--color-gray-100)]">
            <th className="px-5 py-4 text-[13px] font-bold text-[var(--color-gray-600)]">
              업체
            </th>
            <th className="px-5 py-4 text-[13px] font-bold text-[var(--color-gray-600)]">
              평점
            </th>
            <th className="px-5 py-4 text-[13px] font-bold text-[var(--color-gray-600)]">
              가격
            </th>
            <th className="px-5 py-4 text-[13px] font-bold text-[var(--color-gray-600)]">
              미케비치
            </th>
            <th className="px-5 py-4 text-[13px] font-bold text-[var(--color-gray-600)]">
              한국어
            </th>
            <th className="px-5 py-4 text-[13px] font-bold text-[var(--color-gray-600)]">
              가족
            </th>
            <th className="px-5 py-4 text-[13px] font-bold text-[var(--color-gray-600)]">
              대표 메뉴
            </th>
          </tr>
        </thead>
        <tbody>
          {entities.map((entity) => {
            const highlighted = highlightTags.some((tag) =>
              [entity.categorySub, ...entity.categoryTags].includes(tag),
            );

            return (
              <tr
                key={entity.id}
                className="border-b border-[var(--color-gray-100)] last:border-0"
                style={
                  highlighted
                    ? { backgroundColor: "var(--color-blue-light)" }
                    : undefined
                }
              >
                <td className="px-5 py-4">
                  <Link
                    href={`/restaurants/${entity.slug}`}
                    className="font-semibold text-[var(--color-ink)] transition-colors hover:text-[var(--color-primary)]"
                  >
                    {entity.nameKo}
                  </Link>
                </td>
                <td className="px-5 py-4 font-data font-bold text-[var(--color-ink)]">
                  {(entity.reviewsSummary.rating_avg ?? 0).toFixed(1)}
                </td>
                <td className="px-5 py-4 text-[15px] text-[var(--color-gray-600)]">
                  {entity.pricing.average_per_person ?? "—"}
                </td>
                <td className="px-5 py-4 text-[15px] text-[var(--color-gray-600)]">
                  {entity.distanceFromMyKhe ?? "—"}
                </td>
                <td className="px-5 py-4 text-[15px]">
                  {boolMark(entity.koreanFriendly.korean_speaking_staff)}
                </td>
                <td className="px-5 py-4 text-[15px]">
                  {boolMark(entity.ambiance.kid_friendly)}
                </td>
                <td className="px-5 py-4 text-[15px] text-[var(--color-gray-600)]">
                  {(entity.menu.signature ?? []).slice(0, 3).join(", ")}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
