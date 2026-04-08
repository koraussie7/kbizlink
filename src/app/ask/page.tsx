import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "베트남 Q&A",
  description: "질문과 검토 답변 화면을 준비 중입니다.",
};

export default function AskPage() {
  return (
    <section className="section-shell section-gap">
      <h1>Q&A</h1>
      <p className="mt-4 max-w-[640px] text-[13px] leading-6 text-[var(--color-gray-600)]">
        질문과 검토 답변을 카테고리 기준으로 정리하는 화면을 준비 중입니다.
      </p>
    </section>
  );
}

