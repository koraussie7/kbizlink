import type { CitySlug } from "@/lib/constants/cities";

export type BusinessCategory =
  | "법무"
  | "회계"
  | "부동산"
  | "물류"
  | "통번역"
  | "IT"
  | "F&B"
  | "의료";

export interface BusinessListing {
  id: string;
  name: string;
  nameKo: string;
  description: string;
  descriptionKo: string;
  category: BusinessCategory;
  cities: CitySlug[];
  isPremium: boolean;
  isVerified: boolean;
  contactEmail?: string;
  contactPhone?: string;
  website?: string;
  logoUrl?: string;
  rating: number;
  reviewCount: number;
  plan: "free" | "premium" | "sponsor";
}
