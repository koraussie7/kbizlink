import type { Metadata } from "next";

import { VisaFinderSim } from "@/components/simulator/VisaFinderSim";

export const metadata: Metadata = {
  title: "베트남 비자 종류 비교",
  description: "체류 목적과 기간, 투자 조건을 기준으로 비자 경로를 정리하는 도구",
};

const compareRows = [
  ["시장 조사", "단기 방문 중심", "답사, 미팅, 초기 탐색"],
  ["법인 설립 준비", "투자 연계 검토", "설립 일정, 대표자 구조"],
  ["현지 취업", "고용 연계 검토", "노동허가와 체류 구조"],
  ["은퇴·장기체류", "대체 경로 검토", "투자·가족·법인 연계"],
];

export default function VisaPage() {
  return (
    <section className="section-shell section-gap">
      <div className="max-w-[760px]">
        <p className="font-data text-[11px] font-bold tracking-[0.2px] text-[var(--color-primary)]">
          Phase 2
        </p>
        <h1 className="mt-3">비자·체류 경로</h1>
        <p className="mt-4 text-[13px] leading-6 text-[var(--color-gray-600)]">
          공식 제도 설명을 길게 나열하지 않고, 체류 목적과 기간에 따라 먼저 검토할 경로를
          정리했습니다.
        </p>
      </div>

      <div className="mt-8 overflow-hidden rounded-[8px] border border-[var(--color-gray-100)] bg-white">
        <div className="grid grid-cols-[120px_180px_1fr] gap-4 border-b border-[var(--color-gray-100)] bg-[var(--color-gray-100)] px-5 py-3">
          <span className="text-[11px] font-semibold uppercase tracking-[0.5px] text-[var(--color-gray-600)]">
            목적
          </span>
          <span className="text-[11px] font-semibold uppercase tracking-[0.5px] text-[var(--color-gray-600)]">
            우선 경로
          </span>
          <span className="text-[11px] font-semibold uppercase tracking-[0.5px] text-[var(--color-gray-600)]">
            체크 포인트
          </span>
        </div>

        {compareRows.map((row) => (
          <div
            key={row[0]}
            className="grid grid-cols-[120px_180px_1fr] gap-4 border-t border-[var(--color-gray-100)] px-5 py-4 first:border-t-0"
          >
            <span className="text-[13px] font-semibold text-[var(--color-ink)]">{row[0]}</span>
            <span className="text-[13px] text-[var(--color-primary)]">{row[1]}</span>
            <span className="text-[13px] text-[var(--color-gray-600)]">{row[2]}</span>
          </div>
        ))}
      </div>

      <div className="mt-8">
        <VisaFinderSim />
      </div>
    </section>
  );
}
