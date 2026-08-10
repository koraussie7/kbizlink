import { getRestaurantsFromDb, saveGooglePlaceId, closeDb } from "../lib/db.ts";
import { GooglePlacesClient } from "../lib/api-clients/google-places.ts";

// One-off job: resolve google_place_id for entities missing it.
const API_KEY = process.env.GOOGLE_PLACES_API_KEY?.trim();

export async function resolvePlaceIds(): Promise<void> {
  if (!API_KEY) {
    console.error("GOOGLE_PLACES_API_KEY not set — cannot resolve place ids.");
    process.exitCode = 1;
    return;
  }
  const client = new GooglePlacesClient(API_KEY);
  const entities = await getRestaurantsFromDb();
  let resolved = 0;
  for (const e of entities) {
    if (e.google_place_id) {
      console.log(`[skip] ${e.entity_id} already has ${e.google_place_id}`);
      continue;
    }
    const found = await client.findPlaceId(e.name_ko, e.location?.address_full, e.location?.lat, e.location?.lng);
    if (found) {
      await saveGooglePlaceId(e.entity_id, found);
      resolved++;
      console.log(`[ok] ${e.entity_id} -> ${found}`);
    } else {
      console.warn(`[miss] ${e.entity_id} (${e.name_ko})`);
    }
    await new Promise((r) => setTimeout(r, 200));
  }
  console.log(`Done. resolved=${resolved}/${entities.length}`);
  await closeDb();
}

if (import.meta.url === `file://${process.argv[1]}`) {
  resolvePlaceIds()
    .catch((err) => {
      console.error("Fatal:", err);
      process.exit(1);
    })
    .finally(() => {
      closeDb().catch(() => {});
    });
}
