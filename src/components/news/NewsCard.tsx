import Link from "next/link";

import { getCityBySlug } from "@/lib/constants/cities";
import type { NewsItem } from "@/types/news";

interface NewsCardProps {
  item: NewsItem;
}

function getCategoryLabel(category: NewsItem["category"]) {
  switch (category) {
    case "policy":
      return "정책";
    case "property":
      return "부동산";
    case "labor":
      return "노동";
    default:
      return "비즈니스";
  }
}

function getSourceLabel(source: NewsItem["source"]) {
  switch (source) {
    case "vnexpress":
      return "VNExpress";
    case "tuoitre":
      return "Tuoi Tre";
    default:
      return "KOTRA";
  }
}

function formatDate(date: Date | null) {
  if (!date) {
    return "-";
  }

  return new Intl.DateTimeFormat("ko-KR", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

export function NewsCard({ item }: NewsCardProps) {
  return (
    <article className="card-default p-5">
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-[3px] bg-[var(--color-blue-light)] px-2 py-[2px] text-[10px] font-semibold text-[var(--color-primary)]">
          {getCategoryLabel(item.category)}
        </span>
        {item.isBreaking ? (
          <span className="rounded-[3px] bg-[var(--color-red-light)] px-2 py-[2px] text-[10px] font-semibold text-[var(--color-action)]">
            속보
          </span>
        ) : null}
        {item.isBotGenerated ? (
          <span className="rounded-[3px] bg-[var(--color-green-light)] px-2 py-[2px] text-[10px] font-semibold text-[var(--color-success)]">
            AI 요약
          </span>
        ) : null}
      </div>

      <h3 className="mt-4 text-[16px] font-bold leading-6 text-[var(--color-ink)]">
        {item.titleKo}
      </h3>

      <p className="mt-3 text-[13px] leading-6 text-[var(--color-gray-600)]">
        {item.summaryKo}
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {item.cities.map((city) => (
          <span key={city} className="kbl-pill">
            {getCityBySlug(city)?.name ?? city}
          </span>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-[11px] text-[var(--color-gray-600)]">
        <div className="flex items-center gap-2">
          <span>{getSourceLabel(item.source)}</span>
          <span className="h-1 w-1 rounded-full bg-[var(--color-gray-400)]" />
          <span>{formatDate(item.publishedAt)}</span>
        </div>
        {item.originalUrl ? (
          <Link
            href={item.originalUrl}
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-[var(--color-primary)]"
          >
            원문 보기
          </Link>
        ) : null}
      </div>
    </article>
  );
}
