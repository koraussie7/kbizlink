import Link from "next/link";

import { cities } from "@/lib/constants/cities";

const footerLinks = [
  { href: "/business", label: "법인설립" },
  { href: "/property", label: "부동산" },
  { href: "/visa", label: "비자·체류" },
  { href: "/insight", label: "뉴스·인사이트" },
  { href: "/directory", label: "디렉토리" },
];

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-gray-200)] bg-[var(--color-paper)]">
      <div className="section-shell py-10">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr_1fr]">
          <div className="max-w-[360px]">
            <div className="font-data text-[20px] font-extrabold tracking-[-0.4px] text-[var(--color-ink)]">
              K<span className="text-[var(--color-primary)]">Biz</span>Link
            </div>
            <p className="mt-3 text-[13px] leading-6 text-[var(--color-gray-600)]">
              베트남 사업, 투자, 체류 판단에 필요한 숫자와 기준만 구조화해서 제공합니다.
            </p>
          </div>

          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.5px] text-[var(--color-gray-600)]">
              주요 메뉴
            </h3>
            <div className="mt-4 flex flex-col gap-3">
              {footerLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-[13px] text-[var(--color-ink)] transition-colors duration-150 hover:text-[var(--color-primary)]"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.5px] text-[var(--color-gray-600)]">
              도시 허브
            </h3>
            <div className="mt-4 flex flex-col gap-3">
              {cities.map((city) => (
                <Link
                  key={city.slug}
                  href={`/city/${city.slug}`}
                  className="text-[13px] text-[var(--color-ink)] transition-colors duration-150 hover:text-[var(--color-primary)]"
                >
                  {city.name}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-[var(--color-gray-200)] pt-4 text-[11px] text-[var(--color-gray-600)]">
          © 2026 KBizLink. 데이터 기반 베트남 비즈니스 의사결정 플랫폼.
        </div>
      </div>
    </footer>
  );
}
