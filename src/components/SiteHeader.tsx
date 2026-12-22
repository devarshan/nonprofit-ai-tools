import Link from "next/link";
import { NavLinks } from "@/components/NavLinks";
import { SITE } from "@/lib/site";

export function SiteHeader() {
  return (
    <header id="site-header" className="site-header no-print">
      <div className="site-header-inner">
        <Link href="/" className="brand-mark group inline-flex items-center gap-2 text-[1.28rem] leading-none">
          <span className="brand-mark-dot" aria-hidden />
          {SITE.name}
        </Link>
        <nav aria-label="Primary" className="hidden items-center gap-0.5 md:flex">
          <NavLinks />
        </nav>
        <Link href="/directory" className="search-shortcut ml-auto hidden sm:inline-flex">
          Search <kbd className="kbd ml-1.5">/</kbd>
        </Link>
      </div>
      <nav
        aria-label="Mobile"
        className="site-header-mobile flex gap-1.5 overflow-x-auto px-4 py-2.5 [-ms-overflow-style:none] [scrollbar-width:none] sm:px-6 md:hidden [&::-webkit-scrollbar]:hidden"
      >
        <NavLinks mobile />
      </nav>
    </header>
  );
}