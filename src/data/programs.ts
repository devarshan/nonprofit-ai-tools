import type { Category, Program } from "@/lib/types";
import raw from "./programs.json";

export const PROGRAMS: Program[] = raw as Program[];

export const CATEGORY_LABELS: Record<Category, string> = {
  assistant: "Assistants",
  office: "Office",
  design: "Design",
  meetings: "Meetings",
  work: "Work",
  automation: "Automation",
  audience: "Audience",
  build: "Build",
};

export function getProgramBySlug(slug: string): Program | undefined {
  return PROGRAMS.find((p) => p.slug === slug);
}

export function getProgramById(id: string): Program | undefined {
  return PROGRAMS.find((p) => p.id === id);
}

export function getProgramsByCategory(category: Category | "all" | "check"): Program[] {
  if (category === "all") return PROGRAMS;
  if (category === "check") return PROGRAMS.filter((p) => !p.verifiedFresh);
  return PROGRAMS.filter((p) => p.category === category);
}

export function searchPrograms(query: string, category: Category | "all" | "check" = "all"): Program[] {
  const base = getProgramsByCategory(category);
  const q = query.trim().toLowerCase();
  if (!q) return base;
  return base.filter((p) => {
    const hay = [
      p.name,
      p.company,
      p.nonprofitPrice,
      p.summary,
      p.eligibility,
      p.searchKeys,
      ...p.theCatch,
      ...p.howToClaim,
    ]
      .join(" ")
      .toLowerCase();
    return hay.includes(q);
  });
}

export const FRESH_COUNT = PROGRAMS.filter((p) => p.verifiedFresh).length;
export const PRIOR_COUNT = PROGRAMS.filter((p) => !p.verifiedFresh).length;
export const PROGRAM_COUNT = PROGRAMS.length;
