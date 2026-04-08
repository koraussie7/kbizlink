import Link from "next/link";

import { Button } from "@/components/ui/button";

const primarySimulator = {
  href: "/business",
  title: "법인설립 비용",
  figure: "$3.0k-$4.5k",
  description:
    "도시, 업종, 인원 기준으로 등록비와 초기 운영비를 분리해서 계산합니다.",
  rows: [
    { label: "등록 대행", value: "$2.0k-$4.5k" },
    { label: "사무실 임대", value: "$0.5k-$2.0k" },
    { label: "인건비", value: "업종별 차등" },
  ],
};

const secondarySimulators = [
  {
    href: "/property",
    title: "부동산 수익률",
    figure: "3.8%-7.1%",
    description:
      "매입가와 월세를 입력하면 5년 누적 ROI와 성장률 가정을 같이 보여줍니다.",
    action: "수익률 계산",
  },
  {
    href: "/visa",
    title: "비자 적합도",
    figure: "4개 조건",
    description:
      "체류 목적, 투자 규모, 체류 기간 기준으로 가능한 비자 유형을 압축해 보여줍니다.",
    action: "비자 찾기",
  },
];

export function SimulatorCards() {
  return (
    <section className="border-y border-[var(--color-gray-200)] bg-[var(--color-paper)]">
      <div className="section-shell section-gap grid gap-8 lg:grid-cols-[220px_1fr] lg:gap-12">
        <div>
          <p className="font-data text-[11px] font-bold tracking-[0.2px] text-[var(--color-primary)]">
            판단 도구
          </p>
          <h2 className="mt-3">시뮬레이터</h2>
          <p className="mt-3 max-w-[210px] text-[13px] leading-6 text-[var(--color-gray-600)]">
            비용, 수익률, 비자 조건을 같은 구조로 배치해 실제 검토 순서에 맞게 접근할 수
            있도록 구성했습니다.
          </p>
        </div>

        <div className="grid gap-4 xl:grid-cols-[minmax(0,1.08fr)_minmax(320px,0.92fr)]">
          <article className="rounded-[8px] border border-[#b8d4fe] bg-[linear-gradient(180deg,#E8F0FE_0%,#EDF3FE_100%)] p-6">
            <div className="flex items-start justify-between gap-4 border-b border-[#cddfff] pb-5">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.2px] text-[var(--color-primary)]">
                  우선 검토
                </p>
                <h3 className="mt-2 text-[16px] font-bold text-[var(--color-ink)]">
                  {primarySimulator.title}
                </h3>
              </div>
              <span className="rounded-[3px] bg-white px-2 py-[2px] text-[10px] font-semibold text-[var(--color-primary)]">
                기본 모델
              </span>
            </div>

            <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_220px] lg:items-end">
              <div>
                <div className="font-data text-[28px] font-extrabold leading-none text-[var(--color-ink)]">
                  {primarySimulator.figure}
                </div>
                <p className="mt-4 max-w-[420px] text-[13px] leading-6 text-[var(--color-gray-600)]">
                  {primarySimulator.description}
                </p>
              </div>

              <div className="rounded-[8px] border border-white/80 bg-white/75">
                {primarySimulator.rows.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between gap-4 border-t border-[#d9e7ff] px-4 py-3 first:border-t-0"
                  >
                    <span className="text-[11px] text-[var(--color-gray-600)]">
                      {row.label}
                    </span>
                    <span className="stat-value text-[16px] text-[var(--color-ink)]">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <Button asChild variant="cta">
                <Link href={primarySimulator.href}>비용 계산</Link>
              </Button>
            </div>
          </article>

          <div className="grid gap-4">
            {secondarySimulators.map((card, index) => (
              <article
                key={card.title}
                className="card-default card-hover flex h-full flex-col p-5"
              >
                <div className="flex items-start justify-between gap-3 border-b border-[var(--color-gray-100)] pb-4">
                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.2px] text-[var(--color-gray-400)]">
                      보조 검토 {index + 2}
                    </p>
                    <h3 className="mt-2 text-[16px] font-bold text-[var(--color-ink)]">
                      {card.title}
                    </h3>
                  </div>
                  <span className="font-data text-[18px] font-extrabold text-[var(--color-ink)]">
                    {card.figure}
                  </span>
                </div>

                <p className="mt-4 flex-1 text-[13px] leading-6 text-[var(--color-gray-600)]">
                  {card.description}
                </p>

                <div className="mt-6">
                  <Button asChild variant="primary">
                    <Link href={card.href}>{card.action}</Link>
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
