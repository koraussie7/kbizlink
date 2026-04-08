import Link from "next/link";

import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  title: string;
  href?: string;
  linkLabel?: string;
  className?: string;
}

export function SectionHeader({
  title,
  href,
  linkLabel = "전체 보기",
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "mb-5 flex items-center justify-between gap-4 px-0 pt-0",
        className,
      )}
    >
      <h3 className="text-[16px] font-bold text-[var(--color-ink)]">{title}</h3>
      {href ? (
        <Link
          href={href}
          className="text-[11px] font-medium text-[var(--color-gray-600)] transition-colors duration-150 hover:text-[var(--color-primary)]"
        >
          {linkLabel}
        </Link>
      ) : null}
    </div>
  );
}
