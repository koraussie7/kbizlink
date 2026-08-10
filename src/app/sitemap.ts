import type { MetadataRoute } from "next";

import { comparisonScenarios } from "@/lib/comparison";
import { cities } from "@/lib/constants/cities";
import { getBusinessListings } from "@/lib/db/queries/businesses";
import { getRestaurants } from "@/lib/db/queries/restaurants";
import { restaurantAbsoluteUrl } from "@/lib/jsonld";
import { absoluteUrl } from "@/lib/seo";

const staticRoutes = [
  "/",
  "/business",
  "/property",
  "/visa",
  "/retire",
  "/directory",
  "/insight",
  "/ask",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const businesses = await getBusinessListings();
  const restaurants = await getRestaurants();
  const lastModified = new Date();

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: absoluteUrl(route),
    lastModified,
    changeFrequency: route === "/" ? "daily" : "weekly",
    priority: route === "/" ? 1 : 0.8,
  }));

  const cityEntries: MetadataRoute.Sitemap = cities.map((city) => ({
    url: absoluteUrl(`/city/${city.slug}`),
    lastModified,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  const businessEntries: MetadataRoute.Sitemap = businesses.map((business) => ({
    url: absoluteUrl(`/directory/${business.id}`),
    lastModified,
    changeFrequency: "weekly",
    priority: 0.6,
  }));

  const restaurantListEntry: MetadataRoute.Sitemap = [
    {
      url: restaurantAbsoluteUrl("/restaurants"),
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: restaurantAbsoluteUrl("/compare"),
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];

  const compareEntries: MetadataRoute.Sitemap = comparisonScenarios.map(
    (scenario) => ({
      url: restaurantAbsoluteUrl(`/compare/${scenario.slug}`),
      lastModified,
      changeFrequency: "weekly",
      priority: 0.7,
    }),
  );

  const restaurantEntries: MetadataRoute.Sitemap = restaurants.map((restaurant) => ({
    url: restaurantAbsoluteUrl(`/restaurants/${restaurant.slug}`),
    lastModified,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [
    ...staticEntries,
    ...cityEntries,
    ...businessEntries,
    ...restaurantListEntry,
    ...compareEntries,
    ...restaurantEntries,
  ];
}
