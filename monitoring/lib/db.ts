import postgres from "postgres";
import type { RestaurantRecord } from "../types.ts";

// DATABASE_URL is loaded via --env-file=.env
const sql = postgres(process.env.DATABASE_URL ?? "postgresql://codex:CodexPg2026Safe!@127.0.0.1:5433/codexdb");

// Load restaurants from DB, mapping columns to RestaurantRecord shape
export async function getRestaurantsFromDb(): Promise<RestaurantRecord[]> {
  const rows = await sql`
    SELECT
      slug AS entity_id,
      slug,
      google_place_id,
      name_en AS name,
      name_ko,
      address_full,
      lat,
      lng,
      phone,
      website,
      instagram,
      pricing,
      reviews_summary,
      last_updated::text AS last_checked
    FROM restaurants
    ORDER BY slug
  `;

  return rows.map((r: Record<string, unknown>) => ({
    entity_id: String(r.entity_id),
    slug: String(r.slug),
    google_place_id: (r.google_place_id as string | null) ?? null,
    name: String(r.name),
    name_ko: String(r.name_ko),
    location: {
      address_full: (r.address_full as string | undefined) ?? undefined,
      lat: (r.lat as number | null) ?? undefined,
      lng: (r.lng as number | null) ?? undefined,
    },
    contact: {
      phone: (r.phone as string | undefined) ?? undefined,
      website: (r.website as string | undefined) ?? undefined,
      instagram: (r.instagram as string | undefined) ?? undefined,
    },
    pricing: (r.pricing as { level?: number } | undefined) ?? undefined,
    reviews_summary: (r.reviews_summary as { rating_avg?: number; review_count_total?: number } | undefined) ?? undefined,
    metadata: {
      last_checked: (r.last_checked as string | undefined) ?? undefined,
    },
  }));
}

// Persist a place_id back to DB (find-place resolution)
export async function saveGooglePlaceId(entityId: string, placeId: string): Promise<void> {
  await sql`
    UPDATE restaurants
    SET google_place_id = ${placeId}, last_updated = NOW()
    WHERE slug = ${entityId}
  `;
}

// Apply auto-updatable fields from Google diff.
// Column names come from a fixed whitelist, so no user input in identifiers.
export async function applyAutoUpdate(
  entityId: string,
  fields: Array<{ column: string; value: unknown }>,
): Promise<void> {
  const allowed = new Set(["reviews_summary", "website", "pricing", "phone", "instagram"]);
  for (const f of fields) {
    if (!allowed.has(f.column)) {
      console.warn(`Skipping disallowed column update: ${f.column}`);
      continue;
    }
    await sql`
      UPDATE restaurants
      SET ${sql(f.column)} = ${f.value}, last_updated = NOW()
      WHERE slug = ${entityId}
    `;
  }
}

export async function closeDb(): Promise<void> {
  await sql.end();
}
