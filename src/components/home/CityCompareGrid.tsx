const compareCards = [
  {
    name: "호치민",
    color: "#FF9800",
    stats: [
      { label: "한인 수", value: "~100K" },
      { label: "아파트/㎡", value: "$3,200" },
      { label: "월 생활비", value: "$1,370" },
      { label: "법인설립", value: "$3,500" },
    ],
  },
  {
    name: "하노이",
    color: "#4CAF50",
    stats: [
      { label: "한인 수", value: "~55K" },
      { label: "아파트/㎡", value: "$2,650" },
      { label: "월 생활비", value: "$1,180" },
      { label: "법인설립", value: "$3,100" },
    ],
  },
  {
    name: "다낭",
    color: "#2196F3",
    stats: [
      { label: "한인 수", value: "~18K" },
      { label: "아파트/㎡", value: "$2,200" },
      { label: "월 생활비", value: "$980" },
      { label: "법인설립", value: "$2,700" },
    ],
  },
  {
    name: "나트랑",
    color: "#E91E63",
    stats: [
      { label: "한인 수", value: "~9K" },
      { label: "아파트/㎡", value: "$1,950" },
      { label: "월 생활비", value: "$930" },
      { label: "법인설립", value: "$2,500" },
    ],
  },
  {
    name: "푸꾸옥",
    color: "#9C27B0",
    stats: [
      { label: "한인 수", value: "~6K" },
      { label: "아파트/㎡", value: "$2,850" },
      { label: "월 생활비", value: "$1,120" },
      { label: "법인설립", value: "$2,900" },
    ],
  },
];

export function CityCompareGrid() {
  return (
    <section className="section-shell section-gap">
      <div className="flex items-end justify-between gap-6">
        <h2>도시별 한눈에 비교</h2>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-5">
        {compareCards.map((city) => (
          <article key={city.name} className="card-default card-hover overflow-hidden">
            <div className="h-1" style={{ backgroundColor: city.color }} aria-hidden="true" />
            <div className="p-6">
              <h3 className="text-[18px] font-bold text-[var(--color-ink)]">{city.name}</h3>

              <div className="mt-6 grid gap-4">
                {city.stats.map((stat) => (
                  <div key={stat.label}>
                    <p className="text-[14px] text-[var(--color-gray-600)]">{stat.label}</p>
                    <p className="mt-1 font-data text-[24px] font-extrabold text-[var(--color-ink)]">
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
