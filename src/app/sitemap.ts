import type { MetadataRoute } from "next";

import { cities } from "@/lib/constants/cities";
import { getBusinessListings } from "@/lib/db/queries/businesses";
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

  return [...staticEntries, ...cityEntries, ...businessEntries];
}
