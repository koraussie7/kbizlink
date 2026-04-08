import { QuestionItem } from "@/components/qa/QuestionItem";
import type { QuestionSummary } from "@/types/qa";

interface QuestionListProps {
  items: QuestionSummary[];
}

export function QuestionList({ items }: QuestionListProps) {
  if (items.length === 0) {
    return (
      <div className="card-default p-6">
        <h3 className="text-[16px] font-bold text-[var(--color-ink)]">
          아직 등록된 질문이 없습니다.
        </h3>
        <p className="mt-3 text-[13px] leading-6 text-[var(--color-gray-600)]">
          첫 질문을 남기면 Q&A 운영 흐름과 추천 파트너 연결을 바로 테스트할 수 있습니다.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-4">
      {items.map((item) => (
        <QuestionItem key={item.id} item={item} />
      ))}
    </div>
  );
}
