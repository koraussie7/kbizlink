import type { Metadata } from "next";

const listings = [
  ["법무", "호치민 로펌 파트너", "프리미엄", "호치민"],
  ["회계", "하노이 회계·세무팀", "검증", "하노이"],
  ["부동산", "다낭 투자 자문", "신규", "다낭"],
];

export const metadata: Metadata = {
  title: "베트남 한국 업체 디렉토리",
  description: "검증된 법무, 회계, 부동산 파트너를 찾는 KBizLink 디렉토리",
};

export default function DirectoryPage() {
  return (
    <section className="section-shell section-gap">
      <div className="max-w-[760px]">
        <p className="font-data text-[11px] font-bold tracking-[0.2px] text-[var(--color-primary)]">
          Phase 3 Preview
        </p>
        <h1 className="mt-3">디렉토리</h1>
        <p className="mt-4 text-[13px] leading-6 text-[var(--color-gray-600)]">
          도시와 업종 기준으로 검증된 파트너를 찾는 화면입니다. 현재는 리스트 구조와 카드
          밀도를 먼저 맞춰 두었습니다.
        </p>
      </div>

      <div className="mt-8 grid gap-4">
        {listings.map((item) => (
          <article key={item[1]} className="card-default card-hover p-5">
            <div className="grid gap-4 md:grid-cols-[110px_minmax(0,1fr)_120px] md:items-start">
              <div>
                <span className="kbl-pill">{item[0]}</span>
              </div>
              <div>
                <h2 className="text-[16px]">{item[1]}</h2>
                <p className="mt-2 text-[13px] leading-6 text-[var(--color-gray-600)]">
                  도시 허브와 연결될 업체 상세 정보, 검증 뱃지, 연락처가 이 영역에 들어갈 예정입니다.
                </p>
              </div>
              <div className="flex flex-col items-start gap-2 md:items-end">
                <span className="rounded-[3px] bg-[var(--color-blue-light)] px-2 py-[2px] text-[10px] font-bold text-[var(--color-primary)]">
                  {item[2]}
                </span>
                <span className="text-[12px] text-[var(--color-gray-600)]">{item[3]}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
