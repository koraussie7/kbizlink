import Link from "next/link";

import type { CitySlug } from "@/lib/constants/cities";
import { cities } from "@/lib/constants/cities";

interface CityFilterTabsProps {
  activeCity?: CitySlug | "all";
}

const allCityItem = {
  slug: "all" as const,
  name: "전체",
  href: "/",
  color: "var(--color-primary)",
};

export function CityFilterTabs({ activeCity = "all" }: CityFilterTabsProps) {
  const items = [
    allCityItem,
    ...cities.map((city) => ({
      slug: city.slug,
      name: city.name,
      href: `/city/${city.slug}`,
      color: city.color,
    })),
  ];

  return (
    <section className="border-b border-[var(--color-gray-200)] bg-white">
      <div className="section-shell py-4">
        <div className="flex flex-wrap gap-2">
          {items.map((item) => {
            const isActive = item.slug === activeCity;

            return (
              <Link
                key={item.slug}
                href={item.href}
                className="inline-flex min-h-11 items-center rounded-[4px] border-2 px-3 text-[11px] font-semibold transition-colors duration-150"
                style={{
                  borderColor: isActive ? item.color : "var(--color-gray-200)",
                  backgroundColor: isActive ? item.color : "#FFFFFF",
                  color: isActive ? "#FFFFFF" : "var(--color-primary)",
                }}
              >
                {item.name}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
