import type { Metadata } from "next";

import { changeSubmissionStatus } from "@/app/admin/submissions/actions";
import { getCityBySlug } from "@/lib/constants/cities";
import {
  getBusinessSubmissions,
  type BusinessSubmissionStatus,
} from "@/lib/db/queries/business-submissions";

export const metadata: Metadata = {
  title: "등록 요청 관리자 - KBizLink",
  description: "디렉토리 등록 요청 목록과 상태를 관리합니다.",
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
        <p className="font-data text-[14px] font-bold text-[var(--color-primary)]">
          Admin
        </p>
        <h1 className="mt-4">등록 요청 관리자</h1>
        <p className="mt-4 text-[18px] leading-8 text-[var(--color-gray-600)]">
          접수된 업체 등록 요청과 상태를 관리합니다.
        </p>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-4">
        <article className="card-default p-6">
          <p className="text-[14px] text-[var(--color-gray-600)]">총 요청</p>
          <p className="stat-value mt-3">{submissions.length}</p>
        </article>
        <article className="card-default p-6">
          <p className="text-[14px] text-[var(--color-gray-600)]">신규</p>
          <p className="stat-value mt-3">
            {submissions.filter((item) => item.status === "new").length}
          </p>
        </article>
        <article className="card-default p-6">
          <p className="text-[14px] text-[var(--color-gray-600)]">검토 중</p>
          <p className="stat-value mt-3">
            {submissions.filter((item) => item.status === "reviewing").length}
          </p>
        </article>
        <article className="card-default p-6">
          <p className="text-[14px] text-[var(--color-gray-600)]">승인</p>
          <p className="stat-value mt-3">
            {submissions.filter((item) => item.status === "approved").length}
          </p>
        </article>
      </div>

      {submissions.length === 0 ? (
        <div className="card-default mt-8 p-6">
          <h2 className="text-[20px] font-bold text-[var(--color-ink)]">
            아직 등록 요청이 없습니다.
          </h2>
        </div>
      ) : (
        <div className="mt-8 grid gap-4">
          {submissions.map((item) => (
            <article key={item.id} className="card-default p-6">
              <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_240px]">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-[20px] font-bold text-[var(--color-ink)]">
                      {item.companyName}
                    </h2>
                    <span className="kbl-pill">{item.category}</span>
                    <span
                      className={`rounded-[3px] px-2 py-[2px] text-[12px] font-bold ${statusClasses[item.status]}`}
                    >
                      {statusLabels[item.status]}
                    </span>
                  </div>

                  <p className="mt-4 text-[16px] text-[var(--color-gray-600)]">
                    담당자 {item.contactName} / 이메일 {item.email}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.cities.map((city) => (
                      <span key={city} className="kbl-pill">
                        {getCityBySlug(city)?.name ?? city}
                      </span>
                    ))}
                  </div>

                  {item.message ? (
                    <p className="mt-4 text-[16px] leading-7 text-[var(--color-gray-600)]">
                      {item.message}
                    </p>
                  ) : null}
                </div>

                <div>
                  <div className="text-[15px] text-[var(--color-gray-600)] xl:text-right">
                    <p>접수일 {formatDate(item.createdAt)}</p>
                    <p className="mt-2">전화 {item.phone ?? "-"}</p>
                    <p className="mt-2 break-all">웹사이트 {item.website ?? "-"}</p>
                  </div>

                  <div className="mt-4 grid gap-2 xl:justify-items-end">
                    {nextStatusOptions.map((status) => (
                      <form key={status} action={changeSubmissionStatus}>
                        <input type="hidden" name="id" value={item.id} />
                        <input type="hidden" name="status" value={status} />
                        <button
                          type="submit"
                          disabled={item.status === status}
                          className={`min-w-[132px] rounded-[4px] border px-4 py-3 text-[14px] font-medium transition-colors duration-150 ${
                            item.status === status
                              ? "cursor-not-allowed border-[var(--color-gray-200)] bg-[var(--color-gray-100)] text-[var(--color-gray-400)]"
                              : "border-[var(--color-gray-200)] bg-white text-[var(--color-gray-600)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
                          }`}
                        >
                          {statusLabels[status]}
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
