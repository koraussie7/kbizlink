import { QuestionItem } from "@/components/qa/QuestionItem";
import type { QuestionSummary } from "@/types/qa";

interface QuestionListProps {
  items: QuestionSummary[];
}

export function QuestionList({ items }: QuestionListProps) {
  if (items.length === 0) {
    return (
      <div className="card-default p-6">
        <h3 className="text-[18px] font-bold text-[var(--color-ink)]">
          아직 등록된 질문이 없습니다.
        </h3>
        <p className="mt-3 text-[16px] leading-7 text-[var(--color-gray-600)]">
          첫 질문을 남기면 답변 흐름을 바로 확인할 수 있습니다.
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
