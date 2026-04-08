import type { Metadata } from "next";

import { DirectoryExplorer } from "@/components/directory/DirectoryExplorer";
import { RegisterCTA } from "@/components/directory/RegisterCTA";
import { businessCategories } from "@/lib/constants/categories";
import { getBusinessListings } from "@/lib/db/queries/businesses";

export const metadata: Metadata = {
  title: "베트남 한국 업체 디렉토리",
  description: "검증된 법무, 회계, 부동산 파트너를 찾는 KBizLink 디렉토리",
};

export default async function DirectoryPage() {
  const businesses = await getBusinessListings();

  return (
    <section className="section-shell section-gap">
      <div className="max-w-[760px]">
        <p className="font-data text-[11px] font-bold tracking-[0.2px] text-[var(--color-primary)]">
          Phase 3
        </p>
        <h1 className="mt-3">디렉토리</h1>
        <p className="mt-4 text-[13px] leading-6 text-[var(--color-gray-600)]">
          도시와 업종 기준으로 검증된 파트너를 빠르게 좁힐 수 있도록 구성했습니다. DB 연결이
          설정되면 서버 조회를 우선 사용하고, 없으면 정적 데이터로 fallback 합니다.
        </p>
      </div>

      <div className="mt-8">
        <DirectoryExplorer
          items={businesses}
          categories={businessCategories.map((item) => item.label)}
        />
      </div>

      <div className="mt-8">
        <RegisterCTA />
      </div>
    </section>
  );
}
