import type { Metadata } from "next";

import { AskForm } from "@/components/qa/AskForm";
import { QuestionList } from "@/components/qa/QuestionList";
import { getQuestions } from "@/lib/db/queries/questions";

export const metadata: Metadata = {
  title: "베트남 비즈니스 Q&A - KBizLink",
  description: "법인설립, 부동산, 비자, 세무, 생활 질문을 모아 답변합니다.",
};

export default async function AskPage() {
  const questions = await getQuestions();

  return (
    <section className="section-shell section-gap">
      <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_380px]">
        <div>
          <div className="max-w-[760px] border-b border-[var(--color-gray-100)] pb-10">
            <p className="font-data text-[14px] font-bold text-[var(--color-primary)]">
              Q&amp;A
            </p>
            <h1 className="mt-4">질문과 답변</h1>
            <p className="mt-4 text-[20px] leading-8 text-[var(--color-gray-600)]">
              질문을 남기면 AI 초안과 검토 답변이 같은 흐름으로 쌓입니다.
            </p>
          </div>

          <div className="mt-10">
            <QuestionList items={questions} />
          </div>
        </div>

        <aside className="grid gap-5 self-start">
          <AskForm />

          <article className="card-default p-6">
            <h2 className="text-[20px] font-bold text-[var(--color-ink)]">질문 작성 기준</h2>
            <ul className="mt-4 grid gap-3 text-[16px] leading-7 text-[var(--color-gray-600)]">
              <li>도시와 예산을 함께 적으면 답변 속도가 빨라집니다.</li>
              <li>비용, 계약, 세무는 검토 답변으로 다시 확인합니다.</li>
              <li>업체 추천은 디렉토리 목록과 함께 이어집니다.</li>
            </ul>
          </article>
        </aside>
      </div>
    </section>
  );
}
