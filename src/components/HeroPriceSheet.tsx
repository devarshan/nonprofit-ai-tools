import Link from "next/link";
import { PROGRAMS, FRESH_COUNT, PROGRAM_COUNT } from "@/data/programs";
import type { Program } from "@/lib/types";

const HERO_SLUGS = [
  "claude-for-nonprofits",
  "chatgpt-business-nonprofits",
  "google-workspace-nonprofits",
  "microsoft-365-business-premium",
];

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function fmtDate(iso: string): string {
  const [y, m, d] = iso.split("-");
  if (!y || !m || !d) return iso;
  return `${Number(d)} ${MONTHS[Number(m) - 1]} ${y}`;
}

// Compact list-price token for the hero. Shortens the verbose
// commercialPrice reference (e.g. "... ~$22/user/mo commercial" -> "$22/user/mo").
// The full reference is always shown on the tool page.
function shortList(p: Program): string | null {
  const c = p.commercialPrice;
  if (!c) return null;
  const m = c.match(/\$[\d,]+(?:\.\d+)?(?:\/[A-Za-z]+(?:\/[A-Za-z]+)?)?/);
  return m ? m[0] : c;
}

function selectFeatured(): Program[] {
  const bySlug = new Map(PROGRAMS.map((p) => [p.slug, p]));
  const picked: Program[] = [];
  const seen = new Set<string>();

  for (const slug of HERO_SLUGS) {
    const p = bySlug.get(slug);
    if (p && !seen.has(p.slug)) {
      picked.push(p);
      seen.add(p.slug);
    }
  }

  for (const p of PROGRAMS) {
    if (picked.length >= 4) break;
    if (p.verifiedFresh && p.commercialPrice && !seen.has(p.slug)) {
      picked.push(p);
      seen.add(p.slug);
    }
  }

  return picked.slice(0, 4);
}

function CheckIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 20 20" fill="none" aria-hidden="true" className="shrink-0">
      <path
        d="M4 10.5l3.5 3.5L16 6"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HeroPriceSheet() {
  const featured = selectFeatured();

  return (
    <div className="frame-solid relative overflow-hidden p-5 sm:p-6 lg:p-7">
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px"
        style={{ background: "linear-gradient(90deg, rgb(196 92 38 / 0.55), rgb(31 77 69 / 0.25) 70%, transparent)" }}
      />
      <div className="flex items-center justify-between gap-3">
        <p className="eyebrow text-[11px]">
          <span className="brand-mark-dot" aria-hidden />
          Verified prices
        </p>
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-subtle">
          {FRESH_COUNT}/{PROGRAM_COUNT} fresh
        </span>
      </div>
      <p className="mt-2.5 text-[13px] leading-snug text-ink-muted">
        Nonprofit rates re-read on each vendor&apos;s own page, with the commercial reference alongside.
      </p>

      <ul className="mt-3">
        {featured.map((p) => {
          const list = shortList(p);
          return (
            <li key={p.id} className="border-b border-[var(--rule-soft)] last:border-0">
              <Link
                href={`/tools/${p.slug}`}
                className="-mx-2.5 flex flex-col gap-1 rounded-lg px-2.5 py-3.5 transition-colors duration-150 hover:bg-[#fffaf5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c45c26]/40"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-[15px] font-medium tracking-[-0.01em] text-ink">{p.name}</span>
                  <span className="flex shrink-0 items-baseline gap-2">
                    {list && (
                      <s className="font-mono text-[11px] tabular-nums text-ink-faint/70">{list}</s>
                    )}
                    <span className="price text-[15px] sm:text-base">{p.nonprofitPrice}</span>
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-ink-subtle">
                  <span>{p.company}</span>
                  {p.eligibilityBadges.length > 0 && (
                    <>
                      <span aria-hidden>·</span>
                      <span>{p.eligibilityBadges.join(", ")}</span>
                    </>
                  )}
                  <span aria-hidden>·</span>
                  <span className="inline-flex items-center gap-1 font-medium text-pine">
                    <CheckIcon />
                    {fmtDate(p.verificationDate)}
                  </span>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>

      <Link
        href="/directory"
        className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-ink-link underline-offset-4 hover:text-ink-link-hover hover:underline"
      >
        Open the full directory
        <span aria-hidden>→</span>
      </Link>
    </div>
  );
}
