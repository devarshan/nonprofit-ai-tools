export interface VerificationLogEntry {
  date: string;
  title: string;
  detail: string;
}

/** Public record of monthly vendor re-reads. Newest first. */
export const VERIFICATION_LOG: VerificationLogEntry[] = [
  {
    date: "2026-12-03",
    title: "Amber clearance pass",
    detail:
      "Re-opened Salesforce Power of Us, GitHub for Nonprofits, and Google for Nonprofits Maps. Saved Wayback captures for those source URLs. Replaced the old Google Cloud research-credits row with the printed Maps Platform credit line.",
  },
  {
    date: "2026-12-03",
    title: "Directory refresh",
    detail:
      "Most assistant, office, design, and automation rows were re-read on vendor pages. Cadence and archive links published on Verify.",
  },
  {
    date: "2026-12-01",
    title: "Early December reads",
    detail: "Fresh vendor readings across the core nonprofit seat and free-suite programs.",
  },
  {
    date: "2026-11-25",
    title: "Prior baseline",
    detail: "Earlier figures that needed the December re-check. Those amber rows are cleared as of 3 December 2026.",
  },
];
