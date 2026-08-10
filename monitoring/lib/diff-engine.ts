import type { RestaurantRecord } from "../types.ts";
import type { GooglePlace } from "./api-clients/google-places.ts";

export interface FieldDiff {
  field: string;
  before: unknown;
  after: unknown;
  critical: boolean; // critical = needs human review, not auto-applied
}

export interface EntityDiff {
  entity_id: string;
  changes: FieldDiff[];
  auto_update_candidates: string[];
  has_critical_changes: boolean;
}

const closeEnough = (a: string, b: string): boolean => a.replace(/[\s-]/g, "") === b.replace(/[\s-]/g, "");

export function diffEntityWithGoogle(entity: RestaurantRecord, google: GooglePlace | null): EntityDiff {
  const changes: FieldDiff[] = [];
  const autoUpdateCandidates: string[] = [];

  if (!google) {
    return {
      entity_id: entity.entity_id,
      changes: [
        {
          field: "google_place",
          before: "present",
          after: "not_found",
          critical: true,
        },
      ],
      auto_update_candidates: [],
      has_critical_changes: true,
    };
  }

  // 평점 (0.1 이상 차이면 기록)
  const dbRating = entity.reviews_summary?.rating_avg;
  const dbCount = entity.reviews_summary?.review_count_total;
  if (typeof dbRating === "number" && typeof google.rating === "number" && Math.abs(dbRating - google.rating) >= 0.1) {
    changes.push({
      field: "rating",
      before: dbRating,
      after: google.rating,
      critical: Math.abs(dbRating - google.rating) >= 0.5,
    });
    if (Math.abs(dbRating - google.rating) < 0.5) autoUpdateCandidates.push("rating");
  }
  if (typeof dbCount === "number" && typeof google.user_ratings_total === "number" && dbCount !== google.user_ratings_total) {
    changes.push({ field: "review_count", before: dbCount, after: google.user_ratings_total, critical: false });
    autoUpdateCandidates.push("review_count");
  }

  // 전화번호
  const dbPhone = entity.contact?.phone;
  if (dbPhone && google.formatted_phone_number && !closeEnough(dbPhone, google.formatted_phone_number)) {
    changes.push({ field: "phone", before: dbPhone, after: google.formatted_phone_number, critical: true });
  }

  // 웹사이트
  const dbWebsite = entity.contact?.website;
  if (dbWebsite && google.website && dbWebsite !== google.website) {
    changes.push({ field: "website", before: dbWebsite, after: google.website, critical: false });
    autoUpdateCandidates.push("website");
  }

  // 주소
  const dbAddress = entity.location?.address_full;
  if (dbAddress && google.formatted_address && !closeEnough(dbAddress, google.formatted_address)) {
    changes.push({ field: "address", before: dbAddress, after: google.formatted_address, critical: true });
  }

  // 가격대
  const dbPrice = entity.pricing?.level;
  if (typeof dbPrice === "number" && typeof google.price_level === "number" && dbPrice !== google.price_level) {
    changes.push({ field: "price_level", before: dbPrice, after: google.price_level, critical: false });
    autoUpdateCandidates.push("price_level");
  }

  return {
    entity_id: entity.entity_id,
    changes,
    auto_update_candidates: autoUpdateCandidates,
    has_critical_changes: changes.some((c) => c.critical),
  };
}
