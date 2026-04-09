import Link from "next/link";

import { RegisterForm } from "@/components/directory/RegisterForm";

export function RegisterCTA() {
  return (
    <section className="rounded-[8px] border border-[var(--color-gray-200)] bg-[var(--color-paper)] p-6 lg:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="max-w-[640px]">
          <p className="font-data text-[14px] font-bold text-[var(--color-primary)]">
            Registration
          </p>
          <h2 className="mt-3">업체 등록 요청</h2>
          <p className="mt-4 text-[16px] leading-7 text-[var(--color-gray-600)]">
            필요한 정보만 받아 검토 목록으로 넘깁니다.
          </p>
        </div>
        <Link
          href="/admin/submissions"
          className="text-[15px] font-semibold text-[var(--color-primary)] transition-colors duration-150 hover:text-[#0048b3]"
        >
          요청 목록 보기
        </Link>
      </div>

      <div className="mt-8">
        <RegisterForm />
      </div>
    </section>
  );
}
