"use client";

export default function BusinessError() {
  return (
    <div className="section-shell section-gap">
      <div className="rounded-[8px] border border-[var(--color-red-light)] bg-white p-6">
        <h2>법인설립 계산기를 불러오지 못했습니다.</h2>
        <p className="mt-3 text-[13px] leading-6 text-[var(--color-gray-600)]">
          입력 조건을 다시 확인하거나 페이지를 새로고침해 주세요.
        </p>
      </div>
    </div>
  );
}
