interface KoreanFriendlyBadgeProps {
  speakingStaff?: boolean;
  ownedOrChef?: boolean;
}

export function KoreanFriendlyBadge({
  speakingStaff,
  ownedOrChef,
}: KoreanFriendlyBadgeProps) {
  if (!speakingStaff && !ownedOrChef) return null;

  return (
    <span className="rounded-[3px] bg-[var(--color-blue-light)] px-2 py-[2px] text-[12px] font-semibold text-[var(--color-primary)]">
      {speakingStaff && ownedOrChef
        ? "한국인 운영 · 한국어 가능"
        : speakingStaff
          ? "한국어 가능"
          : "한국인 운영"}
    </span>
  );
}
