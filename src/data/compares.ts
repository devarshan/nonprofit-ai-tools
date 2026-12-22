export interface ComparePage {
  slug: string;
  title: string;
  description: string;
  leftId: string;
  rightId: string;
  verdict: string;
  points: { label: string; left: string; right: string }[];
}

export const COMPARES: ComparePage[] = [
  {
    slug: "claude-vs-chatgpt-for-nonprofits",
    title: "Claude vs ChatGPT for nonprofits",
    description:
      "Both list $8 team seats after Goodstack verification. The difference is what each plan does not include.",
    leftId: "claude",
    rightId: "chatgpt",
    verdict:
      "Buy one assistant in the first month. Use Claude when the work is long grants or code. Use ChatGPT Business Standard when people already work in ChatGPT. A personal Plus or Pro receipt is not the nonprofit price.",
    points: [
      {
        label: "Nonprofit rate",
        left: "$8/seat/mo ($3 in listed LMIC countries). Two seats minimum.",
        right: "$8/seat/mo Standard billed annually ($10 monthly). Premium seats not discounted.",
      },
      {
        label: "Verification",
        left: "Goodstack",
        right: "Goodstack",
      },
      {
        label: "What is missing",
        left: "Pooled API credits. A seat plan is not an API grant.",
        right: "Premium seats, Plus, Pro, and API. No healthcare BAA on Business.",
      },
      {
        label: "Best first use",
        left: "Long documents, grants, Claude Code",
        right: "Teams already in ChatGPT who need a real workspace, not personal Plus",
      },
    ],
  },
  {
    slug: "google-workspace-vs-microsoft-365-nonprofits",
    title: "Google Workspace vs Microsoft 365 for nonprofits",
    description:
      "Both list a $0 nonprofit office edition. The difference is which AI features are included.",
    leftId: "gworkspace",
    rightId: "m365-basic",
    verdict:
      "A small staff usually needs one office suite. Workspace includes the Gemini app and Notebook on the free edition. Microsoft 365 Business Basic includes Copilot Chat. That is not the $25.50 Copilot add-on.",
    points: [
      {
        label: "Free grant",
        left: "$0 up to 2,000 users via Google for Nonprofits / Goodstack",
        right: "$0 up to 300 users via Microsoft Nonprofits validation",
      },
      {
        label: "AI included",
        left: "Gemini app and Gemini Notebook named on the help page. In-app Gemini in every Doc is not promised.",
        right: "Copilot Chat included. Copilot inside Word/Excel/Outlook is a $25.50 add-on.",
      },
      {
        label: "Desktop apps",
        left: "Browser-first Workspace",
        right: "Basic is web/mobile. Desktop apps need Premium or higher.",
      },
      {
        label: "Common trap",
        left: "Assuming Gemini is inside every Doc because the app is free",
        right: "Collapsing Copilot Chat and the $25.50 add-on into \"we have Copilot\"",
      },
    ],
  },
  {
    slug: "canva-vs-adobe-for-nonprofits",
    title: "Canva vs Adobe for nonprofits",
    description:
      "Both give eligible teams a free design grant. The difference is how far each grant goes past flyers and social.",
    leftId: "canva",
    rightId: "adobe",
    verdict:
      "Use Canva when one team of 50 can cover social and light brand work. Use Adobe when Express Premium seats and discounted Creative Cloud matter more than a single Canva team. Do not assume Firefly credits or Acrobat AI Assistant are free.",
    points: [
      {
        label: "Free grant",
        left: "One Pro-feature team for up to 50 people.",
        right: "Up to 50 Express Premium seats at no charge.",
      },
      {
        label: "Past the grant",
        left: "Seats past 50 are discounted Enterprise, not a second free team.",
        right: "Creative Cloud Pro is discounted through TechSoup, not donated. Acrobat Pro is a limited discounted set.",
      },
      {
        label: "AI catch",
        left: "AI allowances still apply inside the free team.",
        right: "Firefly credits and Acrobat AI Assistant are not automatic on every grant line.",
      },
      {
        label: "Best first use",
        left: "Appeals, social, event flyers on one shared team.",
        right: "Heavier design staff that already lives in Creative Cloud or needs Acrobat Pro.",
      },
    ],
  },
  {
    slug: "make-vs-zapier-for-nonprofits",
    title: "Make vs Zapier for nonprofits",
    description:
      "Make offers selected NGOs a free Pro year. Zapier prints a 15 percent discount. The catch is what happens after month twelve, and what AI steps cost.",
    leftId: "make",
    rightId: "zapier",
    verdict:
      "Apply to Make when a selective NGO year of Pro would cover the first workflows. Use Zapier when the staff already lives there and can live with 15 percent off one plan. Do not enter either discount as free forever, and read how AI steps are billed.",
    points: [
      {
        label: "Nonprofit offer",
        left: "Selected organizations: 12 months of Pro with 40,000 operations a month.",
        right: "15% off a single plan for the organization.",
      },
      {
        label: "Acceptance",
        left: "Selective. Political and religious affiliations are out. Schools use a different path.",
        right: "Recognized nonprofit status. Still one plan, not a stack of plans.",
      },
      {
        label: "What is missing",
        left: "Anything past month twelve. A guaranteed yes.",
        right: "A discount on pay-per-task AI steps and outside API charges.",
      },
      {
        label: "Best first use",
        left: "A named owner who will build the first form-to-CRM flow this quarter.",
        right: "Teams already on Zapier who need a modest discount, not a free year.",
      },
    ],
  },
  {
    slug: "slack-vs-google-chat-for-nonprofits",
    title: "Slack vs staying in Google Workspace chat",
    description:
      "Slack Pro can be free up to 250 members. Workspace already includes chat for free nonprofit editions. The decision is whether a second chat product is worth the eligibility work.",
    leftId: "slack",
    rightId: "gworkspace",
    verdict:
      "Stay inside Workspace chat when the staff already works in Google and does not need Slack workflows. Apply for Slack when channels, integrations, or external partners justify a second product. Confirm whether the AI you want sits on Pro or only on Business+.",
    points: [
      {
        label: "Cash cost",
        left: "Pro free to 250 members if Slack accepts the workspace. 85% off above that.",
        right: "$0 nonprofit Workspace edition if Google approves you. Chat is part of that suite.",
      },
      {
        label: "Eligibility risk",
        left: "Government, schools, hospitals, many religious and political orgs, and private foundations are often out.",
        right: "Google still reviews the organization. Hospitals and universities are turned down often.",
      },
      {
        label: "AI catch",
        left: "Do not assume every Slack AI feature is inside the free Pro grant.",
        right: "Gemini app and Notebook are named on help pages. In-app Gemini in every Doc is not promised.",
      },
      {
        label: "Best first use",
        left: "Teams that need Slack integrations and can clear Slack's exclusion list.",
        right: "Small staffs that want one login for mail, files, and light chat.",
      },
    ],
  },
  {
    slug: "github-team-vs-claude-code-for-nonprofits",
    title: "GitHub Team vs Claude Code for nonprofits",
    description:
      "GitHub often discounts the host. Claude Team includes Claude Code after Goodstack. Copilot is a separate purchase unless a written offer says otherwise.",
    leftId: "github",
    rightId: "claude",
    verdict:
      "Keep GitHub as the org host when you qualify. Buy Claude Team when the team needs a coding assistant with a printed nonprofit seat price. Do not tell a board that Copilot is free because GitHub for nonprofits exists.",
    points: [
      {
        label: "Nonprofit rate",
        left: "Team free for eligible organization accounts on the NPO path.",
        right: "$8 a seat a month after Goodstack ($3 in listed LMIC countries).",
      },
      {
        label: "What the page covers",
        left: "Hosting and collaboration on Team or Enterprise, depending on the offer.",
        right: "Team seats that include Claude Code. Not pooled API credits.",
      },
      {
        label: "Common trap",
        left: "Treating Copilot as part of the nonprofit GitHub discount.",
        right: "Buying Claude and ChatGPT seats in the same first month.",
      },
      {
        label: "Best first use",
        left: "Org account verification before any personal Copilot budget talk.",
        right: "Engineers who already draft and review in Claude.",
      },
    ],
  },
];

export function getCompareBySlug(slug: string): ComparePage | undefined {
  return COMPARES.find((c) => c.slug === slug);
}
