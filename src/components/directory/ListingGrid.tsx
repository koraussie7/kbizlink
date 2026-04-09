import { ListingCard } from "@/components/directory/ListingCard";
import type { BusinessListing } from "@/types/directory";

interface ListingGridProps {
  items: BusinessListing[];
}

export function ListingGrid({ items }: ListingGridProps) {
  if (items.length === 0) {
    return (
      <div className="card-default p-6">
        <h3 className="text-[18px] font-bold text-[var(--color-ink)]">
          조건에 맞는 업체가 없습니다.
        </h3>
        <p className="mt-3 text-[16px] leading-7 text-[var(--color-gray-600)]">
          도시나 카테고리를 바꿔 다시 확인해 주세요.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-4">
      {items.map((item) => (
        <ListingCard key={item.id} business={item} />
      ))}
    </div>
  );
}
