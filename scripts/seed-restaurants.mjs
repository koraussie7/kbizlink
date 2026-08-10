import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import postgres from "postgres";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");
const envPath = path.join(rootDir, ".env.local");

let databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  for (const envFile of [".env.local", ".env"]) {
    try {
      const envText = await readFile(path.join(rootDir, envFile), "utf8");
      const match = envText.match(/^DATABASE_URL=(.+)$/m);
      if (match?.[1]) {
        databaseUrl = match[1];
        break;
      }
    } catch {
      // ignore missing file
    }
  }
}

if (!databaseUrl) {
  throw new Error("DATABASE_URL is not configured.");
}

const sql = postgres(databaseUrl, {
  max: 1,
  prepare: false,
});

const entityPath = path.join(rootDir, "data", "entities.json");
const entities = JSON.parse(await readFile(entityPath, "utf8"));

const now = new Date();

for (const e of entities) {
  const name = e.name ?? {};
  const category = e.category ?? {};
  const location = e.location ?? {};
  const contact = e.contact ?? {};
  const reviews = e.reviews_summary ?? {};
  const metadata = e.metadata ?? {};
  const coords = location.coordinates ?? {};

  await sql`
    INSERT INTO restaurants (
      slug, google_place_id, name_ko, name_en,
      category_primary, category_sub, category_tags,
      address_full, address_short, landmarks,
      distance_from_my_khe, lat, lng,
      phone, instagram, kakao, website,
      operating_hours, pricing, menu, korean_friendly,
      ambiance, reviews_summary, nearby_attractions,
      confidence_score, ai_citation_ready, last_updated, updated_at
    ) VALUES (
      ${e.entity_id}, ${e.google_place_id ?? ""}, ${name.ko ?? ""}, ${name.en ?? ""},
      ${category.primary ?? ""}, ${category.sub ?? ""}, ${category.tags ?? []},
      ${location.address_full ?? null}, ${location.address_short ?? null}, ${location.landmarks ?? []},
      ${location.distance_from_my_khe ?? null}, ${coords.lat ?? null}, ${coords.lng ?? null},
      ${contact.phone ?? null}, ${contact.instagram ?? ""}, ${contact.kakao ?? ""}, ${contact.website ?? null},
      ${JSON.stringify(e.operating_hours ?? {})}, ${JSON.stringify(e.pricing ?? {})}, ${JSON.stringify(e.menu ?? {})}, ${JSON.stringify(e.korean_friendly ?? {})},
      ${JSON.stringify(e.ambiance ?? {})}, ${JSON.stringify(reviews)}, ${JSON.stringify(e.nearby_attractions ?? [])},
      ${metadata.confidence_score ?? 0}, ${metadata.ai_citation_ready ?? true}, ${metadata.last_updated ? new Date(metadata.last_updated) : now}, ${now}
    )
    ON CONFLICT (slug) DO UPDATE SET
      name_ko = EXCLUDED.name_ko,
      name_en = EXCLUDED.name_en,
      category_primary = EXCLUDED.category_primary,
      category_sub = EXCLUDED.category_sub,
      category_tags = EXCLUDED.category_tags,
      address_full = EXCLUDED.address_full,
      address_short = EXCLUDED.address_short,
      landmarks = EXCLUDED.landmarks,
      distance_from_my_khe = EXCLUDED.distance_from_my_khe,
      lat = EXCLUDED.lat,
      lng = EXCLUDED.lng,
      phone = EXCLUDED.phone,
      instagram = EXCLUDED.instagram,
      kakao = EXCLUDED.kakao,
      website = EXCLUDED.website,
      operating_hours = EXCLUDED.operating_hours,
      pricing = EXCLUDED.pricing,
      menu = EXCLUDED.menu,
      korean_friendly = EXCLUDED.korean_friendly,
      ambiance = EXCLUDED.ambiance,
      reviews_summary = EXCLUDED.reviews_summary,
      nearby_attractions = EXCLUDED.nearby_attractions,
      confidence_score = EXCLUDED.confidence_score,
      ai_citation_ready = EXCLUDED.ai_citation_ready,
      last_updated = EXCLUDED.last_updated,
      updated_at = ${now};
`;

  console.log(`Seeded ${e.entity_id}`);
}

const [{ count }] = await sql`SELECT count(*)::int AS count FROM restaurants`;
console.log(`Total restaurants in DB: ${count}`);

await sql.end();
