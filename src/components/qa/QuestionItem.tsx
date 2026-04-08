import { getCityBySlug } from "@/lib/constants/cities";
import type { QuestionSummary } from "@/types/qa";

interface QuestionItemProps {
  item: QuestionSummary;
}

function getStatusLabel(status: QuestionSummary["status"]) {
  switch (status) {
    case "expert_verified":
      return "전문가 검토 완료";
    case "ai_answered":
      return "AI 초안 등록";
    default:
      return "답변 대기";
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

export function QuestionItem({ item }: QuestionItemProps) {
  return (
    <article className="card-default p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-[3px] bg-[var(--color-blue-light)] px-2 py-[2px] text-[10px] font-semibold text-[var(--color-primary)]">
              {item.category}
            </span>
            <span className="rounded-[3px] bg-[var(--color-gray-100)] px-2 py-[2px] text-[10px] font-semibold text-[var(--color-gray-600)]">
              {getStatusLabel(item.status)}
            </span>
          </div>

          <h3 className="mt-3 text-[16px] font-bold text-[var(--color-ink)]">
            {item.title}
          </h3>
          <p className="mt-3 text-[13px] leading-6 text-[var(--color-gray-600)]">
            {item.content}
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {item.cities.map((city) => (
              <span key={city} className="kbl-pill">
                {getCityBySlug(city)?.name ?? city}
              </span>
            ))}
          </div>

          {item.latestAnswer ? (
            <div className="mt-4 rounded-[8px] border border-[#B8D4FE] bg-[var(--color-blue-light)] p-4">
              <p className="text-[11px] font-semibold text-[var(--color-primary)]">
                최근 답변 요약
              </p>
              <p className="mt-2 text-[12px] leading-5 text-[var(--color-gray-600)]">
                {item.latestAnswer}
              </p>
            </div>
          ) : null}
        </div>

        <div className="w-full shrink-0 rounded-[8px] border border-[var(--color-gray-100)] bg-[var(--color-paper)] p-4 sm:w-[180px]">
          <p className="text-[11px] font-semibold text-[var(--color-gray-600)]">
            질문 현황
          </p>
          <dl className="mt-3 grid gap-3">
            <div>
              <dt className="text-[11px] text-[var(--color-gray-600)]">답변 수</dt>
              <dd className="mt-1 font-data text-[20px] font-extrabold text-[var(--color-ink)]">
                {item.answerCount}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] text-[var(--color-gray-600)]">조회 수</dt>
              <dd className="mt-1 font-data text-[20px] font-extrabold text-[var(--color-ink)]">
                {item.viewCount}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] text-[var(--color-gray-600)]">등록일</dt>
              <dd className="mt-1 text-[12px] text-[var(--color-gray-600)]">
                {formatDate(item.createdAt)}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </article>
  );
}
