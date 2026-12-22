import Link from "next/link";
import { ReportOutdated } from "@/components/ReportOutdated";
import { FRESH_COUNT, PROGRAM_COUNT } from "@/data/programs";
import { SITE } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="site-footer no-print mt-20 text-ink-muted sm:mt-24">
      <div className="section-stack flex flex-col gap-8 py-12 text-sm sm:flex-row sm:items-start sm:justify-between sm:py-14 lg:py-16">
        <div>
          <p className="brand-mark text-[1.25rem] leading-none text-ink">{SITE.name}</p>
          <p className="meta mt-2 max-w-sm">
            A{" "}
            <a href={SITE.parent.url} className="link-quiet" rel="noopener noreferrer">
              {SITE.parent.name}
            </a>{" "}
            project. {FRESH_COUNT} of {PROGRAM_COUNT} freshly read. Last audit {SITE.lastAudited}.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          <Link href="/directory" className="hover:text-ink">Directory</Link>
          <Link href="/calculator" className="hover:text-ink">Budget</Link>
          <Link href="/policy" className="hover:text-ink">Policy</Link>
          <Link href="/about" className="hover:text-ink">Verify</Link>
          <Link href="/contact" className="hover:text-ink">Contact</Link>
          <span className="[&_button]:text-ink-muted [&_button]:hover:text-ink"><ReportOutdated /></span>
        </div>
      </div>
    </footer>
  );
}
