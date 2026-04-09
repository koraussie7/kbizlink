import type { Metadata } from "next";

import { changeQuestionStatus } from "@/app/admin/questions/actions";
import { getCityBySlug } from "@/lib/constants/cities";
import { getQuestions } from "@/lib/db/queries/questions";
import type { QuestionStatus } from "@/types/qa";

export const metadata: Metadata = {
  title: "Q&A 관리자 - KBizLink",
  description: "질문 상태와 최근 답변 현황을 관리합니다.",
};

const dateFormatter = new Intl.DateTimeFormat("ko-KR", {
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

const statusLabels: Record<QuestionStatus, string> = {
  open: "답변 대기",
  ai_answered: "AI 초안 등록",
  expert_verified: "전문가 검토 완료",
};

const statusClasses: Record<QuestionStatus, string> = {
  open: "bg-[var(--color-gray-100)] text-[var(--color-gray-600)]",
  ai_answered: "bg-[var(--color-green-light)] text-[var(--color-success)]",
  expert_verified: "bg-[var(--color-blue-light)] text-[var(--color-primary)]",
};

const nextStatusOptions: QuestionStatus[] = [
  "open",
  "ai_answered",
  "expert_verified",
];

function formatDate(date: Date | null) {
  if (!date) {
    return "-";
  }

  return dateFormatter.format(date).replaceAll(" ", "");
}

export default async function AdminQuestionsPage() {
  const questions = await getQuestions();

  return (
    <section className="section-shell section-gap">
      <div className="max-w-[820px]">
        <p className="font-data text-[14px] font-bold text-[var(--color-primary)]">
          Admin
        </p>
        <h1 className="mt-4">Q&amp;A 관리자</h1>
        <p className="mt-4 text-[18px] leading-8 text-[var(--color-gray-600)]">
          질문 상태와 최근 답변을 한 화면에서 관리합니다.
        </p>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-4">
        <article className="card-default p-6">
          <p className="text-[14px] text-[var(--color-gray-600)]">총 질문</p>
          <p className="stat-value mt-3">{questions.length}</p>
        </article>
        <article className="card-default p-6">
          <p className="text-[14px] text-[var(--color-gray-600)]">답변 대기</p>
          <p className="stat-value mt-3">
            {questions.filter((item) => item.status === "open").length}
          </p>
        </article>
        <article className="card-default p-6">
          <p className="text-[14px] text-[var(--color-gray-600)]">AI 초안</p>
          <p className="stat-value mt-3">
            {questions.filter((item) => item.status === "ai_answered").length}
          </p>
        </article>
        <article className="card-default p-6">
          <p className="text-[14px] text-[var(--color-gray-600)]">검토 완료</p>
          <p className="stat-value mt-3">
            {questions.filter((item) => item.status === "expert_verified").length}
          </p>
        </article>
      </div>

      {questions.length === 0 ? (
        <div className="card-default mt-8 p-6">
          <h2 className="text-[20px] font-bold text-[var(--color-ink)]">
            아직 등록된 질문이 없습니다.
          </h2>
        </div>
      ) : (
        <div className="mt-8 grid gap-4">
          {questions.map((item) => (
            <article key={item.id} className="card-default p-6">
              <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_240px]">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-[20px] font-bold text-[var(--color-ink)]">
                      {item.title}
                    </h2>
                    <span className="kbl-pill">{item.category}</span>
                    <span
                      className={`rounded-[3px] px-2 py-[2px] text-[12px] font-bold ${statusClasses[item.status]}`}
                    >
                      {statusLabels[item.status]}
                    </span>
                  </div>

                  <p className="mt-4 text-[16px] leading-7 text-[var(--color-gray-600)]">
                    {item.content}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.cities.map((city) => (
                      <span key={city} className="kbl-pill">
                        {getCityBySlug(city)?.name ?? city}
                      </span>
                    ))}
                  </div>

                  {item.answers.length > 0 ? (
                    <div className="mt-5 grid gap-3">
                      {item.answers.slice(0, 2).map((answer) => (
                        <div key={answer.id} className="rounded-[8px] bg-[var(--color-paper)] p-5">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={
                                answer.isExpert
                                  ? "rounded-[3px] bg-[var(--color-blue-light)] px-2 py-[2px] text-[12px] font-semibold text-[var(--color-primary)]"
                                  : "rounded-[3px] bg-[var(--color-green-light)] px-2 py-[2px] text-[12px] font-semibold text-[var(--color-success)]"
                              }
                            >
                              {answer.isExpert ? "전문가" : "AI 초안"}
                            </span>
                            <span className="text-[14px] text-[var(--color-gray-600)]">
                              {formatDate(answer.createdAt)}
                            </span>
                          </div>
                          <p className="mt-3 text-[16px] leading-7 text-[var(--color-gray-600)]">
                            {answer.content}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : null}
                </div>

                <div>
                  <div className="text-[15px] text-[var(--color-gray-600)] xl:text-right">
                    <p>등록일 {formatDate(item.createdAt)}</p>
                    <p className="mt-2">답변 수 {item.answerCount}</p>
                    <p className="mt-2">조회 수 {item.viewCount}</p>
                  </div>

                  <div className="mt-4 grid gap-2 xl:justify-items-end">
                    {nextStatusOptions.map((status) => (
                      <form key={status} action={changeQuestionStatus}>
                        <input type="hidden" name="id" value={item.id} />
                        <input type="hidden" name="status" value={status} />
                        <button
                          type="submit"
                          disabled={item.status === status}
                          className={`min-w-[156px] rounded-[4px] border px-4 py-3 text-[14px] font-medium transition-colors duration-150 ${
                            item.status === status
                              ? "cursor-not-allowed border-[var(--color-gray-200)] bg-[var(--color-gray-100)] text-[var(--color-gray-400)]"
                              : "border-[var(--color-gray-200)] bg-white text-[var(--color-gray-600)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
                          }`}
                        >
                          {statusLabels[status]}
                        </button>
                      </form>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
