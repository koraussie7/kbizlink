export interface ReviewsSummary {
  rating_avg?: number;
  review_count_total?: number;
}

export interface RestaurantRecord {
  entity_id: string;
  slug: string;
  google_place_id: string | null;
  name: string;
  name_ko: string;
  location?: {
    address_full?: string;
    lat?: number;
    lng?: number;
  };
  contact?: {
    phone?: string;
    website?: string;
    instagram?: string;
  };
  pricing?: {
    level?: number;
  };
  reviews_summary?: ReviewsSummary;
  metadata?: {
    last_checked?: string;
  };
}
