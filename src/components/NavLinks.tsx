"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/directory", label: "Directory", match: "/directory" },
  { href: "/use-cases", label: "Jobs", match: "/use-cases" },
  { href: "/calculator", label: "Budget", match: "/calculator" },
  { href: "/about", label: "Verify", match: "/about" },
] as const;

function isActive(pathname: string, match: string) {
  if (match === "/directory") {
    return pathname === "/" || pathname.startsWith("/directory") || pathname.startsWith("/tools");
  }
  return pathname === match || pathname.startsWith(`${match}/`);
}

export function NavLinks({ mobile = false }: { mobile?: boolean }) {
  const pathname = usePathname();

  if (mobile) {
    return (
      <>
        {NAV.map((item) => {
          const active = isActive(pathname, item.match);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "inline-flex min-h-9 shrink-0 items-center rounded-full px-3.5 py-2 text-sm transition-colors",
                active
                  ? "bg-[rgb(28_22_18/0.92)] text-[#fffaf5]"
                  : "text-ink-muted hover:bg-white/70 hover:text-ink",
              )}
              aria-current={active ? "page" : undefined}
            >
              {item.label}
            </Link>
          );
        })}
      </>
    );
  }

  return (
    <>
      {NAV.map((item) => {
        const active = isActive(pathname, item.match);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn("nav-link", active && "nav-link-active")}
            aria-current={active ? "page" : undefined}
          >
            {item.label}
          </Link>
        );
      })}
    </>
  );
}