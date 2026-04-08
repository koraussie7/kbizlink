"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/visa", label: "비자·체류" },
  { href: "/property", label: "부동산" },
  { href: "/business", label: "법인설립" },
  { href: "/retire", label: "은퇴·이주" },
  { href: "/directory", label: "디렉토리" },
  { href: "/insight", label: "뉴스·인사이트" },
  { href: "/ask", label: "Q&A" },
];

const tickerItems = [
  "호치민 설립비 $3.0k-$4.5k",
  "다낭 임대 수익률 4.2%",
  "푸꾸옥 개발 선호 높음",
];

function isActivePath(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function GlobalNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[rgba(26,26,46,0.96)] backdrop-blur">
      <div className="hidden border-b border-white/8 lg:block">
        <div className="section-shell flex min-h-[34px] items-center justify-between gap-6">
          <div className="flex items-center gap-3 text-[10px] text-white/54">
            <span className="font-data font-semibold tracking-[0.2px] text-white/66">
              2026.04.09 기준
            </span>
            <span className="h-1 w-1 rounded-full bg-white/28" />
            <span>시장 브리프</span>
          </div>

          <div className="flex items-center gap-5 overflow-hidden text-[10px] text-white/54">
            {tickerItems.map((item) => (
              <span key={item} className="whitespace-nowrap">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="section-shell flex min-h-[72px] items-center justify-between gap-6">
        <Link href="/" className="shrink-0">
          <span className="font-data text-[20px] font-extrabold tracking-[-0.4px] text-white">
            K<span className="text-[var(--color-primary)]">Biz</span>Link
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => {
            const active = isActivePath(pathname, item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "border-b border-transparent pb-[3px] text-[12px] font-medium leading-none text-white/70 transition-colors duration-150 hover:text-white",
                  active && "border-[var(--color-primary)] text-white",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <Link
            href="/ask"
            className="text-[12px] font-medium text-white/72 transition-colors duration-150 hover:text-white"
          >
            질문 보기
          </Link>
          <Button asChild variant="cta">
            <Link href="/directory">업체 등록</Link>
          </Button>
        </div>

        <div className="flex items-center lg:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="모바일 메뉴 열기">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle className="font-data text-[20px] font-extrabold tracking-[-0.4px] text-white">
                  K<span className="text-[var(--color-primary)]">Biz</span>Link
                </SheetTitle>
              </SheetHeader>

              <div className="mb-6 rounded-[8px] border border-white/10 bg-white/6 p-4">
                <p className="text-[10px] font-semibold text-white/56">시장 브리프</p>
                <div className="mt-3 space-y-2">
                  {tickerItems.map((item) => (
                    <p key={item} className="text-[11px] text-white/78">
                      {item}
                    </p>
                  ))}
                </div>
              </div>

              <div className="flex flex-1 flex-col gap-2">
                {navItems.map((item) => {
                  const active = isActivePath(pathname, item.href);

                  return (
                    <SheetClose asChild key={item.href}>
                      <Link
                        href={item.href}
                        className={cn(
                          "rounded-[4px] px-3 py-3 text-[13px] font-medium text-white/72 transition-colors duration-150 hover:bg-white/8 hover:text-white",
                          active && "bg-white/10 text-white",
                        )}
                        onClick={() => setOpen(false)}
                      >
                        {item.label}
                      </Link>
                    </SheetClose>
                  );
                })}
              </div>

              <div className="mt-6 flex flex-col gap-3 border-t border-white/10 pt-5">
                <SheetClose asChild>
                  <Link
                    href="/ask"
                    className="text-[12px] font-medium text-white/78 transition-colors duration-150 hover:text-white"
                    onClick={() => setOpen(false)}
                  >
                    질문 보기
                  </Link>
                </SheetClose>
                <Button asChild variant="cta">
                  <Link href="/directory" onClick={() => setOpen(false)}>
                    업체 등록
                  </Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
