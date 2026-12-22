export interface CuratedStackTool {
  programId: string;
  role: string;
  annualNote: string;
}

export interface CuratedStack {
  slug: string;
  title: string;
  audience: string;
  summary: string;
  reject: string[];
  tools: CuratedStackTool[];
  calculatorPresetId: string;
}

export const CURATED_STACKS: CuratedStack[] = [
  {
    slug: "tiny-staff",
    title: "Tiny staff",
    audience: "2 to 5 people who need mail, one assistant, and design.",
    summary:
      "Start with the free office suite you can actually get, one paid assistant, and Canva. Leave a second assistant and the Copilot add-on out of month one.",
    reject: [
      "A second paid assistant in the same month.",
      "Microsoft 365 Copilot at $25.50 before anyone has used Copilot Chat.",
      "A personal Plus plan entered as the nonprofit price.",
    ],
    tools: [
      {
        programId: "gworkspace",
        role: "Mail and files",
        annualNote: "$0 if Google approves you. Gemini app is included. In-app Gemini in every Doc is not promised.",
      },
      {
        programId: "claude",
        role: "Paid assistant",
        annualNote: "$8 a seat a month after Goodstack, or $3 in listed LMIC countries. Two seats minimum.",
      },
      {
        programId: "canva",
        role: "Design",
        annualNote: "One free team of 50 if Canva approves you. There is not a second free team.",
      },
      {
        programId: "m365-basic",
        role: "Optional second suite",
        annualNote: "Only if the staff already lives in Microsoft. Copilot Chat is included. The $25.50 add-on is not.",
      },
    ],
    calculatorPresetId: "tiny",
  },
  {
    slug: "fundraising-shop",
    title: "Fundraising shop",
    audience: "Development teams that write grants, design appeals, and keep a donor list.",
    summary:
      "One long-document assistant, Canva for creative, and a CRM path that prints a real nonprofit offer. Do not treat a LinkedIn quote as a published seat price.",
    reject: [
      "Two paid assistants for the same writers.",
      "Budgeting LinkedIn Sales Navigator at $0 because fundraising pages mention a discount.",
      "Entering a 12-month automation grant as free forever.",
    ],
    tools: [
      {
        programId: "claude",
        role: "Grant drafts",
        annualNote: "$8 a seat a month after Goodstack. Seat plan is not an API grant.",
      },
      {
        programId: "canva",
        role: "Appeals and social",
        annualNote: "One free team of 50. AI allowances still apply.",
      },
      {
        programId: "gworkspace",
        role: "Shared files",
        annualNote: "$0 nonprofit edition if approved.",
      },
      {
        programId: "salesforce",
        role: "Donor system of record",
        annualNote: "Power of Us donated licenses. Migration is not included. Confirm the live offer before the board packet.",
      },
      {
        programId: "make",
        role: "Form-to-CRM glue",
        annualNote: "Selected NGOs get 12 months of Pro. Month 13 is not free.",
      },
    ],
    calculatorPresetId: "growing",
  },
  {
    slug: "technical-nonprofit",
    title: "Technical nonprofit",
    audience: "Teams that ship software, keep Slack, and need cloud credits without assuming Copilot is free.",
    summary:
      "Slack and a free Workspace keep the team aligned. GitHub Team is often free for eligible orgs. Copilot is a separate line unless the written offer says otherwise.",
    reject: [
      "GitHub Copilot as part of the nonprofit GitHub offer.",
      "Assuming Slack AI is inside every Pro grant.",
      "Maps Platform credits treated as production Cloud hosting budget.",
    ],
    tools: [
      {
        programId: "gworkspace",
        role: "Mail and files",
        annualNote: "$0 nonprofit edition if approved.",
      },
      {
        programId: "slack",
        role: "Team chat",
        annualNote: "Pro free to 250 members if Slack accepts the workspace.",
      },
      {
        programId: "github",
        role: "Code host",
        annualNote: "Team free for eligible org accounts. Copilot is sold separately unless a written offer includes it.",
      },
      {
        programId: "claude",
        role: "Coding assistant",
        annualNote: "$8 a seat includes Claude Code on Team after Goodstack.",
      },
      {
        programId: "gcloud",
        role: "Maps credits",
        annualNote: "$250 a month in Google Maps Platform credits after Google for Nonprofits verification. Not a Cloud hosting grant.",
      },
    ],
    calculatorPresetId: "growing",
  },
];

export function getStackBySlug(slug: string): CuratedStack | undefined {
  return CURATED_STACKS.find((s) => s.slug === slug);
}
