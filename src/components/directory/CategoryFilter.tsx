"use client";

import type { BusinessCategory } from "@/types/directory";

interface CategoryFilterProps {
  activeCategory: BusinessCategory | "all";
  onChange: (category: BusinessCategory | "all") => void;
  categories: BusinessCategory[];
}

export function CategoryFilter({
  activeCategory,
  onChange,
  categories,
}: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        type="button"
        onClick={() => onChange("all")}
        className={`rounded-[4px] border px-3 py-2 text-[11px] font-semibold transition-colors duration-150 ${
          activeCategory === "all"
            ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white"
            : "border-[var(--color-gray-200)] bg-white text-[var(--color-gray-600)]"
        }`}
      >
        전체
      </button>
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          onClick={() => onChange(category)}
          className={`rounded-[4px] border px-3 py-2 text-[11px] font-semibold transition-colors duration-150 ${
            activeCategory === category
              ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white"
              : "border-[var(--color-gray-200)] bg-white text-[var(--color-gray-600)]"
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
