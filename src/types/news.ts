import type { CitySlug } from "@/lib/constants/cities";

export type NewsCategory = "policy" | "business" | "property" | "labor";
export type NewsSource = "vnexpress" | "kotra" | "tuoitre";

export interface NewsItem {
  id: string;
  titleKo: string;
  summaryKo: string;
  originalUrl?: string;
  source: NewsSource;
  cities: CitySlug[];
  category: NewsCategory;
  isBreaking: boolean;
  isBotGenerated: boolean;
  publishedAt: Date | null;
}

export interface IndicatorItem {
  id: string;
  name: string;
  value: string;
  changePct: number;
  updatedAt: Date | null;
}
