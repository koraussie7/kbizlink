import type { Metadata } from "next";

import { changeSubmissionStatus } from "@/app/admin/submissions/actions";
import {
  getBusinessSubmissions,
  type BusinessSubmissionStatus,
} from "@/lib/db/queries/business-submissions";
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

const statusLabels: Record<BusinessSubmissionStatus, string> = {
  new: "신규",
  reviewing: "검토 중",
  approved: "승인",
  rejected: "반려",
};

const statusClasses: Record<BusinessSubmissionStatus, string> = {
  new: "bg-[var(--color-blue-light)] text-[var(--color-primary)]",
  reviewing: "bg-[#FFF3CD] text-[#856404]",
  approved: "bg-[var(--color-green-light)] text-[var(--color-success)]",
  rejected: "bg-[var(--color-red-light)] text-[var(--color-action)]",
};

function formatDate(date: Date | null) {
  if (!date) {
    return "-";
  }

  return dateFormatter.format(date).replaceAll(" ", "");
}

const nextStatusOptions: BusinessSubmissionStatus[] = [
  "new",
  "reviewing",
  "approved",
  "rejected",
];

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
          연락처, 요청 메시지를 빠르게 훑고 바로 상태를 바꿀 수 있게 정리했습니다.
        </p>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-4">
        <article className="card-default p-5">
          <p className="text-[11px] text-[var(--color-gray-600)]">총 요청 수</p>
          <p className="font-data mt-2 text-[24px] font-extrabold text-[var(--color-ink)]">
            {submissions.length}
          </p>
        </article>
        <article className="card-default p-5">
          <p className="text-[11px] text-[var(--color-gray-600)]">신규</p>
          <p className="font-data mt-2 text-[24px] font-extrabold text-[var(--color-ink)]">
            {submissions.filter((item) => item.status === "new").length}
          </p>
        </article>
        <article className="card-default p-5">
          <p className="text-[11px] text-[var(--color-gray-600)]">검토 중</p>
          <p className="font-data mt-2 text-[24px] font-extrabold text-[var(--color-ink)]">
            {submissions.filter((item) => item.status === "reviewing").length}
          </p>
        </article>
        <article className="card-default p-5">
          <p className="text-[11px] text-[var(--color-gray-600)]">승인 완료</p>
          <p className="font-data mt-2 text-[24px] font-extrabold text-[var(--color-ink)]">
            {submissions.filter((item) => item.status === "approved").length}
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
              <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_240px]">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-[18px]">{item.companyName}</h2>
                    <span className="kbl-pill">{item.category}</span>
                    <span
                      className={`rounded-[3px] px-2 py-[2px] text-[10px] font-bold ${statusClasses[item.status]}`}
                    >
                      {statusLabels[item.status]}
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

                <div>
                  <div className="text-[12px] text-[var(--color-gray-600)] xl:text-right">
                    <p>접수일: {formatDate(item.createdAt)}</p>
                    <p className="mt-2">전화: {item.phone ?? "-"}</p>
                    <p className="mt-2 break-all">웹사이트: {item.website ?? "-"}</p>
                  </div>

                  <div className="mt-4 grid gap-2 xl:justify-items-end">
                    {nextStatusOptions.map((status) => (
                      <form key={status} action={changeSubmissionStatus}>
                        <input type="hidden" name="id" value={item.id} />
                        <input type="hidden" name="status" value={status} />
                        <button
                          type="submit"
                          disabled={item.status === status}
                          className={`min-w-[116px] rounded-[4px] border px-3 py-2 text-[11px] font-semibold transition-colors duration-150 ${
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
