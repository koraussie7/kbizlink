import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cities } from "@/lib/constants/cities";

const marketBoard = [
  { label: "법인 설립 비용 범위", value: "$2.0k-$4.5k", note: "5개 도시 기준" },
  { label: "도시별 임대 수익률", value: "2.5%-7.1%", note: "최근 비교 지표" },
  { label: "검토 대상 도시", value: "호치민 포함 5곳", note: "행정·투자·체류 포인트" },
  { label: "핵심 판단 축", value: "비용·수익·체류", note: "3개 레이어" },
];

const reviewFlow = [
  { step: "01", label: "도시 선택" },
  { step: "02", label: "비용 비교" },
  { step: "03", label: "수익률 검토" },
  { step: "04", label: "체류 조건 확인" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(135deg,#1A1A2E_0%,#0F3460_100%)]">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:48px_48px] opacity-20" />

      <div className="section-shell relative py-14 sm:py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_400px] lg:gap-14">
          <div className="text-white">
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-white/32" aria-hidden="true" />
              <p className="font-data text-[11px] font-bold tracking-[0.22px] text-white/70">
                베트남 비즈니스 인텔리전스
              </p>
            </div>

            <h1 className="mt-6 max-w-[660px] text-white">
              도시별 숫자를 같은 화면에 놓고, 진출 판단 순서대로 비교합니다.
            </h1>

            <div className="mt-6 max-w-[640px] border-l border-white/16 pl-5">
              <p className="text-[13px] leading-6 text-white/78">
                법인설립, 부동산, 비자 조건을 따로 설명하지 않습니다. 실제 의사결정에 필요한
                항목만 추려서 비교 순서에 맞게 정리합니다.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {cities.map((city) => (
                <span
                  key={city.slug}
                  className="inline-flex min-h-11 items-center rounded-[4px] border border-white/14 bg-white/[0.05] px-3 text-[11px] font-medium text-white/88"
                  style={{ boxShadow: `inset 0 -2px 0 ${city.color}` }}
                >
                  {city.name}
                </span>
              ))}
            </div>

            <div className="mt-8 max-w-[760px] border-t border-white/12 pt-5">
              <p className="text-[10px] font-semibold tracking-[0.18px] text-white/54">
                도시명, 업종, 비자 키워드
              </p>
              <form className="mt-3 grid gap-3 sm:grid-cols-[1fr_auto]">
                <Input
                  aria-label="도시 검색"
                  placeholder="도시명, 업종, 비자 키워드로 검색"
                  className="h-11 border-white/10 bg-white text-[13px] text-[var(--color-ink)] placeholder:text-[var(--color-gray-400)]"
                />
                <Button type="submit" className="h-11 px-5">
                  도시 검색
                </Button>
              </form>
            </div>

            <div className="mt-8 grid gap-4 border-t border-white/12 pt-6 sm:grid-cols-3">
              <div>
                <p className="text-[11px] text-white/56">도시 커버리지</p>
                <p className="font-data mt-1 text-[20px] font-extrabold text-white">
                  5개 도시
                </p>
              </div>
              <div>
                <p className="text-[11px] text-white/56">핵심 시뮬레이터</p>
                <p className="font-data mt-1 text-[20px] font-extrabold text-white">
                  3종
                </p>
              </div>
              <div>
                <p className="text-[11px] text-white/56">검토 카테고리</p>
                <p className="font-data mt-1 text-[20px] font-extrabold text-white">
                  8개
                </p>
              </div>
            </div>
          </div>

          <aside className="border-t border-white/12 pt-6 text-white lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <div className="rounded-[8px] border border-white/10 bg-white/[0.04] p-5">
              <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.2px] text-white/58">
                    시장 브리프
                  </p>
                  <p className="mt-1 text-[13px] font-semibold text-white">2026.04.09 기준</p>
                </div>
                <span className="rounded-[3px] bg-white/10 px-2 py-[2px] text-[10px] font-semibold text-white/72">
                  요약
                </span>
              </div>

              <div className="divide-y divide-white/10">
                {marketBoard.map((item) => (
                  <div key={item.label} className="grid grid-cols-[1fr_auto] gap-4 py-4">
                    <div>
                      <p className="text-[11px] text-white/58">{item.label}</p>
                      <p className="mt-1 text-[11px] text-white/48">{item.note}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-data text-[18px] font-extrabold text-white">
                        {item.value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 rounded-[8px] border border-white/10 bg-[rgba(11,24,50,0.24)] p-5">
              <p className="text-[11px] font-semibold text-white/58">검토 순서</p>
              <div className="mt-4 grid gap-3">
                {reviewFlow.map((item) => (
                  <div
                    key={item.step}
                    className="grid grid-cols-[40px_1fr] items-center gap-3 border-t border-white/10 pt-3 first:border-t-0 first:pt-0"
                  >
                    <span className="font-data text-[12px] font-bold text-white/46">
                      {item.step}
                    </span>
                    <span className="text-[12px] font-medium text-white/82">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
