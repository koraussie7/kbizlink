"use client";

import { useState } from "react";

import { CategoryFilter } from "@/components/directory/CategoryFilter";
import { ListingGrid } from "@/components/directory/ListingGrid";
import { cities, type CitySlug } from "@/lib/constants/cities";
import type { BusinessCategory, BusinessListing } from "@/types/directory";

interface DirectoryExplorerProps {
  items: BusinessListing[];
  categories: BusinessCategory[];
}

const fieldClassName =
  "h-11 w-full rounded-[4px] border border-[var(--color-gray-200)] bg-[var(--color-gray-100)] px-3 text-[13px] text-[var(--color-ink)] outline-none transition-colors duration-150 focus:border-[var(--color-primary)]";

export function DirectoryExplorer({
  items,
  categories,
}: DirectoryExplorerProps) {
  const [activeCategory, setActiveCategory] = useState<BusinessCategory | "all">(
    "all",
  );
  const [activeCity, setActiveCity] = useState<CitySlug | "all">("all");

  const filteredItems = items.filter((item) => {
    const matchesCategory =
      activeCategory === "all" || item.category === activeCategory;
    const matchesCity = activeCity === "all" || item.cities.includes(activeCity);

    return matchesCategory && matchesCity;
  });

  return (
    <div className="grid gap-5">
      <section className="card-default p-5">
        <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_220px] xl:items-start">
          <div>
            <p className="text-[11px] font-semibold text-[var(--color-gray-600)]">
              카테고리 필터
            </p>
            <div className="mt-3">
              <CategoryFilter
                activeCategory={activeCategory}
                onChange={setActiveCategory}
                categories={categories}
              />
            </div>
          </div>

          <label className="grid gap-2">
            <span className="text-[11px] font-semibold text-[var(--color-gray-600)]">
              도시 필터
            </span>
            <select
              value={activeCity}
              onChange={(event) => setActiveCity(event.target.value as CitySlug | "all")}
              className={fieldClassName}
            >
              <option value="all">전체 도시</option>
              {cities.map((city) => (
                <option key={city.slug} value={city.slug}>
                  {city.name}
                </option>
              ))}
            </select>
          </label>
        </div>
      </section>

      <ListingGrid items={filteredItems} />
    </div>
  );
}
