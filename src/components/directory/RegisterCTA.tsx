import Link from "next/link";

import { RegisterForm } from "@/components/directory/RegisterForm";

export function RegisterCTA() {
  return (
    <section className="rounded-[8px] border border-[var(--color-gray-200)] bg-[var(--color-paper)] p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold text-[var(--color-primary)]">파트너 등록</p>
          <h2 className="mt-2 text-[22px]">검증된 업체를 디렉토리에 올리세요</h2>
        </div>
        <Link
          href="/admin/submissions"
          className="text-[11px] font-medium text-[var(--color-gray-600)] transition-colors duration-150 hover:text-[var(--color-primary)]"
        >
          요청 목록 보기
        </Link>
      </div>

      <p className="mt-3 max-w-[640px] text-[13px] leading-6 text-[var(--color-gray-600)]">
        법무, 회계, 부동산, 의료 등 한국 사용자에게 필요한 서비스를 제공한다면 등록 요청을
        보내고 검토 절차를 시작할 수 있습니다.
      </p>

      <div className="mt-6">
        <RegisterForm />
      </div>
    </section>
  );
}
