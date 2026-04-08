import type { Metadata } from "next";

import { getBusinessSubmissions } from "@/lib/db/queries/business-submissions";
import { getCityBySlug } from "@/lib/constants/cities";

export const metadata: Metadata = {
  title: "등록 요청 관리자",
  description: "디렉토리 등록 요청 목록을 확인하는 관리자용 페이지",
};

const dateFormatter = new Intl.DateTimeFormat("ko-KR", {
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

function formatDate(date: Date | null) {
  if (!date) {
    return "-";
  }

  return dateFormatter.format(date).replaceAll(". ", ".").replace(".", ".");
}

export default async function AdminSubmissionsPage() {
  const submissions = await getBusinessSubmissions();

  return (
    <section className="section-shell section-gap">
      <div className="max-w-[820px]">
        <p className="font-data text-[11px] font-bold tracking-[0.2px] text-[var(--color-primary)]">
          Admin
        </p>
        <h1 className="mt-3">등록 요청 관리자</h1>
        <p className="mt-4 text-[13px] leading-6 text-[var(--color-gray-600)]">
          디렉토리 등록 요청을 접수 순서대로 확인하는 내부용 화면입니다. 현재는 검토 상태,
          연락처, 요청 메시지를 빠르게 훑을 수 있게 정리했습니다.
        </p>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <article className="card-default p-5">
          <p className="text-[11px] text-[var(--color-gray-600)]">총 요청 수</p>
          <p className="font-data mt-2 text-[24px] font-extrabold text-[var(--color-ink)]">
            {submissions.length}
          </p>
        </article>
        <article className="card-default p-5">
          <p className="text-[11px] text-[var(--color-gray-600)]">신규 상태</p>
          <p className="font-data mt-2 text-[24px] font-extrabold text-[var(--color-ink)]">
            {submissions.filter((item) => item.status === "new").length}
          </p>
        </article>
        <article className="card-default p-5">
          <p className="text-[11px] text-[var(--color-gray-600)]">연락처 포함</p>
          <p className="font-data mt-2 text-[24px] font-extrabold text-[var(--color-ink)]">
            {submissions.filter((item) => item.phone || item.website).length}
          </p>
        </article>
      </div>

      {submissions.length === 0 ? (
        <div className="card-default mt-8 p-6">
          <h2>아직 등록 요청이 없습니다.</h2>
          <p className="mt-3 text-[13px] leading-6 text-[var(--color-gray-600)]">
            `/directory`의 등록 폼이 제출되면 이 화면에 바로 쌓입니다.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid gap-4">
          {submissions.map((item) => (
            <article key={item.id} className="card-default p-5">
              <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_180px]">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-[18px]">{item.companyName}</h2>
                    <span className="kbl-pill">{item.category}</span>
                    <span className="rounded-[3px] bg-[var(--color-blue-light)] px-2 py-[2px] text-[10px] font-bold text-[var(--color-primary)]">
                      {item.status}
                    </span>
                  </div>

                  <p className="mt-3 text-[13px] text-[var(--color-gray-600)]">
                    담당자: {item.contactName} / 이메일: {item.email}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {item.cities.map((city) => (
                      <span key={city} className="kbl-pill">
                        {getCityBySlug(city)?.name ?? city}
                      </span>
                    ))}
                  </div>

                  {item.message ? (
                    <p className="mt-4 text-[13px] leading-6 text-[var(--color-gray-600)]">
                      {item.message}
                    </p>
                  ) : null}
                </div>

                <div className="text-[12px] text-[var(--color-gray-600)] xl:text-right">
                  <p>접수일: {formatDate(item.createdAt)}</p>
                  <p className="mt-2">전화: {item.phone ?? "-"}</p>
                  <p className="mt-2 break-all">웹사이트: {item.website ?? "-"}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
