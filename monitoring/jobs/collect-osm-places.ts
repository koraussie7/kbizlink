import postgres from "postgres";
import { z } from "zod";

// =============================================
// Overpass collector: pull POIs into `places`
// =============================================

const DATABASE_URL = process.env.DATABASE_URL ?? "postgresql://codex:CodexPg2026Safe!@127.0.0.1:5433/codexdb";
const OVERPASS = process.env.OVERPASS_URL ?? "https://overpass-api.de/api/interpreter";

const sql = postgres(DATABASE_URL);

// Zod schema for Overpass JSON response
const OverpassElement = z.object({
  type: z.enum(["node", "way", "relation"]),
  id: z.number(),
  lat: z.number().optional(),
  lon: z.number().optional(),
  center: z
    .object({ lat: z.number(), lon: z.number() })
    .optional(),
  tags: z.record(z.string(), z.unknown()).optional(),
});
const OverpassResponse = z.object({
  elements: z.array(OverpassElement),
});

// Category mapping: OSM tag -> our categories
function categorize(tags: Record<string, unknown>): { category: string; subcategory: string | null } {
  const t = (k: string) => (typeof tags[k] === "string" ? (tags[k] as string) : null);
  const amenity = t("amenity");
  const shop = t("shop");
  const tourism = t("tourism");
  const craft = t("craft");
  const healthcare = t("healthcare");

  if (amenity === "restaurant") {
    const cuisine = t("cuisine")?.toLowerCase() ?? "";
    if (cuisine.includes("korean")) return { category: "restaurant", subcategory: "korean_food" };
    if (cuisine.includes("bbq") || cuisine.includes("grill") || cuisine.includes("barbecue"))
      return { category: "restaurant", subcategory: "korean_bbq" };
    return { category: "restaurant", subcategory: null };
  }
  if (amenity === "cafe") return { category: "cafe", subcategory: null };
  if (amenity === "fast_food") return { category: "restaurant", subcategory: "fast_food" };
  if (amenity === "bar" || amenity === "pub") return { category: "bar", subcategory: null };
  if (tourism === "hotel") return { category: "hotel", subcategory: null };
  if (tourism === "guest_house") return { category: "hotel", subcategory: "guest_house" };
  if (tourism === "hostel") return { category: "hotel", subcategory: "hostel" };
  if (amenity === "hospital") return { category: "hospital", subcategory: null };
  if (amenity === "clinic" || healthcare === "clinic") return { category: "hospital", subcategory: "clinic" };
  if (amenity === "dentist") return { category: "hospital", subcategory: "dentist" };
  if (amenity === "pharmacy") return { category: "pharmacy", subcategory: null };
  if (amenity === "bank") return { category: "bank", subcategory: null };
  if (shop) return { category: "shop", subcategory: shop };
  if (craft) return { category: "craft", subcategory: craft };
  return { category: "other", subcategory: null };
}

function parseHours(tags: Record<string, unknown>): { opening_hours: unknown } | null {
  const raw = tags.opening_hours;
  if (typeof raw !== "string" || raw.trim() === "") return null;
  return { opening_hours: { osm_format: raw } };
}

// Generate self-owned place_id: VN-DNG-00012345
const CITY_CODES: Record<string, string> = {
  "Da Nang": "DNG",
  Seoul: "SEL",
  "Ho Chi Minh": "SGN",
  Hanoi: "HAN",
};

function makePlaceId(country: string, city: string, seq: number): string {
  const cc = (country || "VN").toUpperCase().slice(0, 2).replace(/[^A-Z]/g, "") || "XX";
  const cc3 = (CITY_CODES[city] ?? city.toUpperCase().replace(/[^A-Z]/g, "").slice(0, 3) ?? "XXX");
  return `${cc}-${cc3}-${String(seq).padStart(8, "0")}`;
}

// Extract name with fallbacks
function extractName(tags: Record<string, unknown>): string | null {
  for (const k of ["name:ko", "name", "brand"]) {
    const v = tags[k];
    if (typeof v === "string" && v.trim() !== "") return v;
  }
  return null;
}

function osmTypePrefix(type: string): string {
  return type === "node" ? "N" : type === "way" ? "W" : "R";
}

