import type { Metadata } from "next";

import { VisaFinderSim } from "@/components/simulator/VisaFinderSim";

export const metadata: Metadata = {
  title: "베트남 비자 종류 비교",
  description: "체류 목적과 기간 기준으로 비자 경로를 비교하는 KBizLink 도구",
};

const compareRows = [
  ["시장 조사", "단기 방문", "미팅 · 답사 · 초기 탐색"],
  ["법인설립 준비", "투자 연계", "설립 일정 · 자본 구조"],
  ["현지 취업", "고용 연계", "고용 계약 · 체류 구조"],
  ["은퇴·장기체류", "체류 경로 비교", "가족 동반 · 유지 비용"],
];

export default function VisaPage() {
  return (
    <section className="section-shell section-gap">
      <div className="max-w-[760px]">
        <p className="font-data text-[14px] font-bold text-[var(--color-primary)]">
          Visa
        </p>
        <h1 className="mt-4">비자·체류 경로</h1>
        <p className="mt-4 text-[16px] text-[var(--color-gray-600)]">
          체류 목적과 기간 기준으로 먼저 볼 경로를 정리했습니다.
        </p>
      </div>

      <div className="mt-10 overflow-hidden rounded-[8px] border border-[var(--color-gray-100)] bg-white">
        <div className="grid grid-cols-[140px_180px_1fr] gap-6 border-b border-[var(--color-gray-100)] bg-[var(--color-gray-100)] px-6 py-4">
          <span className="text-[13px] font-semibold tracking-[0.4px] text-[var(--color-gray-600)]">
            목적
          </span>
          <span className="text-[13px] font-semibold tracking-[0.4px] text-[var(--color-gray-600)]">
            우선 경로
          </span>
          <span className="text-[13px] font-semibold tracking-[0.4px] text-[var(--color-gray-600)]">
            확인 항목
          </span>
        </div>

        {compareRows.map((row) => (
          <div
            key={row[0]}
            className="grid grid-cols-[140px_180px_1fr] gap-6 border-t border-[var(--color-gray-100)] px-6 py-5 first:border-t-0"
          >
            <span className="text-[15px] font-semibold text-[var(--color-ink)]">{row[0]}</span>
            <span className="text-[15px] text-[var(--color-primary)]">{row[1]}</span>
            <span className="text-[15px] text-[var(--color-gray-600)]">{row[2]}</span>
          </div>
        ))}
      </div>

      <div className="mt-10">
        <VisaFinderSim />
      </div>
    </section>
  );
}
