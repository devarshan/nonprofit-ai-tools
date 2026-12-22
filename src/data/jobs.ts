import type { JobGuide } from "@/lib/types";

export const JOBS: JobGuide[] = [
  {
    slug: "grant-writing",
    title: "Draft a grant",
    shortTitle: "Grant writing",
    description:
      "Long documents, narrative drafts, and research synthesis for fundraising staff.",
    primaryProgramId: "claude",
    alternativeProgramIds: ["chatgpt", "grammarly", "jasper"],
    why: "Claude Team, $8 a seat a month after Goodstack",
    miss: "This is a seat plan. It is not an API grant.",
  },
  {
    slug: "office-suite",
    title: "Run mail and files",
    shortTitle: "Office suite",
    description:
      "Email, documents, and a baseline AI assistant without paying commercial suite rates.",
    primaryProgramId: "gworkspace",
    alternativeProgramIds: ["m365-basic"],
    why: "Google Workspace nonprofit edition, $0 up to 2,000 users",
    miss: "The Gemini app is included. Gemini inside every Doc is not promised.",
  },
  {
    slug: "design",
    title: "Design a flyer",
    shortTitle: "Design",
    description: "Social graphics, event flyers, and light brand assets for a small team.",
    primaryProgramId: "canva",
    alternativeProgramIds: ["adobe"],
    why: "Canva for Nonprofits, one free team of 50",
    miss: "There is not a second free team. AI allowances still apply.",
  },
  {
    slug: "meeting-notes",
    title: "Record a meeting",
    shortTitle: "Meeting notes",
    description: "Transcripts and summaries for board meetings and staff syncs.",
    primaryProgramId: "otter",
    alternativeProgramIds: ["fireflies"],
    why: "Otter Business through TechSoup only",
    miss: "Otter's help page no longer prints a 72% year-1 figure. Confirm the live TechSoup offer, and year two.",
  },
  {
    slug: "donor-management",
    title: "Keep a donor list",
    shortTitle: "Donor CRM",
    description: "CRM and donor records for development teams that need a real system of record.",
    primaryProgramId: "salesforce",
    alternativeProgramIds: ["hubspot", "givebutter", "zeffy", "linkedin"],
    why: "Salesforce Power of Us, 10 donated Nonprofit Cloud licenses",
    miss: "The licenses do not include a migration. The figure is from 25 Nov 2026. LinkedIn Sales Navigator has no published nonprofit seat price: draft at commercial Core list until a consultant quote arrives.",
  },
  {
    slug: "free-for-501c3",
    title: "Free for eligible 501(c)(3)s",
    shortTitle: "Free programs",
    description:
      "Programs that print $0 for qualifying organizations. Approval is still required.",
    primaryProgramId: "gworkspace",
    alternativeProgramIds: ["m365-basic", "canva", "slack", "youtube", "zeffy"],
    why: "Start with the free Workspace edition if Google accepts you",
    miss: "A 501(c)(3) letter is not a key to every program. Hospitals, schools, houses of worship, and private foundations get rejected often.",
  },
  {
    slug: "automation",
    title: "Automate a workflow",
    shortTitle: "Automation",
    description: "Connect forms, CRMs, and mail without hiring a developer first.",
    primaryProgramId: "make",
    alternativeProgramIds: ["zapier", "airtable", "typeform", "twilio"],
    why: "Make NGO program: 12 months of Pro if selected",
    miss: "Acceptance is not automatic, and month 13 is not free. Airtable Omni is excluded from the discounted Team plan.",
  },
  {
    slug: "collaboration",
    title: "Keep the team in sync",
    shortTitle: "Collaboration",
    description: "Chat, docs, and lightweight project tracking for distributed staff.",
    primaryProgramId: "slack",
    alternativeProgramIds: ["notion", "atlassian", "coda", "trello"],
    why: "Slack Pro free for workspaces of 250 or fewer",
    miss: "Slack AI is not promised inside every free Pro grant. Read the exclusions first.",
  },
  {
    slug: "copy-polish",
    title: "Polish public copy",
    shortTitle: "Writing polish",
    description:
      "Tone, clarity, and consistency for grant narratives, donor email, and board memos before they leave the building.",
    primaryProgramId: "grammarly",
    alternativeProgramIds: ["jasper", "claude"],
    why: "Grammarly Pro via TechSoup, about 30% off for one year if you are new or still free",
    miss: "The old free Grammarly nonprofit program is closed. Year two is usually list price.",
  },
  {
    slug: "build",
    title: "Build and host software",
    shortTitle: "Build",
    description: "Repos, cloud credits, and developer tooling for technical nonprofits.",
    primaryProgramId: "github",
    alternativeProgramIds: ["azure", "aws", "linear", "okta", "dashlane", "1password"],
    why: "GitHub Team free for eligible nonprofit orgs",
    miss: "GitHub Copilot is not in the nonprofit offer. Budget it separately or skip it.",
  },
];

export function getJobBySlug(slug: string): JobGuide | undefined {
  return JOBS.find((j) => j.slug === slug);
}
