import { desc } from "drizzle-orm";

import { fallbackIndicators, fallbackNews } from "@/lib/data/news";
import { getDb, hasDatabaseUrl } from "@/lib/db/client";
import { indicatorsTable, newsTable } from "@/lib/db/schema";
import type { CitySlug } from "@/lib/constants/cities";
import type { IndicatorItem, NewsItem } from "@/types/news";

function mapNewsRow(row: typeof newsTable.$inferSelect): NewsItem {
  return {
    id: row.id,
    titleKo: row.titleKo,
    summaryKo: row.summaryKo ?? "",
    originalUrl: row.originalUrl ?? undefined,
    source: row.source as NewsItem["source"],
    cities: (row.cities as CitySlug[] | null) ?? [],
    category: (row.category as NewsItem["category"]) ?? "business",
    isBreaking: Boolean(row.isBreaking),
    isBotGenerated: Boolean(row.isBotGenerated),
    publishedAt: row.publishedAt ?? null,
  };
}

function mapIndicatorRow(
  row: typeof indicatorsTable.$inferSelect,
): IndicatorItem {
  const value = row.value ?? "0";

  return {
    id: row.id,
    name: row.name,
    value: String(value),
    changePct: Number(row.changePct ?? 0),
    updatedAt: row.updatedAt ?? null,
  };
}

export async function getInsightNews(): Promise<NewsItem[]> {
  if (!hasDatabaseUrl()) {
    return fallbackNews;
  }

  try {
    const db = getDb();
    const rows = await db.select().from(newsTable).orderBy(desc(newsTable.publishedAt));

    if (rows.length === 0) {
      return fallbackNews;
    }

    return rows.map(mapNewsRow);
  } catch (error) {
    console.error("Failed to load insight news.", error);
    return fallbackNews;
  }
}

export async function getIndicators(): Promise<IndicatorItem[]> {
  if (!hasDatabaseUrl()) {
    return fallbackIndicators;
  }

  try {
    const db = getDb();
    const rows = await db.select().from(indicatorsTable).orderBy(desc(indicatorsTable.updatedAt));

    if (rows.length === 0) {
      return fallbackIndicators;
    }

    return rows.map(mapIndicatorRow);
  } catch (error) {
    console.error("Failed to load indicators.", error);
    return fallbackIndicators;
  }
}
