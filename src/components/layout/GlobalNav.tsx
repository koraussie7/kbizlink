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
  { href: "/restaurants", label: "다낭 맛집" },
  { href: "/visa", label: "비자·체류" },
  { href: "/property", label: "부동산" },
  { href: "/business", label: "법인설립" },
  { href: "/retire", label: "은퇴·이주" },
  { href: "/directory", label: "디렉토리" },
  { href: "/insight", label: "인사이트" },
  { href: "/ask", label: "Q&A" },
];

function isActivePath(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function GlobalNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-gray-100)] bg-white">
      <div className="section-shell flex h-16 items-center justify-between gap-6">
        <Link href="/" className="shrink-0">
          <span className="font-data text-[24px] font-extrabold tracking-[-0.5px]">
            <span className="text-[var(--color-primary)]">KBiz</span>
            <span className="text-[var(--color-ink)]">Link</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => {
            const active = isActivePath(pathname, item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "text-[15px] font-medium text-[var(--color-gray-600)] transition-colors duration-150 hover:text-[var(--color-ink)]",
                  active && "text-[var(--color-ink)]",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Button asChild variant="outline">
            <a href="https://fx2.privseai.com" target="_blank" rel="noopener noreferrer">
              환율
            </a>
          </Button>
          <Button asChild variant="outline">
            <Link href="/admin/questions">로그인</Link>
          </Button>
          <Button asChild variant="primary">
            <Link href="/directory">업체등록</Link>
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
                <SheetTitle className="font-data text-[24px] font-extrabold tracking-[-0.5px] text-[var(--color-ink)]">
                  <span className="text-[var(--color-primary)]">KBiz</span>
                  <span className="text-[var(--color-ink)]">Link</span>
                </SheetTitle>
              </SheetHeader>

              <div className="flex flex-1 flex-col gap-2">
                {navItems.map((item) => {
                  const active = isActivePath(pathname, item.href);

                  return (
                    <SheetClose asChild key={item.href}>
                      <Link
                        href={item.href}
                        className={cn(
                          "rounded-[4px] px-3 py-3 text-[15px] font-medium text-[var(--color-gray-600)] transition-colors duration-150 hover:bg-[var(--color-gray-100)] hover:text-[var(--color-ink)]",
                          active && "bg-[var(--color-gray-100)] text-[var(--color-ink)]",
                        )}
                        onClick={() => setOpen(false)}
                      >
                        {item.label}
                      </Link>
                    </SheetClose>
                  );
                })}
              </div>

              <div className="mt-6 flex flex-col gap-3 border-t border-[var(--color-gray-100)] pt-5">
                <Button asChild variant="outline">
                  <a href="https://fx2.privseai.com" target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
                    환율
                  </a>
                </Button>
                <Button asChild variant="outline">
                  <Link href="/admin/questions" onClick={() => setOpen(false)}>
                    로그인
                  </Link>
                </Button>
                <Button asChild variant="primary">
                  <Link href="/directory" onClick={() => setOpen(false)}>
                    업체등록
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
