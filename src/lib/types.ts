export type Category =
  | "assistant"
  | "office"
  | "design"
  | "meetings"
  | "work"
  | "automation"
  | "audience"
  | "build";

export type EligibilityBadge =
  | "TechSoup"
  | "Goodstack"
  | "Direct"
  | "501(c)(3)"
  | "Exclusions apply";

export interface Program {
  id: string;
  slug: string;
  name: string;
  company: string;
  category: Category;
  nonprofitPrice: string;
  commercialPrice: string | null;
  verificationDate: string;
  verifiedFresh: boolean;
  eligibility: string;
  eligibilityBadges: EligibilityBadge[];
  theCatch: string[];
  summary: string;
  howToClaim: string[];
  sourceUrl: string;
  sourceLabel: string;
  /** Confirmed Wayback (or other) capture from the verification pass. */
  sourceArchiveUrl?: string;
  searchKeys: string;
  relatedJobs: string[];
  sortOrder: number;
}

export interface JobGuide {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  primaryProgramId: string;
  alternativeProgramIds: string[];
  why: string;
  miss: string;
}

export interface StackPreset {
  id: string;
  label: string;
  description: string;
  seats: 2 | 5 | 10 | 25 | 50;
  assistant: "none" | "claude" | "chatgpt" | "both";
  lmic: boolean;
  office: "none" | "basic" | "premium";
  copilot: boolean;
  workspace: "free" | "standard" | "plus";
  canva: boolean;
}

export interface PriceConfig {
  seats: number;
  assistant: "none" | "claude" | "chatgpt" | "both";
  lmic: boolean;
  office: "none" | "basic" | "premium";
  copilot: boolean;
  workspace: "free" | "standard" | "plus";
  canva: boolean;
}

export interface PriceLine {
  label: string;
  detail: string;
  yearCents: number;
}

export interface PriceResult {
  lines: PriceLine[];
  notes: string[];
  feet: string[];
  yearCents: number;
  listCents: number | null;
  seats: number;
}
