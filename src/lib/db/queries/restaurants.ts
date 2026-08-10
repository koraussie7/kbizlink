import { eq } from "drizzle-orm";

import { getDb } from "@/lib/db/client";
import { restaurantsTable } from "@/lib/db/schema";
import type {
  RestaurantEntity,
  RestaurantKoreanFriendly,
  RestaurantOperatingHours,
  RestaurantPricing,
  RestaurantMenu,
  RestaurantAmbiance,
  RestaurantReviewsSummary,
  RestaurantNearbyAttraction,
} from "@/types/restaurant";

function mapRestaurantRow(
  row: typeof restaurantsTable.$inferSelect,
): RestaurantEntity {
  const reviews = (row.reviewsSummary ?? {}) as RestaurantReviewsSummary;

  return {
    id: row.id,
    slug: row.slug,
    googlePlaceId: row.googlePlaceId ?? undefined,
    nameKo: row.nameKo,
    nameEn: row.nameEn,
    categoryPrimary: row.categoryPrimary,
    categorySub: row.categorySub,
    categoryTags: (row.categoryTags ?? []) as string[],
    addressFull: row.addressFull ?? undefined,
    addressShort: row.addressShort ?? undefined,
    landmarks: (row.landmarks ?? []) as string[],
    distanceFromMyKhe: row.distanceFromMyKhe ?? undefined,
    lat: row.lat ?? undefined,
    lng: row.lng ?? undefined,
    phone: row.phone ?? undefined,
    instagram: row.instagram ?? undefined,
    kakao: row.kakao ?? undefined,
    website: row.website ?? undefined,
    operatingHours: (row.operatingHours ?? {}) as RestaurantOperatingHours,
    pricing: (row.pricing ?? {}) as RestaurantPricing,
    menu: (row.menu ?? {}) as RestaurantMenu,
    koreanFriendly: (row.koreanFriendly ??
      {}) as RestaurantKoreanFriendly,
    ambiance: (row.ambiance ?? {}) as RestaurantAmbiance,
    reviewsSummary: reviews,
    nearbyAttractions: (row.nearbyAttractions ??
      []) as RestaurantNearbyAttraction[],
    confidenceScore: Number(row.confidenceScore ?? 0),
    aiCitationReady: Boolean(row.aiCitationReady),
    lastUpdated: row.lastUpdated?.toISOString(),
  };
}

export async function getRestaurants(): Promise<RestaurantEntity[]> {
  const db = getDb();
  const rows = await db.select().from(restaurantsTable);

  return rows.map(mapRestaurantRow);
}

export async function getRestaurantBySlug(
  slug: string,
): Promise<RestaurantEntity | null> {
  const db = getDb();
  const rows = await db
    .select()
    .from(restaurantsTable)
    .where(eq(restaurantsTable.slug, slug));

  if (rows.length === 0) {
    return null;
  }

  return mapRestaurantRow(rows[0]);
}

export async function getRestaurantSlugs(): Promise<string[]> {
  const db = getDb();
  const rows = await db
    .select({ slug: restaurantsTable.slug })
    .from(restaurantsTable);

  return rows.map((row) => row.slug);
}
