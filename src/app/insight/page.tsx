import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "베트남 뉴스·인사이트",
  description: "도시별 뉴스와 지표 화면을 준비 중입니다.",
};

export default function InsightPage() {
  return (
    <section className="section-shell section-gap">
      <h1>뉴스</h1>
      <p className="mt-4 max-w-[640px] text-[13px] leading-6 text-[var(--color-gray-600)]">
        정책, 부동산, 노동 이슈를 한국어 기준으로 정리하는 화면을 준비 중입니다.
      </p>
    </section>
  );
}

