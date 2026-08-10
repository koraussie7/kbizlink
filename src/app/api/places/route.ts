import { NextResponse } from "next/server";
import { sql } from "drizzle-orm";
import { getDb } from "@/lib/db/client";

// =============================================
// GET /api/places
// Generic Place Graph query API.
// Query params:
//   q          - text search on name/aliases
//   category   - restaurant / cafe / hotel ...
//   subcategory- korean_food / korean_bbq ...
//   city       - city name
//   lat,lng,radius - nearby search (radius meters, default 2000)
//   limit      - default 20, max 100
//   status     - data_status filter
// =============================================

export async function GET(request: Request) {
  const url = new URL(request.url);
  const q = url.searchParams.get("q");
  const category = url.searchParams.get("category");
  const subcategory = url.searchParams.get("subcategory");
  const city = url.searchParams.get("city");
  const lat = url.searchParams.get("lat");
  const lng = url.searchParams.get("lng");
  const radius = Number(url.searchParams.get("radius") ?? 2000);
  const limit = Math.min(Number(url.searchParams.get("limit") ?? 20), 100);
  const status = url.searchParams.get("status");

  try {
    const conditions: ReturnType<typeof sql>[] = [sql`1 = 1`];

    if (q) {
      conditions.push(sql`(name ILIKE ${`%${q}%`} OR name_ko ILIKE ${`%${q}%`} OR aliases::text ILIKE ${`%${q}%`})`);
    }
    if (category) conditions.push(sql`category = ${category}`);
    if (subcategory) conditions.push(sql`subcategory = ${subcategory}`);
    if (city) conditions.push(sql`city = ${city}`);
    if (status) conditions.push(sql`data_status = ${status}`);

    const where = conditions.length > 0 ? sql`WHERE ${sql.join(conditions, sql` AND `)}` : sql``;

    const db = getDb();
    let rows: unknown[];

    if (lat && lng) {
      const latN = Number(lat);
      const lngN = Number(lng);
      const cols = sql`
        place_id, name, name_ko, category, subcategory, country, city, district,
        address, latitude, longitude, phone, website, opening_hours, price_level,
        data_status, confidence,
        ROUND((geom::geography <-> ST_SetSRID(ST_MakePoint(${lngN}, ${latN}), 4326)::geography)::numeric) AS distance_m
      `;
      rows = await db.execute(sql`
        SELECT ${cols}
        FROM places
        ${where}
        AND ST_DWithin(geom::geography, ST_SetSRID(ST_MakePoint(${lngN}, ${latN}), 4326)::geography, ${radius})
        ORDER BY geom::geography <-> ST_SetSRID(ST_MakePoint(${lngN}, ${latN}), 4326)::geography
        LIMIT ${limit}
      `);
      rows = (rows as unknown as { rows: unknown[] }).rows ?? rows;
    } else {
      rows = await db.execute(sql`
        SELECT place_id, name, name_ko, category, subcategory, country, city, district,
               address, latitude, longitude, phone, website, opening_hours, price_level,
               data_status, confidence
        FROM places
        ${where}
        ORDER BY confidence DESC, updated_at DESC
        LIMIT ${limit}
      `);
      rows = (rows as unknown as { rows: unknown[] }).rows ?? rows;
    }

    return NextResponse.json({ count: rows.length, results: rows });
  } catch (err) {
    console.error("[/api/places] error:", err);
    return NextResponse.json({ error: "query failed" }, { status: 500 });
  }
}
