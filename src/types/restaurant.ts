export interface RestaurantOperatingHours {
  regular?: Record<string, string>;
  break_time?: string | null;
  last_order?: string;
  closed_days?: string[];
  note?: string;
}

export interface RestaurantPricing {
  average_per_person?: string;
  currency?: string;
  price_range?: string;
  signature_dishes_price?: Array<{ menu: string; price: string }>;
}

export interface RestaurantMenu {
  signature?: string[];
  categories?: string[];
  korean_original?: string[];
  localized?: string[];
}

export interface RestaurantKoreanFriendly {
  korean_speaking_staff?: boolean;
  korean_menu_available?: boolean;
  korean_owned_or_chef?: boolean;
  kakao_friend_added?: boolean;
}

export interface RestaurantAmbiance {
  kid_friendly?: boolean;
  group_friendly?: boolean;
  seating_capacity?: string;
  private_room?: boolean;
}

export interface RestaurantReviewsSummary {
  rating_avg?: number;
  review_count_total?: number;
}

export interface RestaurantNearbyAttraction {
  name: string;
  distance: string;
}

export interface RestaurantEntity {
  id: string;
  slug: string;
  googlePlaceId?: string;
  nameKo: string;
  nameEn: string;
  categoryPrimary: string;
  categorySub: string;
  categoryTags: string[];
  addressFull?: string;
  addressShort?: string;
  landmarks: string[];
  distanceFromMyKhe?: string;
  lat?: number;
  lng?: number;
  phone?: string;
  instagram?: string;
  kakao?: string;
  website?: string;
  operatingHours: RestaurantOperatingHours;
  pricing: RestaurantPricing;
  menu: RestaurantMenu;
  koreanFriendly: RestaurantKoreanFriendly;
  ambiance: RestaurantAmbiance;
  reviewsSummary: RestaurantReviewsSummary;
  nearbyAttractions: RestaurantNearbyAttraction[];
  confidenceScore: number;
  aiCitationReady: boolean;
  lastUpdated?: string;
}

export type RestaurantSortKey = "rating" | "reviewCount" | "confidence";
