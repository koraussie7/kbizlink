import type { Metadata } from "next";

import { DirectoryExplorer } from "@/components/directory/DirectoryExplorer";
import { RegisterCTA } from "@/components/directory/RegisterCTA";
import { businessCategories } from "@/lib/constants/categories";
import { getBusinessListings } from "@/lib/db/queries/businesses";

export const metadata: Metadata = {
  title: "베트남 한국 업체 디렉토리 - KBizLink",
  description: "법무, 회계, 부동산, 물류 파트너를 도시별로 비교하는 디렉토리입니다.",
};

export default async function DirectoryPage() {
  const businesses = await getBusinessListings();

  return (
    <section className="section-shell section-gap">
      <div className="grid gap-8 border-b border-[var(--color-gray-100)] pb-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-end">
        <div className="max-w-[760px]">
          <p className="font-data text-[14px] font-bold text-[var(--color-primary)]">
            Directory
          </p>
          <h1 className="mt-4">검증된 업체를 도시별로 비교</h1>
          <p className="mt-4 text-[20px] leading-8 text-[var(--color-gray-600)]">
            법무, 회계, 부동산, 의료, 물류 파트너를 한 화면에서 확인합니다.
          </p>
        </div>

        <aside className="card-default p-6">
          <dl className="grid gap-4">
            <div className="flex items-end justify-between gap-4">
              <dt className="text-[14px] text-[var(--color-gray-600)]">현재 목록</dt>
              <dd className="stat-value">{businesses.length}</dd>
            </div>
            <div className="flex items-end justify-between gap-4">
              <dt className="text-[14px] text-[var(--color-gray-600)]">도시 범위</dt>
              <dd className="font-data text-[24px] font-extrabold text-[var(--color-ink)]">
                5 Cities
              </dd>
            </div>
            <div className="flex items-end justify-between gap-4">
              <dt className="text-[14px] text-[var(--color-gray-600)]">주요 업종</dt>
              <dd className="font-data text-[24px] font-extrabold text-[var(--color-ink)]">
                {businessCategories.length}
              </dd>
            </div>
          </dl>
        </aside>
      </div>

      <div className="mt-10">
        <DirectoryExplorer
          items={businesses}
          categories={businessCategories.map((item) => item.label)}
        />
      </div>

      <div className="mt-12">
        <RegisterCTA />
      </div>
    </section>
  );
}
