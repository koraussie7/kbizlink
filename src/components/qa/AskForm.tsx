"use client";

import { useFormState, useFormStatus } from "react-dom";

import { submitQuestion, type AskFormState } from "@/app/ask/actions";
import { cities } from "@/lib/constants/cities";
import type { QuestionCategory } from "@/types/qa";

const initialState: AskFormState = {
  success: false,
  message: "",
};

const categories: QuestionCategory[] = [
  "법인설립",
  "부동산",
  "비자",
  "세무",
  "생활",
];

const fieldClassName =
  "h-12 w-full rounded-[4px] border border-[var(--color-gray-200)] bg-white px-4 text-[16px] text-[var(--color-ink)] outline-none transition-colors duration-150 focus:border-[var(--color-primary)]";

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex h-12 items-center justify-center rounded-[4px] bg-[var(--color-primary)] px-5 text-[15px] font-medium text-white transition-opacity disabled:cursor-not-allowed disabled:opacity-60"
    >
      {pending ? "등록 중..." : "질문 등록"}
    </button>
  );
}

export function AskForm() {
  const [state, formAction] = useFormState(submitQuestion, initialState);

  return (
    <form action={formAction} className="card-default p-6">
      <h2 className="text-[20px] font-bold text-[var(--color-ink)]">질문 남기기</h2>

      <div className="mt-6 grid gap-5">
        <div>
          <label
            htmlFor="title"
            className="mb-2 block text-[14px] font-medium text-[var(--color-gray-600)]"
          >
            질문 제목
          </label>
          <input
            id="title"
            name="title"
            className={fieldClassName}
            placeholder="예: 호치민 법인설립 초기 비용 범위가 궁금합니다."
          />
        </div>

        <div className="grid gap-5 md:grid-cols-[220px_minmax(0,1fr)]">
          <div>
            <label
              htmlFor="category"
              className="mb-2 block text-[14px] font-medium text-[var(--color-gray-600)]"
            >
              카테고리
            </label>
            <select id="category" name="category" className={fieldClassName} defaultValue="법인설립">
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <fieldset>
            <legend className="mb-2 block text-[14px] font-medium text-[var(--color-gray-600)]">
              관련 도시
            </legend>
            <div className="grid gap-2 rounded-[4px] border border-[var(--color-gray-200)] bg-white p-4 sm:grid-cols-2">
              {cities.map((city, index) => (
                <label
                  key={city.slug}
                  className="flex items-center gap-2 text-[15px] text-[var(--color-ink)]"
                >
                  <input
                    type="checkbox"
                    name="cities"
                    value={city.slug}
                    defaultChecked={index === 0}
                    className="h-4 w-4 rounded border-[var(--color-gray-200)]"
                  />
                  <span>{city.name}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        <div>
          <label
            htmlFor="content"
            className="mb-2 block text-[14px] font-medium text-[var(--color-gray-600)]"
          >
            질문 내용
          </label>
          <textarea
            id="content"
            name="content"
            rows={5}
            className="w-full rounded-[4px] border border-[var(--color-gray-200)] bg-white px-4 py-3 text-[16px] text-[var(--color-ink)] outline-none transition-colors duration-150 focus:border-[var(--color-primary)]"
            placeholder="업종, 예산, 체류 형태를 함께 적어 주세요."
          />
        </div>
      </div>

      {state.message ? (
        <p
          className={`mt-5 text-[15px] ${
            state.success ? "text-[var(--color-success)]" : "text-[var(--color-action)]"
          }`}
        >
          {state.message}
        </p>
      ) : null}

      <div className="mt-6">
        <SubmitButton />
      </div>
    </form>
  );
}
