"use client";

import { useFormState, useFormStatus } from "react-dom";

import { submitAnswer, type AskFormState } from "@/app/ask/actions";

interface AnswerFormProps {
  questionId: string;
}

const initialState: AskFormState = {
  success: false,
  message: "",
};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex h-10 items-center justify-center rounded-[4px] bg-[var(--color-primary)] px-4 text-[12px] font-semibold text-white transition-opacity disabled:cursor-not-allowed disabled:opacity-60"
    >
      {pending ? "저장 중..." : "답변 등록"}
    </button>
  );
}

export function AnswerForm({ questionId }: AnswerFormProps) {
  const [state, formAction] = useFormState(submitAnswer, initialState);

  return (
    <form action={formAction} className="mt-4 rounded-[8px] border border-[var(--color-gray-100)] bg-[var(--color-paper)] p-4">
      <input type="hidden" name="questionId" value={questionId} />

      <div className="grid gap-3 md:grid-cols-[180px_minmax(0,1fr)] md:items-start">
        <label className="grid gap-1">
          <span className="text-[11px] font-semibold text-[var(--color-gray-600)]">
            답변 유형
          </span>
          <select
            name="authorType"
            defaultValue="expert"
            className="h-10 rounded-[4px] border border-[var(--color-gray-200)] bg-white px-3 text-[12px] text-[var(--color-ink)] outline-none transition-colors focus:border-[var(--color-primary)]"
          >
            <option value="expert">전문가 검토</option>
            <option value="ai">AI 초안</option>
          </select>
        </label>

        <label className="grid gap-1">
          <span className="text-[11px] font-semibold text-[var(--color-gray-600)]">
            답변 내용
          </span>
          <textarea
            name="content"
            rows={4}
            className="w-full rounded-[4px] border border-[var(--color-gray-200)] bg-white px-3 py-3 text-[12px] text-[var(--color-ink)] outline-none transition-colors focus:border-[var(--color-primary)]"
            placeholder="실행 비용, 허가 범위, 도시별 차이처럼 판단에 필요한 답변을 남겨 주세요."
          />
        </label>
      </div>

      {state.message ? (
        <p className="mt-3 text-[12px] text-[var(--color-action)]">{state.message}</p>
      ) : null}

      <div className="mt-4">
        <SubmitButton />
      </div>
    </form>
  );
}
