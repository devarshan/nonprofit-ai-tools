import { FRESH_COUNT, PROGRAM_COUNT } from "@/data/programs";
import { SITE } from "@/lib/site";

export function TrustStrip() {
  return (
    <p className="meta flex flex-wrap items-center gap-x-3 gap-y-1">
      <span className="text-[#1f4d45]">{PROGRAM_COUNT}+ programs</span>
      <span aria-hidden>·</span>
      <span>{FRESH_COUNT} fresh reads</span>
      <span aria-hidden>·</span>
      <span>Audited {SITE.lastAudited}</span>
      <span aria-hidden>·</span>
      <span>0 affiliates</span>
    </p>
  );
}
