import Link from "next/link";

const menuLinks = [
  { href: "/business", label: "법인설립" },
  { href: "/property", label: "부동산" },
  { href: "/visa", label: "비자·체류" },
  { href: "/directory", label: "디렉토리" },
  { href: "/insight", label: "인사이트" },
];

const cityLinks = [
  { href: "/city/hochiminh", label: "호치민" },
  { href: "/city/hanoi", label: "하노이" },
  { href: "/city/danang", label: "다낭" },
  { href: "/city/nhatrang", label: "나트랑" },
  { href: "/city/phuquoc", label: "푸꾸옥" },
];

const companyLinks = [
  { href: "/ask", label: "Q&A" },
  { href: "/admin/questions", label: "관리자" },
  { href: "/directory", label: "업체등록" },
];

export function Footer() {
  return (
    <footer className="bg-[var(--color-ink)] text-white/70">
      <div className="section-shell py-16">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr_1fr_1fr]">
          <div className="max-w-[320px]">
            <div className="font-data text-[24px] font-extrabold tracking-[-0.5px] text-white">
              <span className="text-[var(--color-primary)]">KBiz</span>Link
            </div>
            <p className="mt-4 text-[14px] leading-6 text-white/70">
              베트남 법인설립, 부동산, 비자, 은퇴 이주 데이터를 한 곳에서 비교합니다.
            </p>
          </div>

          <div>
            <h3 className="text-[14px] font-semibold text-white">주요 메뉴</h3>
            <div className="mt-4 flex flex-col gap-3">
              {menuLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-[14px] text-white/70 transition-colors duration-150 hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-[14px] font-semibold text-white">도시 허브</h3>
            <div className="mt-4 flex flex-col gap-3">
              {cityLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-[14px] text-white/70 transition-colors duration-150 hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-[14px] font-semibold text-white">회사 정보</h3>
            <div className="mt-4 flex flex-col gap-3">
              {companyLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-[14px] text-white/70 transition-colors duration-150 hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-5 text-[14px] text-white/60">
          © 2026 KBizLink
        </div>
      </div>
    </footer>
  );
}
