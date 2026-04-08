import { businesses as fallbackBusinesses } from "@/lib/data/businesses";
import { getDb, hasDatabaseUrl } from "@/lib/db/client";
import { businessesTable } from "@/lib/db/schema";
import type { CitySlug } from "@/lib/constants/cities";
import type { BusinessListing } from "@/types/directory";

function mapBusinessRow(
  row: typeof businessesTable.$inferSelect,
): BusinessListing {
  return {
    id: row.id,
    name: row.name,
    nameKo: row.nameKo,
    description: row.description ?? "",
    descriptionKo: row.descriptionKo ?? "",
    category: row.category as BusinessListing["category"],
    cities: row.cities as CitySlug[],
    isPremium: Boolean(row.isPremium),
    isVerified: Boolean(row.isVerified),
    contactEmail: row.contactEmail ?? undefined,
    contactPhone: row.contactPhone ?? undefined,
    website: row.website ?? undefined,
    logoUrl: row.logoUrl ?? undefined,
    rating: Number(row.rating ?? 0),
    reviewCount: row.reviewCount ?? 0,
    plan: (row.plan as BusinessListing["plan"]) ?? "free",
  };
}

export async function getBusinessListings(): Promise<BusinessListing[]> {
  if (!hasDatabaseUrl()) {
    return fallbackBusinesses;
  }

  try {
    const db = getDb();
    const rows = await db.select().from(businessesTable);

    if (rows.length === 0) {
      return fallbackBusinesses;
    }

    return rows.map(mapBusinessRow);
  } catch (error) {
    console.error(
      "Failed to load businesses from database, using fallback data.",
      error,
    );
    return fallbackBusinesses;
  }
}

export async function getBusinessesByCity(city: CitySlug) {
  const items = await getBusinessListings();
  return items.filter((business) => business.cities.includes(city));
}

export async function getBusinessById(id: string) {
  const items = await getBusinessListings();
  return items.find((business) => business.id === id) ?? null;
}

export async function getRelatedBusinesses(
  businessId: string,
  category: BusinessListing["category"],
  cities: CitySlug[],
) {
  const items = await getBusinessListings();

  return items
    .filter((business) => business.id !== businessId)
    .filter(
      (business) =>
        business.category === category ||
        business.cities.some((city) => cities.includes(city)),
    )
    .slice(0, 3);
}
