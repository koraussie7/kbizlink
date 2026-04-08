"use client";

import { useFormState, useFormStatus } from "react-dom";

import { submitBusinessRegistration } from "@/app/directory/actions";
import { Input } from "@/components/ui/input";
import { businessCategories } from "@/lib/constants/categories";
import { cities } from "@/lib/constants/cities";

const initialState = {
  success: false,
  message: "",
};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex min-h-11 items-center justify-center rounded-[4px] bg-[var(--color-action)] px-4 py-2 text-[12px] font-medium text-white transition-colors duration-150 hover:bg-[#cf3340] disabled:cursor-not-allowed disabled:opacity-60"
    >
      {pending ? "저장 중..." : "등록 요청 보내기"}
    </button>
  );
}

export function RegisterForm() {
  const [state, formAction] = useFormState(submitBusinessRegistration, initialState);

  return (
    <form action={formAction} className="grid gap-4">
      <div className="grid gap-4 md:grid-cols-2">
        <label className="grid gap-2">
          <span className="text-[11px] font-semibold text-[var(--color-gray-600)]">
            회사명
          </span>
          <Input name="companyName" placeholder="예: KB Advisory Vietnam" className="h-11" />
        </label>

        <label className="grid gap-2">
          <span className="text-[11px] font-semibold text-[var(--color-gray-600)]">
            카테고리
          </span>
          <select
            name="category"
            className="h-11 w-full rounded-[4px] border border-[var(--color-gray-200)] bg-[var(--color-gray-100)] px-3 text-[13px] text-[var(--color-ink)] outline-none transition-colors duration-150 focus:border-[var(--color-primary)]"
            defaultValue=""
          >
            <option value="" disabled>
              카테고리 선택
            </option>
            {businessCategories.map((category) => (
              <option key={category.slug} value={category.slug}>
                {category.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="grid gap-2">
        <span className="text-[11px] font-semibold text-[var(--color-gray-600)]">
          활동 도시
        </span>
        <div className="flex flex-wrap gap-2">
          {cities.map((city) => (
            <label
              key={city.slug}
              className="inline-flex items-center gap-2 rounded-[4px] border border-[var(--color-gray-200)] bg-white px-3 py-2 text-[12px] text-[var(--color-gray-600)]"
            >
              <input type="checkbox" name="cities" value={city.slug} />
              {city.name}
            </label>
          ))}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <label className="grid gap-2">
          <span className="text-[11px] font-semibold text-[var(--color-gray-600)]">
            담당자명
          </span>
          <Input name="contactName" placeholder="예: 홍길동" className="h-11" />
        </label>

        <label className="grid gap-2">
          <span className="text-[11px] font-semibold text-[var(--color-gray-600)]">
            이메일
          </span>
          <Input name="email" type="email" placeholder="contact@example.com" className="h-11" />
        </label>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <label className="grid gap-2">
          <span className="text-[11px] font-semibold text-[var(--color-gray-600)]">
            전화번호
          </span>
          <Input name="phone" placeholder="+84 28 5555 0000" className="h-11" />
        </label>

        <label className="grid gap-2">
          <span className="text-[11px] font-semibold text-[var(--color-gray-600)]">
            웹사이트
          </span>
          <Input name="website" placeholder="https://example.com" className="h-11" />
        </label>
      </div>

      <label className="grid gap-2">
        <span className="text-[11px] font-semibold text-[var(--color-gray-600)]">
          소개 메시지
        </span>
        <textarea
          name="message"
          rows={5}
          className="w-full rounded-[4px] border border-[var(--color-gray-200)] bg-[var(--color-gray-100)] px-3 py-3 text-[13px] text-[var(--color-ink)] outline-none transition-colors duration-150 placeholder:text-[var(--color-gray-400)] focus:border-[var(--color-primary)]"
          placeholder="서비스 소개, 주요 고객군, 상담 가능 언어 등을 적어 주세요."
        />
      </label>

      {state.message ? (
        <p
          className={`text-[12px] ${
            state.success ? "text-[var(--color-success)]" : "text-[var(--color-action)]"
          }`}
        >
          {state.message}
        </p>
      ) : null}

      <div>
        <SubmitButton />
      </div>
    </form>
  );
}
