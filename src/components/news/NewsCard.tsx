import Link from "next/link";

import { getCityBySlug } from "@/lib/constants/cities";
import type { NewsItem } from "@/types/news";

interface NewsCardProps {
  item: NewsItem;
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
    <article className="card-default overflow-hidden">
      <div className="grid md:grid-cols-[3px_minmax(0,1fr)]">
        <div
          className={item.isBreaking ? "bg-[var(--color-action)]" : "bg-[var(--color-gray-200)]"}
        />
        <div className="p-6">
          <div className="flex flex-wrap items-center gap-2">
            {item.cities.map((city) => (
              <span
                key={city}
                className="rounded-full px-3 py-1 text-[14px] font-medium text-white"
                style={{
                  backgroundColor: getCityBySlug(city)?.color ?? "var(--color-primary)",
                }}
              >
                {getCityBySlug(city)?.name ?? city}
              </span>
            ))}
            {item.isBotGenerated ? (
              <span className="rounded-full bg-[var(--color-green-light)] px-3 py-1 text-[14px] font-medium text-[var(--color-success)]">
                AI 요약
              </span>
            ) : null}
          </div>

          <h3 className="mt-4 text-[20px] font-bold leading-8 text-[var(--color-ink)]">
            {item.titleKo}
          </h3>

          <p className="mt-3 text-[16px] leading-7 text-[var(--color-gray-600)]">
            {item.summaryKo}
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-[14px] text-[var(--color-gray-600)]">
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
        </div>
      </div>
    </article>
  );
}
