import { Search } from "lucide-react";

const cityChips = [
  { slug: "hochiminh", name: "호치민" },
  { slug: "hanoi", name: "하노이" },
  { slug: "danang", name: "다낭" },
  { slug: "nhatrang", name: "나트랑" },
  { slug: "phuquoc", name: "푸꾸옥" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(135deg,#1A1A2E_0%,#0F3460_100%)]">
      <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.12)_1px,transparent_1px)] bg-[size:18px_18px] opacity-[0.14]" />

      <div className="section-shell relative flex min-h-[500px] items-center py-16 lg:min-h-[72vh]">
        <div className="max-w-[760px] text-white">
          <h1 className="text-white">
            <span className="block">베트남에서 사업하거나 살고 싶다면,</span>
            <span className="mt-2 block text-[56px] font-black leading-[1.1] tracking-[-1.2px] text-white lg:text-[64px]">
              여기서 시작하세요
            </span>
          </h1>

          <p className="mt-6 max-w-[620px] text-[20px] text-white/70">
            법인설립 · 부동산 · 비자 · 은퇴 — 5개 도시 데이터 비교
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {cityChips.map((city) => (
              <span
                key={city.slug}
                className="inline-flex min-h-[42px] items-center rounded-[999px] bg-white/10 px-4 text-[15px] font-medium text-white transition-colors duration-150 hover:bg-white/18"
              >
                {city.name}
              </span>
            ))}
          </div>

          <form className="mt-8 max-w-[600px]">
            <label className="relative block">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[var(--color-gray-400)]" />
              <input
                aria-label="검색"
                placeholder="도시, 업종, 비자 키워드 검색"
                className="h-[52px] w-full rounded-[8px] border border-white/10 bg-white px-12 text-[16px] text-[var(--color-ink)] outline-none transition-colors duration-150 placeholder:text-[var(--color-gray-400)] focus:border-[var(--color-primary)]"
              />
            </label>
          </form>

          <p className="mt-8 text-[16px] text-white/50">
            2,400+ 등록 업체 · 5개 도시 · 주간 브리핑 3,000+ 구독
          </p>
        </div>
      </div>
    </section>
  );
}
