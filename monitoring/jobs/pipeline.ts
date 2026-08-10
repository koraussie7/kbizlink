import { collectPlaces, close } from "./collect-osm-places.ts";
import { enrichRawPlaces } from "./enrich-places.ts";

// =============================================
// Batch pipeline: collect OSM POIs then enrich
// =============================================

const CITIES = [
  { lat: 16.06, lng: 108.24, radius: 3000, country: "VN", city: "Da Nang" },
];

export async function runPipeline(): Promise<void> {
  for (const c of CITIES) {
    await collectPlaces(c);
  }
  const r = await enrichRawPlaces(500);
  console.log(`Enrich pass: ${JSON.stringify(r)}`);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  runPipeline()
    .then(() => close())
    .then(() => process.exit(0))
    .catch(async (e) => {
      console.error("Failed:", e);
      await close();
      process.exit(1);
    });
}
