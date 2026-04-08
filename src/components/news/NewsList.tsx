"use client";

import { useState } from "react";

import { NewsCard } from "@/components/news/NewsCard";
import { cities, type CitySlug } from "@/lib/constants/cities";
import type { NewsItem } from "@/types/news";

interface NewsListProps {
  items: NewsItem[];
}

const fieldClassName =
  "h-11 w-full rounded-[4px] border border-[var(--color-gray-200)] bg-[var(--color-gray-100)] px-3 text-[13px] text-[var(--color-ink)] outline-none transition-colors duration-150 focus:border-[var(--color-primary)]";

function getCategoryLabel(category: NewsItem["category"] | "all") {
  switch (category) {
    case "policy":
      return "정책";
    case "property":
      return "부동산";
    case "labor":
      return "노동";
    case "business":
      return "비즈니스";
    default:
      return "전체 카테고리";
  }
}

export function NewsList({ items }: NewsListProps) {
  const [activeCity, setActiveCity] = useState<CitySlug | "all">("all");
  const [activeCategory, setActiveCategory] = useState<NewsItem["category"] | "all">(
    "all",
  );

  const filteredItems = items.filter((item) => {
    const matchesCity = activeCity === "all" || item.cities.includes(activeCity);
    const matchesCategory =
      activeCategory === "all" || item.category === activeCategory;

    return matchesCity && matchesCategory;
  });

  return (
    <div className="grid gap-5">
      <section className="card-default p-5">
        <div className="grid gap-4 md:grid-cols-2">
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

          <label className="grid gap-2">
            <span className="text-[11px] font-semibold text-[var(--color-gray-600)]">
              카테고리 필터
            </span>
            <select
              value={activeCategory}
              onChange={(event) =>
                setActiveCategory(event.target.value as NewsItem["category"] | "all")
              }
              className={fieldClassName}
            >
              <option value="all">전체 카테고리</option>
              <option value="policy">{getCategoryLabel("policy")}</option>
              <option value="business">{getCategoryLabel("business")}</option>
              <option value="property">{getCategoryLabel("property")}</option>
              <option value="labor">{getCategoryLabel("labor")}</option>
            </select>
          </label>
        </div>
      </section>

      {filteredItems.length > 0 ? (
        <div className="grid gap-4">
          {filteredItems.map((item) => (
            <NewsCard key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <div className="card-default p-6">
          <h3 className="text-[16px] font-bold text-[var(--color-ink)]">
            조건에 맞는 뉴스가 없습니다.
          </h3>
          <p className="mt-3 text-[13px] leading-6 text-[var(--color-gray-600)]">
            도시나 카테고리를 변경하면 다른 정책·부동산·노동 이슈를 확인할 수 있습니다.
          </p>
        </div>
      )}
    </div>
  );
}
