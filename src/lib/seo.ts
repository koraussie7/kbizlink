import type { BusinessListing } from "@/types/directory";

const siteUrl = "https://kbizlink.com";

export function absoluteUrl(path = "/") {
  return new URL(path, siteUrl).toString();
}

export function buildWebsiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "KBizLink",
    url: siteUrl,
    inLanguage: "ko-KR",
    description:
      "법인설립, 부동산, 비자, 은퇴 이주 의사결정을 위한 베트남 비즈니스 인텔리전스 플랫폼",
  };
}

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "KBizLink",
    url: siteUrl,
    logo: absoluteUrl("/icon.png"),
    sameAs: [siteUrl],
  };
}

export function buildLocalBusinessJsonLd(business: BusinessListing) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: business.nameKo,
    alternateName: business.name,
    description: business.descriptionKo,
    url: absoluteUrl(`/directory/${business.id}`),
    image: business.logoUrl ?? absoluteUrl("/icon.png"),
    email: business.contactEmail,
    telephone: business.contactPhone,
    areaServed: business.cities,
    aggregateRating:
      business.reviewCount > 0
        ? {
            "@type": "AggregateRating",
            ratingValue: business.rating.toFixed(1),
            reviewCount: business.reviewCount,
          }
        : undefined,
  };
}
