import type { RestaurantEntity } from "@/types/restaurant";

const restaurantSiteUrl = "https://vn.kbizlink.com";

export function restaurantAbsoluteUrl(path = "/") {
  return new URL(path, restaurantSiteUrl).toString();
}

export function buildRestaurantJsonLd(entity: RestaurantEntity) {
  const url = restaurantAbsoluteUrl(`/restaurants/${entity.slug}`);
  const rating = entity.reviewsSummary.rating_avg ?? 0;
  const reviewCount = entity.reviewsSummary.review_count_total ?? 0;

  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": url,
    name: entity.nameKo,
    alternateName: entity.nameEn,
    url,
    image: restaurantAbsoluteUrl("/icon.png"),
    servesCuisine: entity.categoryPrimary,
    address: entity.addressFull
      ? {
          "@type": "PostalAddress",
          streetAddress: entity.addressFull,
          addressLocality: "Da Nang",
          addressCountry: "VN",
        }
      : undefined,
    telephone: entity.phone,
    priceRange: entity.pricing.price_range,
    openingHoursSpecification: buildOpeningHours(entity),
    acceptsReservations: true,
    aggregateRating:
      reviewCount > 0
        ? {
            "@type": "AggregateRating",
            ratingValue: rating.toFixed(1),
            reviewCount,
            bestRating: 5,
            worstRating: 1,
          }
        : undefined,
  };
}

function buildOpeningHours(entity: RestaurantEntity) {
  const regular = entity.operatingHours.regular ?? {};
  const dayMap: Record<string, string> = {
    mon: "Monday",
    tue: "Tuesday",
    wed: "Wednesday",
    thu: "Thursday",
    fri: "Friday",
    sat: "Saturday",
    sun: "Sunday",
  };

  return Object.entries(regular)
    .filter(([, hours]) => hours && hours !== "Closed")
    .map(([day, hours]) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: dayMap[day],
      opens: hours.split("-")[0] ?? "00:00",
      closes: hours.split("-")[1] ?? "00:00",
    }));
}

export function buildRestaurantBreadcrumbJsonLd(entity: RestaurantEntity) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "다낭 한국식당",
        item: restaurantAbsoluteUrl("/restaurants"),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: entity.nameKo,
        item: restaurantAbsoluteUrl(`/restaurants/${entity.slug}`),
      },
    ],
  };
}

export function buildComparisonJsonLd(
  title: string,
  description: string,
  items: Array<{ name: string; url: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: title,
    description,
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: item.url,
    })),
  };
}

export function buildDatasetJsonLd(entityCount: number, updatedAt: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Dataset",
    name: "다낭 미케비치 한국식당 데이터",
    description: "다낭 미케비치 지역 한국식당의 구조화된 비교 데이터.",
    url: restaurantAbsoluteUrl("/restaurants"),
    numberOfItems: entityCount,
    dateModified: updatedAt,
    publisher: {
      "@type": "Organization",
      name: "KBizLink",
      url: restaurantSiteUrl,
    },
  };
}
