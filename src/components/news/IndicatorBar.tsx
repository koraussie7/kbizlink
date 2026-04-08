import type { IndicatorItem } from "@/types/news";

interface IndicatorBarProps {
  items: IndicatorItem[];
}

function getIndicatorLabel(name: string) {
  switch (name) {
    case "usd_vnd":
      return "USD / VND";
    case "krw_vnd":
      return "KRW / VND";
    case "vn_index":
      return "VN Index";
    case "gdp_growth":
      return "GDP Growth";
    default:
      return name;
  }
}

export function IndicatorBar({ items }: IndicatorBarProps) {
  return (
    <section className="card-default p-5">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {items.map((item) => {
          const isPositive = item.changePct >= 0;

          return (
            <article key={item.id} className="rounded-[8px] border border-[var(--color-gray-100)] bg-[var(--color-paper)] p-4">
              <p className="text-[11px] font-semibold text-[var(--color-gray-600)]">
                {getIndicatorLabel(item.name)}
              </p>
              <p className="mt-2 font-data text-[22px] font-extrabold text-[var(--color-ink)]">
                {item.value}
              </p>
              <p
                className={`mt-2 text-[11px] font-semibold ${
                  isPositive ? "text-[var(--color-success)]" : "text-[var(--color-action)]"
                }`}
              >
                {isPositive ? "+" : ""}
                {item.changePct.toFixed(2)}%
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
