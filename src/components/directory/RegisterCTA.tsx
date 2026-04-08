import Link from "next/link";

import { Button } from "@/components/ui/button";

export function RegisterCTA() {
  return (
    <section className="rounded-[8px] border border-[var(--color-gray-200)] bg-[var(--color-paper)] p-6">
      <p className="text-[11px] font-semibold text-[var(--color-primary)]">파트너 등록</p>
      <h2 className="mt-2 text-[22px]">검증된 업체를 디렉토리에 올리세요</h2>
      <p className="mt-3 max-w-[640px] text-[13px] leading-6 text-[var(--color-gray-600)]">
        법무, 회계, 부동산, 의료 등 한국 사용자에게 필요한 서비스를 제공한다면 프리미엄 또는
        스폰서 플랜으로 노출 구조를 설계할 수 있습니다.
      </p>
      <div className="mt-5">
        <Button asChild variant="cta">
          <Link href="/ask">등록 상담 요청</Link>
        </Button>
      </div>
    </section>
  );
}
