import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "베트남 한국 업체 디렉토리",
  description: "검증된 파트너 디렉토리 화면을 준비 중입니다.",
};

export default function DirectoryPage() {
  return (
    <section className="section-shell section-gap">
      <h1>디렉토리</h1>
      <p className="mt-4 max-w-[640px] text-[13px] leading-6 text-[var(--color-gray-600)]">
        도시와 업종 기준으로 검증된 업체를 찾는 화면을 준비 중입니다.
      </p>
    </section>
  );
}

