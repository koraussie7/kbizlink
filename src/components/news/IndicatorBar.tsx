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
    <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {items.map((item) => {
        const isPositive = item.changePct >= 0;

        return (
          <article key={item.id} className="card-default p-6">
            <p className="text-[14px] font-medium text-[var(--color-gray-600)]">
              {getIndicatorLabel(item.name)}
            </p>
            <p className="font-data mt-3 text-[28px] font-extrabold leading-[1.1] text-[var(--color-ink)]">
              {item.value}
            </p>
            <p
              className={`mt-3 text-[14px] font-semibold ${
                isPositive ? "text-[var(--color-success)]" : "text-[var(--color-action)]"
              }`}
            >
              {isPositive ? "+" : ""}
              {item.changePct.toFixed(2)}%
            </p>
          </article>
        );
      })}
    </section>
  );
}
