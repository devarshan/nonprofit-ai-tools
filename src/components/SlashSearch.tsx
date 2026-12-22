"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";

const DIRECTORY_INPUT_ID = "directory-q";

export function SlashSearch() {
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (tag === "input" || tag === "textarea" || target?.isContentEditable) return;
      e.preventDefault();
      if (pathname === "/directory") {
        document.getElementById(DIRECTORY_INPUT_ID)?.focus();
        return;
      }
      const homeInput = document.getElementById("home-q") as HTMLInputElement | null;
      if (pathname === "/" && homeInput) {
        homeInput.focus();
        return;
      }
      router.push("/directory");
      window.setTimeout(() => document.getElementById(DIRECTORY_INPUT_ID)?.focus(), 80);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [pathname, router]);

  return null;
}
