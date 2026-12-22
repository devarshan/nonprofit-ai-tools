"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import type { Category, Program } from "@/lib/types";
import { Input } from "@/components/ui/input";
import { ToolCard } from "./ToolCard";
import { cn } from "@/lib/utils";

const PRIMARY: Array<{ id: Category | "all" | "check"; label: string }> = [
  { id: "all", label: "All" },
  { id: "assistant", label: "Assistants" },
  { id: "office", label: "Office" },
  { id: "design", label: "Design" },
  { id: "check", label: "Re-check" },
];

const MORE: Array<{ id: Category; label: string }> = [
  { id: "meetings", label: "Meetings" },
  { id: "work", label: "Work" },
  { id: "automation", label: "Automation" },
  { id: "audience", label: "Audience" },
  { id: "build", label: "Build" },
];

function isMoreCategory(category: Category | "all" | "check"): category is Category {
  return MORE.some((m) => m.id === category);
}

export function SearchDirectory({
  programs,
  initialQuery = "",
}: {
  programs: Program[];
  initialQuery?: string;
}) {
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(initialQuery || searchParams.get("q") || "");
  const [category, setCategory] = useState<Category | "all" | "check">("all");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const q = searchParams.get("q");
    if (q) setQuery(q);
  }, [searchParams]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return programs.filter((p) => {
      if (category === "check" && p.verifiedFresh) return false;
      if (category !== "all" && category !== "check" && p.category !== category) return false;
      if (!q) return true;
      const hay = [
        p.name,
        p.company,
        p.nonprofitPrice,
        p.summary,
        p.eligibility,
        p.searchKeys,
        ...p.theCatch,
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }, [programs, query, category]);

  const moreSelectValue = isMoreCategory(category) ? category : "";

  return (
    <div className="mt-8 sm:mt-10">
      <div className="directory-toolbar space-y-4">
        <div className="flex items-center gap-3">
          <Input
            ref={inputRef}
            id="directory-q"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search programs"
            className="h-10 flex-1 border-stone-200/80 bg-white shadow-none sm:h-11"
            aria-label="Search nonprofit programs"
            enterKeyHint="search"
          />
          <p className="meta hidden shrink-0 text-sm tabular-nums sm:block">{filtered.length}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="filter-chips max-w-full flex-1" role="tablist" aria-label="Category">
            {PRIMARY.map((f) => (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={category === f.id}
                onClick={() => setCategory(f.id)}
                className={cn("choice shrink-0 text-xs", category === f.id ? "choice-on" : "choice-off")}
              >
                {f.label}
              </button>
            ))}
          </div>
          <label className="sr-only" htmlFor="directory-more">
            More categories
          </label>
          <select
            id="directory-more"
            value={moreSelectValue}
            onChange={(e) => {
              const value = e.target.value as Category | "";
              if (value) setCategory(value);
            }}
            className={cn(
              "h-8 shrink-0 rounded-full border-0 bg-white/80 py-0 pl-3 pr-8 text-xs text-ink-subtle ring-1 ring-stone-200",
              moreSelectValue && "text-ink ring-ink/20",
            )}
          >
            <option value="">More</option>
            {MORE.map((m) => (
              <option key={m.id} value={m.id}>
                {m.label}
              </option>
            ))}
          </select>
        </div>
        <p className="meta text-xs sm:hidden">
          <span className="tabular-nums">{filtered.length}</span> programs
        </p>
      </div>

      <ul className="list-divider mt-6 sm:mt-8">
        {filtered.map((program) => (
          <li key={program.id}>
            <ToolCard program={program} compact />
          </li>
        ))}
        {filtered.length === 0 && (
          <li className="py-12 text-center text-sm text-ink-muted">
            No matches. Clear the query or set category to All.
          </li>
        )}
      </ul>
    </div>
  );
}
