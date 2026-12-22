import type { EligibilityBadge } from "@/lib/types";

export function EligibilityBadges({ badges }: { badges: EligibilityBadge[] }) {
  if (!badges.length) return null;
  return (
    <p className="font-mono text-[11px] leading-relaxed text-[#5c534c]">
      <span className="text-[#1c1612]">Eligible:</span> {badges.join(" · ")}
    </p>
  );
}
