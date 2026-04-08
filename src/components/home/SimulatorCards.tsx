import Link from "next/link";

const simulators = [
  {
    href: "/business",
    icon: "🏢",
    title: "법인설립 비용",
    description: "도시와 업종 기준으로 초기 비용을 계산합니다.",
  },
  {
    href: "/property",
    icon: "🏠",
    title: "부동산 수익률",
    description: "매입가와 임대료 기준으로 수익률을 계산합니다.",
  },
  {
    href: "/visa",
    icon: "📄",
    title: "비자 비교",
    description: "체류 목적 기준으로 가능한 비자를 정리합니다.",
  },
];

export function SimulatorCards() {
  return (
    <section className="section-shell section-gap">
      <div className="flex items-end justify-between gap-6">
        <h2>시뮬레이터</h2>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {simulators.map((item) => (
          <article key={item.title} className="card-default card-hover p-6">
            <div className="text-[40px] leading-none" aria-hidden="true">
              {item.icon}
            </div>
            <h3 className="mt-6 text-[20px] font-bold text-[var(--color-ink)]">
              {item.title}
            </h3>
            <p className="mt-3 text-[16px] text-[var(--color-gray-600)]">
              {item.description}
            </p>
            <div className="mt-8">
              <Link
                href={item.href}
                className="text-[16px] font-semibold text-[var(--color-primary)]"
              >
                계산하기 →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
