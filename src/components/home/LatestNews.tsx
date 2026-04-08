const cityTagStyles: Record<string, string> = {
  호치민: "bg-[#FFF3E0] text-[#FF9800]",
  하노이: "bg-[#E8F5E9] text-[#2D936C]",
  다낭: "bg-[#E3F2FD] text-[#2196F3]",
};

const newsItems = [
  {
    category: "정책",
    title: "호치민 제조업 투자 인허가 기준이 2분기부터 조정됩니다.",
    summary: "토지 사용 계획과 환경 심사 일정 확인이 더 중요해졌습니다.",
    date: "2026.04.09",
    city: "호치민",
    urgent: true,
    ai: true,
  },
  {
    category: "부동산",
    title: "다낭 해안권 콘도 임대 수익률이 전년 대비 개선 흐름을 보였습니다.",
    summary: "관리비와 운영 수수료를 제외한 순수익률 기준으로 비교해야 합니다.",
    date: "2026.04.08",
    city: "다낭",
    urgent: false,
    ai: true,
  },
  {
    category: "노동",
    title: "하노이 북부 산업단지 채용비가 오르며 외주 수요가 늘고 있습니다.",
    summary: "직접 채용보다 노무·회계가 묶인 외주 비용 비교가 중요합니다.",
    date: "2026.04.08",
    city: "하노이",
    urgent: false,
    ai: true,
  },
];

export function LatestNews() {
  return (
    <section className="section-shell section-gap">
      <div className="flex items-end justify-between gap-6">
        <h2>최신 뉴스</h2>
      </div>

      <div className="mt-8 grid gap-6">
        {newsItems.map((item) => (
          <article key={item.title} className="card-default overflow-hidden">
            <div className="grid md:grid-cols-[3px_minmax(0,1fr)]">
              <div className={item.urgent ? "bg-[var(--color-action)]" : "bg-[var(--color-gray-200)]"} />
              <div className="p-6">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="kbl-pill">{item.category}</span>
                  <span
                    className={`rounded-[4px] px-3 py-1 text-[14px] font-medium ${cityTagStyles[item.city]}`}
                  >
                    {item.city}
                  </span>
                  {item.ai ? (
                    <span className="rounded-[4px] bg-[var(--color-green-light)] px-3 py-1 text-[14px] font-medium text-[var(--color-success)]">
                      AI 요약
                    </span>
                  ) : null}
                </div>

                <h3 className="mt-5 text-[20px] font-bold leading-[1.4] text-[var(--color-ink)]">
                  {item.title}
                </h3>
                <p className="mt-3 text-[16px] text-[var(--color-gray-600)]">
                  {item.summary}
                </p>
                <p className="mt-5 text-[14px] text-[var(--color-gray-600)]">{item.date}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