export async function collectPlaces(city: { lat: number; lng: number; radius: number; country: string; city: string }): Promise<number> {
  const { lat, lng, radius, country, city: cityName } = city;

  const query = `
    [out:json][timeout:60];
    (
      node["amenity"~"^(restaurant|cafe|fast_food|bar|pub)$"](${lat - radius / 111000},${lng - radius / 100000},${lat + radius / 111000},${lng + radius / 100000});
      node["tourism"~"^(hotel|guest_house|hostel)$"](${lat - radius / 111000},${lng - radius / 100000},${lat + radius / 111000},${lng + radius / 100000});
      way["amenity"~"^(restaurant|cafe|fast_food|bar|pub)$"](${lat - radius / 111000},${lng - radius / 100000},${lat + radius / 111000},${lng + radius / 100000});
      way["tourism"~"^(hotel|guest_house|hostel)$"](${lat - radius / 111000},${lng - radius / 100000},${lat + radius / 111000},${lng + radius / 100000});
    );
    out body center;
  `;

  console.log(`Querying Overpass for ${cityName} (radius ${radius}m)...`);

  const MAX_ATTEMPTS = 4;
  let lastErr: Error | null = null;
  let raw: z.infer<typeof OverpassResponse> | null = null;

  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    try {
      const resp = await fetch(OVERPASS, {
        method: "POST",
        body: new URLSearchParams({ data: query }),
        headers: { "User-Agent": "kbl-place-collector/1.0 (Da Nang AEO)" },
      });
      if (resp.status === 504 || resp.status === 429 || resp.status === 503) {
        lastErr = new Error(`Overpass HTTP ${resp.status} (attempt ${attempt})`);
        const wait = 8000 * attempt;
        console.warn(`Overpass busy (${resp.status}), retrying in ${wait / 1000}s...`);
        await new Promise((r) => setTimeout(r, wait));
        continue;
      }
      if (!resp.ok) {
        throw new Error(`Overpass HTTP ${resp.status}`);
      }
      raw = OverpassResponse.parse(await resp.json());
      break;
    } catch (e) {
      lastErr = e instanceof Error ? e : new Error(String(e));
      console.warn(`Overpass attempt ${attempt} failed: ${lastErr.message}`);
      if (attempt < MAX_ATTEMPTS) await new Promise((r) => setTimeout(r, 5000 * attempt));
    }
  }

  if (!raw) throw lastErr ?? new Error("Overpass request failed after retries");
  console.log(`Overpass returned ${raw.elements.length} elements`);

  let inserted = 0;
  let updated = 0;
  const startSeq = Math.floor(Date.now() / 1000) % 100000000; // rough monotonic seed

  for (let i = 0; i < raw.elements.length; i++) {
    const el = raw.elements[i];
    const tags = (el.tags ?? {}) as Record<string, unknown>;
    const name = extractName(tags);
    if (!name) continue;

    const latF = el.lat ?? el.center?.lat;
    const lonF = el.lon ?? el.center?.lon;
    if (latF == null || lonF == null) continue;

    const { category, subcategory } = categorize(tags);
    const osmSourceId = `${osmTypePrefix(el.type)}${el.id}`;
    const sourceId = `osm:${osmSourceId}`;

    // find existing place by source_id
    const existing = await sql`
      SELECT place_id, name, name_ko FROM places
      WHERE source = 'osm' AND source_id = ${sourceId}
      LIMIT 1
    `;

    if (existing.length > 0) {
      // refresh coordinates + tags (but don't overwrite curated fields)
      await sql`
        UPDATE places SET
          latitude = ${latF}, longitude = ${lonF},
          geom = ST_SetSRID(ST_MakePoint(${lonF}, ${latF}), 4326),
          last_checked_at = now()
        WHERE place_id = ${existing[0].place_id}
      `;
      await sql`
        INSERT INTO place_sources (place_id, source, source_id, raw_payload, captured_at)
        VALUES (${existing[0].place_id}, 'osm', ${sourceId}, ${JSON.stringify(el)}, now())
        ON CONFLICT DO NOTHING
      `;
      updated++;
      continue;
    }

    // new place
    const placeId = makePlaceId(country, cityName, startSeq + i);
    const nameKo = tags["name:ko"] as string | undefined;

    await sql`
      INSERT INTO places (
        place_id, name, name_ko, category, subcategory,
        country, city, address, latitude, longitude, geom,
        phone, website, opening_hours, data_status, confidence,
        provenance, source, source_id, external_ids,
        last_checked_at
      ) VALUES (
        ${placeId}, ${name}, ${nameKo ?? null}, ${category}, ${subcategory},
        ${country}, ${cityName}, ${typeof tags["addr:full"] === "string" ? tags["addr:full"] : null},
        ${latF}, ${lonF}, ST_SetSRID(ST_MakePoint(${lonF}, ${latF}), 4326),
        ${typeof tags["phone"] === "string" ? tags["phone"] : null},
        ${typeof tags["website"] === "string" ? tags["website"] : null},
        ${parseHours(tags)?.opening_hours ?? null},
        'raw', '0.5',
        ${JSON.stringify({ osm: { tags } })},
        'osm', ${sourceId}, ${JSON.stringify({ osm: osmSourceId })},
        now()
      )
    `;
    await sql`
      INSERT INTO place_sources (place_id, source, source_id, raw_payload, captured_at)
      VALUES (${placeId}, 'osm', ${sourceId}, ${JSON.stringify(el)}, now())
    `;
    inserted++;
  }

  console.log(`${cityName}: inserted=${inserted} updated=${updated}`);
  return inserted;
}

export async function close(): Promise<void> {
  await sql.end();
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const cities = [
    { lat: 16.06, lng: 108.24, radius: 3000, country: "VN", city: "Da Nang" },
  ];
  collectPlaces(cities[0])
    .then(async (n) => {
      await close();
      console.log(`Total inserted: ${n}`);
    })
    .catch(async (e) => {
      console.error("Failed:", e);
      await close();
      process.exit(1);
    });
}
