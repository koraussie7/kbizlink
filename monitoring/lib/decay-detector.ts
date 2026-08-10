import type { RestaurantRecord } from "../types.ts";
import type { GooglePlace } from "./api-clients/google-places.ts";
import type { EntityDiff } from "./diff-engine.ts";
import { MONITORING_THRESHOLDS } from "../config/thresholds.ts";

export interface ClosureAssessment {
  entity_id: string;
  suspected: boolean;
  closed: boolean;
  reasons: string[];
  severity: "ok" | "needs_update" | "closure_suspected" | "closed";
}

export function detectClosure(
  entity: RestaurantRecord,
  google: GooglePlace | null,
  diff: EntityDiff,
  lastCheckAt: Date | null,
): ClosureAssessment {
  const t = MONITORING_THRESHOLDS.closure;
  const reasons: string[] = [];

  // Google이 영구폐업 표시
  if (google?.business_status === "CLOSED_PERMANENTLY" || google?.permanently_closed) {
    reasons.push("Google Places에 영구폐업 표시");
  }

  // 리뷰 오래 전 중단
  const lastUpdated = lastCheckAt ?? new Date(entity.metadata?.last_checked ?? 0);
  const monthsSince = (Date.now() - lastUpdated.getTime()) / (1000 * 60 * 60 * 24 * 30);
  if (monthsSince > t.no_review_months) {
    reasons.push(`최근 갱신 ${Math.round(monthsSince)}개월 전 (임계값 ${t.no_review_months}개월)`);
  }

  // 평점 급락 (0.5 이상)
  const ratingDrop = diff.changes.find((c) => c.field === "rating");
  if (ratingDrop && typeof ratingDrop.before === "number" && typeof ratingDrop.after === "number") {
    if (ratingDrop.before - ratingDrop.after >= MONITORING_THRESHOLDS.needs_update.rating_drop) {
      reasons.push(`평점 ${ratingDrop.before} → ${ratingDrop.after} 급락`);
    }
  }

  const closed = google?.business_status === "CLOSED_PERMANENTLY" || google?.permanently_closed === true;

  let severity: ClosureAssessment["severity"] = "ok";
  if (closed) severity = "closed";
  else if (reasons.length >= t.multiple_source_agreement) severity = "closure_suspected";
  else if (reasons.length > 0) severity = "needs_update";

  return {
    entity_id: entity.entity_id,
    suspected: severity === "closure_suspected",
    closed,
    reasons,
    severity,
  };
}
