import {
  getRestaurantsFromDb,
  saveGooglePlaceId,
  applyAutoUpdate,
  closeDb,
} from "../lib/db.ts";
import { GooglePlacesClient } from "../lib/api-clients/google-places.ts";
import { diffEntityWithGoogle } from "../lib/diff-engine.ts";
import { detectClosure } from "../lib/decay-detector.ts";
import { processAlerts } from "../lib/alert-system.ts";
import { appendChangeHistory } from "../lib/db-operations.ts";

const API_KEY = process.env.GOOGLE_PLACES_API_KEY?.trim();
const SLACK_WEBHOOK = process.env.SLACK_WEBHOOK_URL?.trim();

export async function runDailyCheck(): Promise<void> {
  const startedAt = new Date().toISOString();
  console.log(`[${startedAt}] Daily check started (api_key=${API_KEY ? "set" : "NOT_SET"})`);

  const entities = await getRestaurantsFromDb();
  console.log(`Loaded ${entities.length} restaurants from DB`);

  const assessments = [];
  const history = [];

  if (!API_KEY) {
    // API 키가 없으면 구조만 실행하고 skip 기록
    console.log("GOOGLE_PLACES_API_KEY not set — skipping Google fetch, recording pending status");
    for (const e of entities) {
      history.push({
        timestamp: startedAt,
        entity_id: e.entity_id,
        change_type: "api_key_missing",
        critical: false,
        applied: false,
      });
    }
    await appendChangeHistory(history);
    await processAlerts(
      [
        {
          entity_id: "all",
          suspected: false,
          closed: false,
          reasons: [],
          severity: "ok",
        },
      ],
      SLACK_WEBHOOK,
    );
    console.log(`[${new Date().toISOString()}] Daily check completed (degraded mode). ${entities.length} entities pending.`);
    return;
  }

  const client = new GooglePlacesClient(API_KEY);

  for (const entity of entities) {
    try {
      // 1. place_id 해석 (없으면 find-place)
      let placeId = entity.google_place_id;
      if (!placeId) {
        const found = await client.findPlaceId(entity.name_ko, entity.location?.address_full, entity.location?.lat, entity.location?.lng);
        if (found) {
          placeId = found;
          await saveGooglePlaceId(entity.entity_id, found);
          history.push({
            timestamp: startedAt,
            entity_id: entity.entity_id,
            change_type: "place_id_resolved",
            before: null,
            after: found,
            applied: true,
          });
          console.log(`Resolved place_id for ${entity.entity_id}: ${found}`);
        } else {
          history.push({
            timestamp: startedAt,
            entity_id: entity.entity_id,
            change_type: "place_id_not_found",
            critical: true,
            applied: false,
          });
          console.warn(`Could not resolve place_id for ${entity.entity_id}`);
          await new Promise((r) => setTimeout(r, 200));
          continue;
        }
      }

      // 2. Google 상세 조회
      const google = await client.getPlaceDetails(placeId);
      if (!google) {
        history.push({
          timestamp: startedAt,
          entity_id: entity.entity_id,
          change_type: "google_fetch_failed",
          critical: true,
          applied: false,
        });
        await new Promise((r) => setTimeout(r, 200));
        continue;
      }

      // 3. diff 계산
      const diff = diffEntityWithGoogle(entity, google);

      // 4. 자동 갱신 가능한 항목 적용 (critical 아닌 것만)
      if (diff.auto_update_candidates.length > 0 && !diff.has_critical_changes) {
        const fields = diff.auto_update_candidates
          .map((f) => {
            const after = diff.changes.find((c) => c.field === f)?.after;
            if (after === undefined) return null;
            if (f === "rating" || f === "review_count") {
              const rs = { ...(entity.reviews_summary ?? {}) };
              if (f === "rating") rs.rating_avg = after as number;
              if (f === "review_count") rs.review_count_total = after as number;
              return { column: "reviews_summary", value: JSON.stringify(rs) };
            }
            if (f === "website") return { column: "website", value: after as string };
            if (f === "price_level") return { column: "pricing", value: JSON.stringify({ ...(entity.pricing ?? {}), level: after }) };
            return null;
          })
          .filter((x): x is { column: string; value: unknown } => x !== null);

        if (fields.length > 0) {
          await applyAutoUpdate(entity.entity_id, fields);
          for (const f of fields) {
            history.push({
              timestamp: startedAt,
              entity_id: entity.entity_id,
              change_type: "auto_update",
              field: f.column,
              after: f.value,
              applied: true,
            });
          }
          console.log(`Applied auto-updates for ${entity.entity_id}: ${fields.map((f) => f.column).join(", ")}`);
        }
      }

      // 5. 폐업 감지
      const lastCheckAt = entity.metadata?.last_checked ? new Date(entity.metadata.last_checked) : null;
      const assessment = detectClosure(entity, google, diff, lastCheckAt);
      assessments.push(assessment);
      if (assessment.severity !== "ok") {
        history.push({
          timestamp: startedAt,
          entity_id: entity.entity_id,
          change_type: `severity_${assessment.severity}`,
          critical: assessment.severity === "closed" || assessment.severity === "closure_suspected",
          after: assessment.reasons.join("; "),
          applied: false,
        });
      }

      await new Promise((r) => setTimeout(r, 200)); // rate limit
    } catch (err) {
      console.error(`Error checking ${entity.entity_id}:`, err);
    }
  }

  await appendChangeHistory(history);
  await processAlerts(assessments, SLACK_WEBHOOK);
  await closeDb();
  console.log(`[${new Date().toISOString()}] Daily check completed. ${entities.length} entities checked.`);
}

// CLI entrypoint
if (import.meta.url === `file://${process.argv[1]}`) {
  runDailyCheck()
    .catch((err) => {
      console.error("Fatal:", err);
      process.exit(1);
    })
    .finally(() => {
      closeDb().catch(() => {});
    });
}
