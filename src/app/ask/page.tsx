import type { Metadata } from "next";

import { AskForm } from "@/components/qa/AskForm";
import { QuestionList } from "@/components/qa/QuestionList";
import { getQuestions } from "@/lib/db/queries/questions";

export const metadata: Metadata = {
  title: "베트남 비즈니스 Q&A",
  description:
    "법인설립, 부동산, 비자, 세무, 생활 질문을 카테고리별로 확인하고 답변까지 연결하는 KBizLink Q&A 페이지",
};

export default async function AskPage() {
  const questions = await getQuestions();

  return (
    <section className="section-shell section-gap">
      <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_360px]">
        <div>
          <div className="max-w-[760px]">
            <p className="font-data text-[11px] font-bold tracking-[0.2px] text-[var(--color-primary)]">
              Phase 5 Foundation
            </p>
            <h1 className="mt-3">Q&A</h1>
            <p className="mt-4 text-[13px] leading-6 text-[var(--color-gray-600)]">
              질문 등록만 가능한 상태에서 한 단계 더 나아가, 이제는 답변 작성과 질문 상태
              갱신까지 한 화면에서 처리할 수 있습니다. AI 초안과 전문가 검토 흐름을 모두
              테스트할 수 있게 구성했습니다.
            </p>
          </div>

          <div className="mt-8">
            <QuestionList items={questions} />
          </div>
        </div>

        <aside className="grid gap-5">
          <AskForm />

          <article className="card-default p-5">
            <p className="text-[11px] font-semibold text-[var(--color-primary)]">
              운영 원칙
            </p>
            <ul className="mt-3 grid gap-3 text-[13px] leading-6 text-[var(--color-gray-600)]">
              <li>질문은 카테고리와 도시 기준으로 분류해 관련 파트너 추천에 활용합니다.</li>
              <li>AI 초안이 등록되더라도 비용, 허가, 계약 이슈는 전문가 검토 단계를 유지합니다.</li>
              <li>향후에는 premium 파트너에게 관련 질문 알림을 발송할 수 있게 확장합니다.</li>
            </ul>
          </article>
        </aside>
      </div>
    </section>
  );
}
