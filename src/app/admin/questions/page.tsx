import type { Metadata } from "next";

import { changeQuestionStatus } from "@/app/admin/questions/actions";
import { getCityBySlug } from "@/lib/constants/cities";
import { getQuestions } from "@/lib/db/queries/questions";
import type { QuestionStatus } from "@/types/qa";

export const metadata: Metadata = {
  title: "Q&A 관리자",
  description: "질문 상태와 답변 현황을 확인하는 KBizLink Q&A 관리자 페이지",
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
        <p className="font-data text-[11px] font-bold tracking-[0.2px] text-[var(--color-primary)]">
          Admin
        </p>
        <h1 className="mt-3">Q&A 관리자</h1>
        <p className="mt-4 text-[13px] leading-6 text-[var(--color-gray-600)]">
          질문 상태, 답변 수, 최근 답변 내용을 한 화면에서 점검할 수 있게 정리했습니다.
          운영자가 질문 흐름을 수동으로 보정해야 할 때 이 페이지에서 바로 상태를 변경할
          수 있습니다.
        </p>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-4">
        <article className="card-default p-5">
          <p className="text-[11px] text-[var(--color-gray-600)]">총 질문 수</p>
          <p className="font-data mt-2 text-[24px] font-extrabold text-[var(--color-ink)]">
            {questions.length}
          </p>
        </article>
        <article className="card-default p-5">
          <p className="text-[11px] text-[var(--color-gray-600)]">답변 대기</p>
          <p className="font-data mt-2 text-[24px] font-extrabold text-[var(--color-ink)]">
            {questions.filter((item) => item.status === "open").length}
          </p>
        </article>
        <article className="card-default p-5">
          <p className="text-[11px] text-[var(--color-gray-600)]">AI 초안 등록</p>
          <p className="font-data mt-2 text-[24px] font-extrabold text-[var(--color-ink)]">
            {questions.filter((item) => item.status === "ai_answered").length}
          </p>
        </article>
        <article className="card-default p-5">
          <p className="text-[11px] text-[var(--color-gray-600)]">전문가 검토 완료</p>
          <p className="font-data mt-2 text-[24px] font-extrabold text-[var(--color-ink)]">
            {questions.filter((item) => item.status === "expert_verified").length}
          </p>
        </article>
      </div>

      {questions.length === 0 ? (
        <div className="card-default mt-8 p-6">
          <h2>아직 등록된 질문이 없습니다.</h2>
          <p className="mt-3 text-[13px] leading-6 text-[var(--color-gray-600)]">
            `/ask`에서 질문이 등록되면 이 페이지에서 상태와 답변 흐름을 확인할 수 있습니다.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid gap-4">
          {questions.map((item) => (
            <article key={item.id} className="card-default p-5">
              <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_240px]">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-[18px] text-[var(--color-ink)]">{item.title}</h2>
                    <span className="kbl-pill">{item.category}</span>
                    <span
                      className={`rounded-[3px] px-2 py-[2px] text-[10px] font-bold ${statusClasses[item.status]}`}
                    >
                      {statusLabels[item.status]}
                    </span>
                  </div>

                  <p className="mt-3 text-[13px] leading-6 text-[var(--color-gray-600)]">
                    {item.content}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {item.cities.map((city) => (
                      <span key={city} className="kbl-pill">
                        {getCityBySlug(city)?.name ?? city}
                      </span>
                    ))}
                  </div>

                  {item.answers.length > 0 ? (
                    <div className="mt-4 grid gap-3">
                      {item.answers.slice(0, 2).map((answer) => (
                        <div
                          key={answer.id}
                          className="rounded-[8px] border border-[var(--color-gray-100)] bg-[var(--color-paper)] p-4"
                        >
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={
                                answer.isExpert
                                  ? "rounded-[3px] bg-[var(--color-blue-light)] px-2 py-[2px] text-[10px] font-semibold text-[var(--color-primary)]"
                                  : "rounded-[3px] bg-[var(--color-green-light)] px-2 py-[2px] text-[10px] font-semibold text-[var(--color-success)]"
                              }
                            >
                              {answer.isExpert ? "전문가" : "AI 초안"}
                            </span>
                            <span className="text-[11px] text-[var(--color-gray-600)]">
                              {formatDate(answer.createdAt)}
                            </span>
                          </div>
                          <p className="mt-2 text-[12px] leading-5 text-[var(--color-gray-600)]">
                            {answer.content}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : null}
                </div>

                <div>
                  <div className="text-[12px] text-[var(--color-gray-600)] xl:text-right">
                    <p>등록일: {formatDate(item.createdAt)}</p>
                    <p className="mt-2">답변 수: {item.answerCount}</p>
                    <p className="mt-2">조회 수: {item.viewCount}</p>
                  </div>

                  <div className="mt-4 grid gap-2 xl:justify-items-end">
                    {nextStatusOptions.map((status) => (
                      <form key={status} action={changeQuestionStatus}>
                        <input type="hidden" name="id" value={item.id} />
                        <input type="hidden" name="status" value={status} />
                        <button
                          type="submit"
                          disabled={item.status === status}
                          className={`min-w-[144px] rounded-[4px] border px-3 py-2 text-[11px] font-semibold transition-colors duration-150 ${
                            item.status === status
                              ? "cursor-not-allowed border-[var(--color-gray-200)] bg-[var(--color-gray-100)] text-[var(--color-gray-400)]"
                              : "border-[var(--color-gray-200)] bg-white text-[var(--color-gray-600)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
                          }`}
                        >
                          {statusLabels[status]}로 변경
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
