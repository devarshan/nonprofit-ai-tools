/* Nonprofit AI desk.
   read: price taken from the vendor page on 1 Dec 2026.
   prior: 25 Nov 2026 field guide, not re-opened for this edition.
*/
(function () {
  const PROGRAMS = [
    {
      id: "gworkspace",
      n: "01",
      job: "office",
      read: true,
      start: true,
      vendor: "Google",
      name: "Workspace for Nonprofits",
      offer: "$0",
      summary: "The nonprofit edition is $0 on Google's page, capped at 2,000 users. Google's nonprofit help (answer 18865828), read 1 Dec 2026, says it includes the Gemini app, Gemini Notebook, and AppSheet Core.",
      misses: [
        "Gemini inside every Doc, Gmail thread, and Meet. The help article names the app and the notebook, not every in-app feature.",
        "Government, healthcare, and education institutions, though a charitable arm can still qualify.",
      ],
      who: "Organizations accepted into Google for Nonprofits, verified through Goodstack.",
      steps: [
        "Apply for Google for Nonprofits.",
        "Activate the $0 edition.",
        "The help article includes the Gemini app and Gemini Notebook. Confirm in-app Gemini in Docs and Gmail before you promise that.",
      ],
      href: "https://www.google.com/nonprofits/offerings/workspace/",
      source: "Google for Nonprofits",
      keys: "gmail drive meet gemini notebooklm workspace goodstack",
    },
    {
      id: "m365-basic",
      n: "02",
      job: "office",
      read: true,
      start: true,
      vendor: "Microsoft",
      name: "Microsoft 365 Business Basic",
      offer: "$0 up to 300",
      summary: "Free for up to 300 users. Web and mobile Office, Teams, 1 TB, and Copilot Chat. Not the desktop apps.",
      misses: [
        "Desktop Word, Excel, and PowerPoint.",
        "The Copilot add-on inside the Office apps. That is $25.50, paid yearly.",
      ],
      who: "Eligible nonprofits validated by Microsoft. Read their rule before you assign seats to volunteers.",
      steps: [
        "Validate the organization with Microsoft Nonprofits.",
        "Claim Business Basic.",
        "Use Copilot Chat on real work before anyone requests the add-on.",
      ],
      href: "https://www.microsoft.com/en-us/nonprofits/offers-for-nonprofits",
      source: "Microsoft Nonprofits",
      keys: "office teams copilot chat basic",
    },
    {
      id: "claude",
      n: "03",
      job: "assistant",
      read: true,
      start: true,
      vendor: "Anthropic",
      name: "Claude Team",
      offer: "$8, or $3",
      summary: "Eight dollars a seat a month. Three dollars if the organization is based in a low- or middle-income country on Anthropic's list. Includes Claude and Claude Code. Minimum two seats.",
      misses: [
        "Pooled API credits. The seat plan is not an API grant.",
        "A printed seat ceiling on the page this pass read. A November field guide cites 150, then Enterprise.",
      ],
      who: "Eligible nonprofits. Minimum two seats. Verify with Goodstack.",
      steps: [
        "Check the country list before you budget $8.",
        "Verify with Goodstack.",
        "Do not also buy ChatGPT in the first month unless people will use both.",
      ],
      href: "https://claude.com/solutions/nonprofits",
      source: "Claude for Nonprofits",
      keys: "anthropic claude code team goodstack",
    },
    {
      id: "chatgpt",
      n: "04",
      job: "assistant",
      read: true,
      start: true,
      vendor: "OpenAI",
      name: "ChatGPT Business",
      offer: "$8 Standard",
      summary: "Standard seats are $8 a user a month billed annually, or $10 billed monthly, after Goodstack verification. The discount applies at checkout.",
      misses: [
        "Premium seats. They are not discounted.",
        "ChatGPT Plus, ChatGPT Pro, and the API.",
        "A healthcare BAA on Business. That conversation is Enterprise.",
      ],
      who: "Eligible nonprofits in a supported country. Minimum two seats, because Business is a team plan.",
      steps: [
        "Verify with Goodstack.",
        "Start ChatGPT Business.",
        "Confirm the checkout shows $8 on Standard seats before you tell the board.",
      ],
      href: "https://help.openai.com/en/articles/9359041-openai-for-nonprofits",
      source: "OpenAI Help Center",
      keys: "openai chatgpt plus pro api business standard",
    },
    {
      id: "canva",
      n: "05",
      job: "design",
      read: true,
      start: true,
      vendor: "Canva",
      name: "Canva for Nonprofits",
      offer: "$0, 50 people",
      summary: "One team, up to 50 people, with Pro features, including the AI assistant. More seats are 50% off Enterprise.",
      misses: [
        "A second free team.",
        "Unlimited AI use. Allowances still exist.",
        "Every nonprofit. Canva excludes some foundations, schools, and political organizations.",
      ],
      who: "Registered nonprofits, NGOs, and social-impact organizations that pass Canva's review.",
      steps: [
        "Apply from a Canva account.",
        "Put the communications staff on the one team.",
        "Talk about Enterprise only after you have counted past 50.",
      ],
      href: "https://www.canva.com/nonprofits/",
      source: "Canva Nonprofits",
      keys: "design pro magic studio",
    },
    {
      id: "gworkspace-paid",
      n: "06",
      job: "office",
      read: true,
      vendor: "Google",
      name: "Workspace Standard and Plus",
      offer: "$3.50 Standard",
      summary: "Business Standard is $3.50 a user a month on a one-year commitment, or $4.20 billed monthly. Business Plus is $7.40 billed monthly. Both sit under the same 2,000-user nonprofit cap.",
      misses: [
        "A reason to buy this and a paid Microsoft plan out of habit.",
        "The one-year Plus price as a single number. This pass captured the $7.40 monthly rate, not the annual commitment.",
      ],
      who: "The same Google for Nonprofits eligibility as the free edition.",
      steps: [
        "Name the gap in the free edition before you commit a year.",
        "Compare Standard and Plus on Google's table.",
      ],
      href: "https://www.google.com/nonprofits/offerings/workspace/",
      source: "Google for Nonprofits",
      keys: "business standard plus",
    },
    {
      id: "m365-prem",
      n: "07",
      job: "office",
      read: true,
      vendor: "Microsoft",
      name: "Microsoft 365 Business Premium",
      offer: "$5.50",
      summary: "Desktop apps, Copilot Chat, and the security features, at $5.50 a user a month paid yearly.",
      misses: [
        "The Copilot add-on. Still $25.50.",
        "A reason to buy Premium if Basic already covers the work.",
      ],
      who: "Eligible nonprofits that need desktop apps or the stronger security stack.",
      steps: ["Price Basic at $0 first.", "Move up only for a feature you can name."],
      href: "https://www.microsoft.com/en-us/nonprofits/offers-for-nonprofits",
      source: "Microsoft Nonprofits",
      keys: "premium desktop security",
    },
    {
      id: "m365-e3",
      n: "08",
      job: "office",
      read: true,
      vendor: "Microsoft",
      name: "Microsoft 365 E3",
      offer: "$9.75",
      summary: "E3 at $9.75 a user a month, paid yearly, on Microsoft's nonprofit page. Copilot Chat is included. The Copilot add-on is not.",
      misses: ["The $25.50 Copilot add-on.", "A small-shop default. Premium is the closer step up from Basic."],
      who: "Eligible nonprofits that already know they need E3.",
      steps: ["Read it against Business Premium before you commit."],
      href: "https://www.microsoft.com/en-us/nonprofits/offers-for-nonprofits",
      source: "Microsoft Nonprofits",
      keys: "e3 enterprise",
    },
    {
      id: "m365-copilot",
      n: "09",
      job: "office",
      read: true,
      vendor: "Microsoft",
      name: "Microsoft 365 Copilot",
      offer: "$25.50",
      summary: "The add-on that puts Copilot inside Word, Excel, Outlook, and Teams. $25.50 a user a month, paid yearly. It needs a qualifying Microsoft 365 license.",
      misses: [
        "Copilot Chat, which Business Basic already includes.",
        "A standalone grant. No base license, no add-on.",
        "Metered agents, which can cost extra.",
      ],
      who: "Staff who already sit on a qualifying plan and will live in the Office apps.",
      steps: ["Use Copilot Chat first.", "Confirm the base license qualifies.", "Budget $25.50, not zero."],
      href: "https://www.microsoft.com/en-us/nonprofits/offers-for-nonprofits",
      source: "Microsoft Nonprofits",
      keys: "copilot addon word excel",
    },
    {
      id: "claude-ent",
      n: "10",
      job: "assistant",
      read: true,
      vendor: "Anthropic",
      name: "Claude Enterprise",
      offer: "Quoted",
      summary: "Enterprise is on the nonprofit page. This pass did not find a printed percent. Do not borrow the 75% figure from a roundup.",
      misses: ["A self-serve checkout rate."],
      who: "Nonprofits that have outgrown Team.",
      steps: ["Ask for the rate in writing, including what happens to API use."],
      href: "https://claude.com/solutions/nonprofits",
      source: "Claude for Nonprofits",
      keys: "anthropic enterprise",
    },
    {
      id: "chatgpt-ent",
      n: "11",
      job: "assistant",
      read: true,
      vendor: "OpenAI",
      name: "ChatGPT Enterprise",
      offer: "Up to 75% off",
      summary: "Larger nonprofits can ask sales for up to 75% off Enterprise. That sentence is on OpenAI's nonprofit page. It is not the $8 checkout.",
      misses: ["A published per-seat rate.", "The Business Standard discount, which is a different plan."],
      who: "Larger nonprofits ready for an enterprise deployment.",
      steps: ["Verify eligibility.", "Talk to sales. Do not expect the $8 rate."],
      href: "https://help.openai.com/en/articles/9359041-openai-for-nonprofits",
      source: "OpenAI Help Center",
      keys: "openai enterprise",
    },
    {
      id: "perplexity",
      n: "12",
      job: "assistant",
      read: true,
      vendor: "Perplexity",
      name: "Perplexity Enterprise",
      offer: "25% off Enterprise",
      summary: "Twenty-five percent off Enterprise Pro and Enterprise Max for eligible nonprofits, schools not already in the student program, and government. The consumer Pro plan is marked as having no nonprofit discount.",
      misses: [
        "A dollar rate. The page prints a percent, not a seat price.",
        "A discount on consumer Pro. Do not budget a guessed $30.",
      ],
      who: "Eligible organizations applying with an organizational email.",
      steps: ["Use the discount request on the plan page.", "Get the dollar rate in the reply before you compare it with Claude or ChatGPT."],
      href: "https://www.perplexity.ai/help-center/en/articles/11187416-which-perplexity-subscription-plan-is-right-for-you",
      source: "Perplexity Help Center",
      keys: "enterprise pro max research",
    },
    {
      id: "adobe",
      n: "13",
      job: "design",
      read: true,
      vendor: "Adobe",
      name: "Express, Creative Cloud, Acrobat",
      offer: "Express free",
      summary: "Up to 50 Express Premium licenses at no charge. Up to 10 Acrobat Pro licenses at a discount, described as one-year subscriptions. Creative Cloud Pro is discounted through TechSoup, and the FAQ does not cap the number of those licenses.",
      misses: [
        "Unrestricted Firefly credits or Acrobat AI Assistant. Do not assume either.",
        "Donated Creative Cloud. It is discounted.",
      ],
      who: "Eligible nonprofit staff. Beneficiaries, donors, and members are out. Adobe also lists private foundations and many healthcare, government, and education entities.",
      steps: [
        "Request Express separately from Creative Cloud.",
        "Ask whether Firefly credits are included, and for how long.",
        "Route Creative Cloud through TechSoup.",
      ],
      href: "https://www.adobe.com/nonprofits.html",
      source: "Adobe for Nonprofits",
      keys: "firefly express acrobat creative cloud techsoup",
    },
    {
      id: "descript",
      n: "14",
      job: "design",
      read: true,
      vendor: "Descript",
      name: "Descript nonprofit plan",
      offer: "$8, max 3",
      summary: "Hobbyist features at $8 an editor a month billed annually, or $12 monthly. Three editor seats on a Drive. Not the Business plan.",
      misses: ["A fourth editor at this rate.", "Business or Enterprise limits. Media minutes and AI credits still cap you."],
      who: "Qualifying 501(c)(3) nonprofits. The same price also covers students, teachers, and academic staff.",
      steps: ["Apply with an organizational email.", "Count editors, not everyone who watches a cut."],
      href: "https://help.descript.com/billing-payments-plans/nfp-edu",
      source: "Descript Help Center",
      keys: "video podcast edit",
    },
    {
      id: "eleven",
      n: "15",
      job: "design",
      read: true,
      vendor: "ElevenLabs",
      name: "ElevenLabs Impact",
      offer: "Apply",
      summary: "The Impact page invites nonprofits to apply for free access, with emphasis on education, healthcare, and culture. On 1 December it did not restate a 12-month Pro grant. A November field guide described that term.",
      misses: ["A duration you can put in a budget from the current page.", "An automatic yes."],
      who: "Nonprofits, and separately people with voice loss, clinicians, students, and museums. Read which door you are walking through.",
      steps: ["Apply as a nonprofit.", "Ask what tier you receive, and when it ends, before you plan a year of audio on it."],
      href: "https://elevenlabs.io/impact",
      source: "ElevenLabs Impact",
      keys: "voice audio speech",
    },
    {
      id: "notion",
      n: "16",
      job: "work",
      read: true,
      vendor: "Notion",
      name: "Notion Business",
      offer: "50% off",
      summary: "Half off the Business plan, up to three workspaces. The page does not say whether AI usage sits inside that price.",
      misses: ["A discount on other Notion plans.", "A clear statement that Notion AI is included rather than metered."],
      who: "Civil society organizations that can document nonprofit status.",
      steps: ["Apply with the workspace ID.", "Ask about AI before you turn it on for the staff."],
      href: "https://www.notion.com/nonprofits",
      source: "Notion for nonprofits",
      keys: "wiki docs ai business",
    },
    {
      id: "slack",
      n: "17",
      job: "work",
      read: true,
      vendor: "Slack",
      name: "Slack for Nonprofits",
      offer: "Pro free to 250",
      summary: "Pro is free for workspaces of 250 members or fewer, and 85% off above that. Business+ is 85% off at any size. Slack AI still depends on the plan you land on.",
      misses: [
        "A promise that every AI feature is inside the free Pro grant.",
        "Eligibility for government, schools, hospitals and health plans, many religious organizations, political organizations, and private foundations.",
      ],
      who: "Workspaces that pass Slack's list. The exclusions are specific. Read them.",
      steps: ["Read who qualifies before you apply.", "Decide whether Pro or Business+ is the plan that has the AI you want."],
      href: "https://slack.com/help/articles/204368833-Apply-for-the-Slack-for-Nonprofits-discount",
      source: "Slack Help Center",
      keys: "chat business plus ai",
    },
    {
      id: "airtable",
      n: "18",
      job: "automate",
      read: true,
      vendor: "Airtable",
      name: "Airtable Team",
      offer: "$12 a user",
      summary: "Half of the $24 monthly Team rate, so $12 a user a month, $144 a year. The annual plan discount does not stack on top. Airtable AI cannot be added to the nonprofit plan.",
      misses: [
        "Airtable AI, also called Omni, on this plan. The help article says it is not available.",
        "Healthcare, religious, government, political, and private-foundation accounts, if those exclusions are yours.",
      ],
      who: "Qualifying nonprofits and accredited educational organizations.",
      steps: ["Apply from an existing Airtable account.", "If you wanted Airtable for the AI, stop. It is not on this plan."],
      href: "https://support.airtable.com/articles/4920135568-applying-for-non-profit-education-and-student-airtable-plans",
      source: "Airtable Help Center",
      keys: "database omni ai excluded team",
    },
    {
      id: "zoom",
      n: "19",
      job: "meetings",
      read: true,
      vendor: "Zoom",
      name: "Zoom for nonprofits",
      offer: "Via TechSoup",
      summary: "On 1 December the Zoom Cares page said nonprofit discounts run through TechSoup. It did not restate the 50% figure that was in circulation in November.",
      misses: [
        "A percent you can copy off the Cares page.",
        "A promise that AI Companion is inside whatever TechSoup is discounting.",
      ],
      who: "Nonprofits buying through TechSoup. Confirm you are eligible there, not on an old roundup.",
      steps: ["Open the TechSoup offer.", "Ask whether AI Companion is in the discounted product or billed beside it."],
      href: "https://explore.zoom.us/docs/en-us/zoomcares.html",
      source: "Zoom Cares",
      keys: "techsoup meetings companion video",
    },
    {
      id: "atlassian",
      n: "20",
      job: "work",
      read: false,
      vendor: "Atlassian",
      name: "Atlassian and Loom",
      offer: "$0 up to 25",
      summary: "A November field guide describes Teamwork Collection and Loom, including a Business+AI tier, as donated for up to 25 users.",
      misses: ["User 26 at this rate.", "Government and political organizations."],
      who: "Eligible nonprofits and social enterprises that are non-governmental and non-political. Goodstack verifies them.",
      steps: ["Re-read the Atlassian page before you migrate Jira.", "Count users against 25."],
      href: "https://www.atlassian.com/teams/nonprofits",
      source: "Atlassian for nonprofits",
      keys: "jira confluence loom rovo",
    },
    {
      id: "monday",
      n: "21",
      job: "work",
      read: false,
      vendor: "monday.com",
      name: "monday.com",
      offer: "10 free seats",
      summary: "A November field guide: 10 free Pro seats, 70% off more seats, and 33% off eligible Enterprise and advertised AI. The Enterprise discount had a 25-seat minimum.",
      misses: ["Free, unlimited AI credits.", "A casual Enterprise purchase below 25 seats."],
      who: "Nonprofits with valid charitable status. Exclusions apply.",
      steps: ["Confirm the current seat grant on monday's page.", "Get the AI credit number in the quote."],
      href: "https://monday.com/w/nonprofits",
      source: "monday.com nonprofits",
      keys: "project pro enterprise",
    },
    {
      id: "asana",
      n: "22",
      job: "work",
      read: false,
      vendor: "Asana",
      name: "Asana",
      offer: "50% off",
      summary: "A November field guide: 50% off Starter and Advanced. Enterprise is a conversation. Hospitals are excluded.",
      misses: ["A printed Enterprise rate.", "Eligibility for hospitals and hospital auxiliaries."],
      who: "Qualifying registered nonprofits and public libraries.",
      steps: ["Apply before you pay.", "Ask which AI features sit on the discounted plan."],
      href: "https://asana.com/industry/nonprofit",
      source: "Asana for nonprofits",
      keys: "projects tasks",
    },
    {
      id: "miro",
      n: "23",
      job: "work",
      read: false,
      vendor: "Miro",
      name: "Miro",
      offer: "30% off",
      summary: "A November field guide: 30% off eligible paid plans. Not retroactive. AI allowances stay on the plan.",
      misses: ["A refund on a plan you already paid.", "A separate pool of free AI credits."],
      who: "Organizations that can show recognized nonprofit status.",
      steps: ["Apply before you subscribe."],
      href: "https://help.miro.com/hc/en-us/articles/360026839633-Miro-for-non-profits",
      source: "Miro help center",
      keys: "whiteboard boards",
    },
    {
      id: "otter",
      n: "24",
      job: "meetings",
      read: false,
      vendor: "Otter",
      name: "Otter via TechSoup",
      offer: "72% off, year 1",
      summary: "A November field guide, citing TechSoup: 72% off the first year of Business. The renewal price was not published there.",
      misses: ["A second year at the same rate.", "A reason to assume the discount continues."],
      who: "Verified nonprofits buying through TechSoup.",
      steps: ["Open the TechSoup offer, not the public Otter price.", "Write down year two before you move the notes."],
      href: "https://help.otter.ai/hc/en-us/articles/15871360236951-Otter-x-TechSoup-Nonprofit-discount",
      source: "Otter help center",
      keys: "transcription meetings techsoup",
    },
    {
      id: "fireflies",
      n: "25",
      job: "meetings",
      read: false,
      vendor: "Fireflies",
      name: "Fireflies",
      offer: "10% off",
      summary: "A November field guide: 10% off Pro, Business, and Enterprise. Recording and storage limits stay.",
      misses: ["A large discount. Ten percent is the whole offer.", "A waiver of plan limits."],
      who: "Nonprofits and NGOs, requested with an organizational email.",
      steps: ["Compare it with one other recorder.", "Do not buy both."],
      href: "https://guide.fireflies.ai/articles/8062778578-learn-about-discounts-on-the-fireflies-pricing-plan",
      source: "Fireflies guide",
      keys: "meetings notes transcription",
    },
    {
      id: "make",
      n: "26",
      job: "automate",
      read: false,
      vendor: "Make",
      name: "Make NGO program",
      offer: "12 months",
      summary: "A November field guide: 12 months of Pro and 40,000 operations a month, if Make selects you. Not an automatic approval.",
      misses: ["A guaranteed acceptance.", "Free use of outside AI models.", "Month 13."],
      who: "Registered, nonpartisan, cause-based organizations selected for the program.",
      steps: ["Apply.", "Name an owner. A free seat with no owner is shelfware."],
      href: "https://www.make.com/en/nonprofits",
      source: "Make for nonprofits",
      keys: "integromat automation ngo operations",
    },
    {
      id: "zapier",
      n: "27",
      job: "automate",
      read: false,
      vendor: "Zapier",
      name: "Zapier",
      offer: "15% off",
      summary: "A November field guide: 15% off the plan. Pay-per-task charges, including many AI steps, were excluded.",
      misses: ["A discount on pay-per-task AI.", "A discount on outside API charges."],
      who: "Organizations with recognized nonprofit status.",
      steps: ["Apply before you pick a plan.", "Read how AI steps are billed."],
      href: "https://zapier.com/non-profits",
      source: "Zapier for non-profits",
      keys: "automation zaps tasks",
    },
    {
      id: "salesforce",
      n: "28",
      job: "audience",
      read: false,
      vendor: "Salesforce",
      name: "Power of Us",
      offer: "Licenses",
      summary: "A November field guide: 10 donated Nonprofit Cloud Core licenses after Power of Us approval, plus reported credits that are not unlimited AI. Implementation is not donated.",
      misses: ["A migration.", "Unlimited or automatically renewing AI credits."],
      who: "Qualifying nonprofits approved for Power of Us.",
      steps: ["Confirm the current license count.", "Do not start a migration without someone who will own it."],
      href: "https://www.salesforce.org/",
      source: "Salesforce.org",
      keys: "crm nonprofit cloud power of us",
    },
    {
      id: "hubspot",
      n: "29",
      job: "audience",
      read: false,
      vendor: "HubSpot",
      name: "HubSpot",
      offer: "40% off",
      summary: "A November field guide: 40% off new Professional and Enterprise products on an annual contract. Starter and existing subscriptions were excluded. Regions were limited.",
      misses: ["Starter.", "A discount on a subscription you already pay for.", "A small bill. Forty percent off a large plan can still be the wrong purchase."],
      who: "New customers registered as nonprofits in the regions HubSpot lists. Confirm the map.",
      steps: ["Price the post-discount bill, including onboarding, against a year of budget."],
      href: "https://www.hubspot.com/nonprofits",
      source: "HubSpot for nonprofits",
      keys: "crm marketing",
    },
    {
      id: "mailchimp",
      n: "30",
      job: "audience",
      read: false,
      vendor: "Mailchimp",
      name: "Mailchimp",
      offer: "15% off",
      summary: "A November field guide: 15% off eligible marketing plans, and only if you ask before you buy.",
      misses: ["A retroactive credit.", "An AI grant. This is a marketing discount."],
      who: "Verified nonprofits and charities.",
      steps: ["Send the paperwork to billing first.", "Do not buy and then ask."],
      href: "https://mailchimp.com/help/about-nonprofit-discount/",
      source: "Mailchimp help",
      keys: "email marketing",
    },
    {
      id: "buffer",
      n: "31",
      job: "audience",
      read: false,
      vendor: "Buffer",
      name: "Buffer",
      offer: "50% off",
      summary: "A November field guide: 50% off paid plans. Channel limits and AI limits stay on the plan.",
      misses: ["A waiver of those caps."],
      who: "Organizations that can show nonprofit or charitable status.",
      steps: ["Confirm the discount is on the account before you connect every channel."],
      href: "https://buffer.com/nonprofits",
      source: "Buffer for nonprofits",
      keys: "social scheduling",
    },
    {
      id: "hootsuite",
      n: "32",
      job: "audience",
      read: false,
      vendor: "Hootsuite",
      name: "HootGiving",
      offer: "Up to 60% off",
      summary: "A November field guide: a nonprofit quote up to 60% off. The quote can be lower, and it may not cover every product.",
      misses: ["A guaranteed 60% on the product you want."],
      who: "Eligible nonprofits.",
      steps: ["Request the current quote.", "Compare it with Buffer if scheduling is the only job."],
      href: "https://www.hootsuite.com/about/hootgiving",
      source: "Hootsuite HootGiving",
      keys: "social listening",
    },
    {
      id: "adgrants",
      n: "33",
      job: "audience",
      read: false,
      vendor: "Google",
      name: "Google Ad Grants",
      offer: "Up to $10,000",
      summary: "Not an AI tool. Listed so it stops getting confused with Gemini. A November field guide: up to $10,000 a month in Search ads, in kind, not cash.",
      misses: ["Cash.", "A guaranteed spend.", "Gemini or Workspace."],
      who: "Organizations in Google for Nonprofits whose sites keep the Ad Grants rules.",
      steps: ["Finish Google for Nonprofits first.", "Treat this as advertising operations."],
      href: "https://www.google.com/nonprofits/find-solutions/ad-grants/",
      source: "Google Ad Grants",
      keys: "ads advertising search",
    },
    {
      id: "github",
      n: "34",
      job: "build",
      read: false,
      vendor: "GitHub",
      name: "GitHub for nonprofits",
      offer: "Team free",
      summary: "A November field guide: free GitHub Team, or 25% off Enterprise Cloud, on an organization account. Copilot is excluded from the subsidy.",
      misses: ["GitHub Copilot.", "A discount on a personal account."],
      who: "Eligible nonprofit organizations.",
      steps: ["Verify an organization, not a person.", "Budget Copilot separately, or do not budget it."],
      href: "https://github.com/nonprofit",
      source: "GitHub for nonprofits",
      keys: "copilot excluded team enterprise",
    },
    {
      id: "azure",
      n: "35",
      job: "build",
      read: false,
      vendor: "Microsoft",
      name: "Azure credits",
      offer: "$2,000 a year",
      summary: "A November field guide: $2,000 in annual Azure credits for approved nonprofits. Not a blank check for AI services, and it expires.",
      misses: ["Unlimited model use.", "A credit that applies itself."],
      who: "Approved eligible nonprofits.",
      steps: ["Activate the grant.", "Check which services the credit covers."],
      href: "https://learn.microsoft.com/en-us/industry/nonprofit/microsoft-for-nonprofits/claim-activate-nonprofit-azure-grant",
      source: "Microsoft Learn",
      keys: "cloud credits azure",
    },
    {
      id: "aws",
      n: "36",
      job: "build",
      read: false,
      vendor: "Amazon Web Services",
      name: "AWS credits via TechSoup",
      offer: "Credits, with a fee",
      summary: "A November field guide: TechSoup tiers of $1,000, $2,000, or $5,000 in credits, with fees of $95, $190, or $475 depending on budget. Credits last 12 months. A separate TechAction path was listed up to $5,000.",
      misses: ["A fee-free grant at those tiers.", "Every AWS service."],
      who: "Eligible nonprofits. Local partner terms can differ.",
      steps: ["Decide whether the fee is worth the credit.", "Confirm the services you will run are eligible."],
      href: "https://aws.amazon.com/government-education/nonprofits/nonprofit-credit-program/",
      source: "AWS nonprofit credit program",
      keys: "amazon cloud credits techsoup",
    },
    {
      id: "gcloud",
      n: "37",
      job: "build",
      read: false,
      vendor: "Google Cloud",
      name: "Research credits",
      offer: "Up to $5,000",
      summary: "A November field guide: an application for $5,000 in research credits. Not a benefit of Google for Nonprofits.",
      misses: ["An automatic grant for every charity.", "Gmail."],
      who: "Eligible researchers, under the research program's own rules.",
      steps: ["Do not apply for this when what you wanted was Workspace."],
      href: "https://cloud.google.com/edu/researchers",
      source: "Google Cloud for researchers",
      keys: "research credits gcp",
    },
    {
      id: "claude-science",
      n: "38",
      job: "assistant",
      read: false,
      vendor: "Anthropic",
      name: "Claude Team for Scientists",
      offer: "12 months",
      summary: "A November field guide: free Standard seats, or Premium at $15, for 12 months, for qualifying research groups. Not the general nonprofit discount.",
      misses: ["An automatic benefit for every charity.", "A guarantee the award continues."],
      who: "Qualifying scientists at universities and nonprofit research institutions.",
      steps: ["Read the scientists plan before you apply under the general nonprofit rate."],
      href: "https://support.claude.com/en/articles/16634237-claude-team-plan-for-scientists",
      source: "Anthropic support",
      keys: "research science university",
    },
  ];

  const state = { job: "all" };

  function el(tag, props, kids) {
    const node = document.createElement(tag);
    if (props) {
      Object.keys(props).forEach(function (key) {
        const value = props[key];
        if (value == null || value === false) return;
        if (key === "class") node.className = value;
        else node.setAttribute(key, String(value));
      });
    }
    const list = kids == null ? [] : Array.isArray(kids) ? kids : [kids];
    list.forEach(function (kid) {
      if (kid == null || kid === false) return;
      node.append(kid instanceof Node ? kid : document.createTextNode(String(kid)));
    });
    return node;
  }

  function money(cents) {
    const sign = cents < 0 ? "-" : "";
    const abs = Math.abs(Math.round(cents));
    const dollars = Math.floor(abs / 100);
    const rem = abs % 100;
    const body = rem === 0
      ? dollars.toLocaleString("en-US")
      : dollars.toLocaleString("en-US") + "." + String(rem).padStart(2, "0");
    return sign + "$" + body;
  }

  function readCfg() {
    const data = new FormData(document.getElementById("pricecfg"));
    return {
      seats: Number(data.get("seats")) || 10,
      assistant: data.get("assistant") || "claude",
      lmic: data.get("lmic") === "on",
      office: data.get("office") || "basic",
      copilot: data.get("copilot") === "on",
      workspace: data.get("workspace") || "free",
      canva: data.get("canva") === "on",
    };
  }

  function priceYear(cfg) {
    const n = cfg.seats;
    const lines = [];
    const notes = [];
    const feet = [];
    let list = 0;
    let hasList = false;

    function add(label, detail, yearCents, listCents) {
      lines.push({ label: label, detail: detail, year: yearCents });
      if (listCents != null) {
        list += listCents;
        hasList = true;
      }
    }

    if (cfg.workspace === "free") {
      add("Google Workspace nonprofit edition", n + " users, if approved", 0, null);
    } else if (cfg.workspace === "standard") {
      add("Workspace Business Standard", n + " users at $3.50, one-year rate", 350 * n * 12, null);
      feet.push("Standard uses the one-year rate of $3.50. Paying monthly is $4.20.");
    } else if (cfg.workspace === "plus") {
      add("Workspace Business Plus", n + " users at $6.16, one-year rate", 616 * n * 12, null);
      feet.push("Plus is $6.16 a user on a one-year commitment, or $7.40 billed monthly. Both were on Google's page on 1 Dec 2026. This total uses the annual rate.");
    }

    if (cfg.office === "basic") {
      add("Microsoft 365 Business Basic", "Up to 300 users, includes Copilot Chat", 0, null);
    } else if (cfg.office === "premium") {
      add("Microsoft 365 Business Premium", n + " users at $5.50, paid yearly", 550 * n * 12, null);
    }

    if ((cfg.workspace === "standard" || cfg.workspace === "plus") && cfg.office === "premium") {
      notes.push("You are paying for Google and for Microsoft. Most small staffs should keep one paid suite.");
    }

    if (cfg.copilot) {
      if (cfg.office === "none") {
        notes.push("Copilot at $25.50 is an add-on. Turn on a Microsoft 365 plan first.");
      } else {
        add("Microsoft 365 Copilot", n + " users at $25.50. Chat is already in Basic.", 2550 * n * 12, 3000 * n * 12);
        feet.push("Copilot's $30 comparison is the commercial list. Microsoft's page prints $25.50.");
      }
    }

    const claudeOn = cfg.assistant === "claude" || cfg.assistant === "both";
    const chatOn = cfg.assistant === "chatgpt" || cfg.assistant === "both";
    if (claudeOn) {
      const rate = cfg.lmic ? 3 : 8;
      add("Claude Team", n + " seats at $" + rate + ". Includes Claude Code.", rate * 100 * n * 12, 20 * 100 * n * 12);
      feet.push(cfg.lmic
        ? "The $3 rate is Anthropic's price for low- or middle-income countries. The $20 comparison is the published Team annual list, not a number on the nonprofit page."
        : "Claude's $20 comparison is the published Team annual list. The nonprofit page prints $8, and $3 for qualifying countries.");
    }
    if (chatOn) {
      add("ChatGPT Business", n + " Standard seats at $8, billed annually.", 8 * 100 * n * 12, 20 * 100 * n * 12);
      feet.push("ChatGPT's $20 comparison is the published Business annual list. OpenAI's nonprofit page prints $8 and $10.");
    }
    if (cfg.assistant === "both") {
      notes.push("Both assistants are on. The order at the top of this page says not in the first month.");
    }
    if (cfg.lmic && !claudeOn) {
      notes.push("The $3 rate only changes Claude. Claude is not in this stack.");
    }

    if (cfg.canva) {
      add("Canva nonprofit team", n >= 50 ? "50 people is the free cap" : "One team, up to 50, if approved", 0, null);
      if (n >= 50) notes.push("Canva's free team stops at 50. Additional seats were 50% off Canva's then-current price on 1 Dec 2026. That price is not in this total.");
    }

    let year = 0;
    lines.forEach(function (line) { year += line.year; });
    return { lines: lines, notes: notes, feet: feet, year: year, list: hasList ? list : null, seats: n };
  }

  function renderInvoice() {
    const result = priceYear(readCfg());
    const root = document.getElementById("invoice");
    root.replaceChildren();
    root.append(el("p", { class: "inv-k" }, "For the year"));
    root.append(el("p", { class: "inv-total", id: "inv-total" }, money(result.year)));
    root.append(el("p", { class: "inv-sub" }, result.seats + " people. Annual billing where the vendor sells it. Before tax."));
    const table = el("table");
    result.lines.forEach(function (line) {
      table.append(el("tr", null, [
        el("td", null, [line.label, el("span", null, line.detail)]),
        el("td", null, money(line.year)),
      ]));
    });
    root.append(table);
    if (result.year === 0) {
      root.append(el("p", { class: "inv-sub" }, "This stack is donated, if they approve you. Budget the time to apply."));
    }
    if (result.list != null) {
      root.append(el("p", { class: "inv-foot" }, "Against published list rates, where we have one: " + money(result.list) + ". Difference " + money(result.list - result.year) + "."));
    }
    if (result.notes.length) {
      root.append(el("ul", { class: "inv-notes" }, result.notes.map(function (note) { return el("li", null, note); })));
    }
    if (result.feet.length) {
      root.append(el("p", { class: "inv-foot" }, result.feet.join(" ")));
    }
  }

  function visible() {
    const q = document.getElementById("q").value.trim().toLowerCase();
    return PROGRAMS.filter(function (item) {
      if (state.job === "check" && item.read) return false;
      if (state.job !== "all" && state.job !== "check" && item.job !== state.job) return false;
      if (!q) return true;
      const hay = [item.vendor, item.name, item.offer, item.summary, item.who, item.keys]
        .concat(item.misses, item.steps)
        .join(" ")
        .toLowerCase();
      return hay.indexOf(q) !== -1;
    });
  }

  function renderIndex() {
    const list = visible();
    const total = PROGRAMS.length;
    const count = document.getElementById("count");
    count.textContent = list.length === total
      ? total + " programs"
      : list.length + " of " + total;
    const root = document.getElementById("index-body");
    const empty = document.getElementById("empty");
    root.replaceChildren();
    empty.hidden = list.length !== 0;
    list.forEach(function (item) {
      const marks = el("span", { class: "emarks" });
      marks.append(el("span", { class: item.read ? "mark read" : "mark prior" }, item.read ? "1 Dec" : "Prior"));
      if (item.start) marks.append(el("span", { class: "mark start" }, "Start"));
      const btn = el("button", { class: "rowbtn", type: "button", "aria-expanded": "false", "aria-controls": item.id + "-d" }, [
        el("span", { class: "num" }, item.n),
        el("span", { class: "ename" }, [item.name, el("small", null, item.vendor)]),
        el("span", { class: "eoffer" }, item.offer),
        marks,
      ]);
      const detail = el("div", { class: "detail", id: item.id + "-d", hidden: "hidden" }, [
        el("div", null, [
          el("p", { class: "k" }, "The offer"),
          el("p", null, item.summary),
          el("p", { class: "k" }, "Not included"),
          el("ul", null, item.misses.map(function (miss) { return el("li", null, miss); })),
        ]),
        el("div", null, [
          el("p", { class: "k" }, "Who"),
          el("p", null, item.who),
          el("p", { class: "k" }, "Claim"),
          el("ul", null, item.steps.map(function (step) { return el("li", null, step); })),
          el("p", { class: "src" }, el("a", { href: item.href, target: "_blank", rel: "noopener noreferrer" }, item.source)),
        ]),
      ]);
      btn.addEventListener("click", function () {
        const open = detail.hasAttribute("hidden");
        if (open) detail.removeAttribute("hidden");
        else detail.setAttribute("hidden", "");
        btn.setAttribute("aria-expanded", open ? "true" : "false");
      });
      root.append(el("article", { class: "entry", id: item.id }, [btn, detail]));
    });
  }

  function init() {
    document.getElementById("pricecfg").addEventListener("change", renderInvoice);
    document.getElementById("pricecfg").addEventListener("submit", function (event) { event.preventDefault(); });
    document.getElementById("q").addEventListener("input", renderIndex);
    document.getElementById("filters").addEventListener("click", function (event) {
      const btn = event.target.closest("button");
      if (!btn) return;
      state.job = btn.getAttribute("data-job");
      document.querySelectorAll("#filters button").forEach(function (other) {
        other.classList.toggle("on", other === btn);
      });
      renderIndex();
    });
    document.addEventListener("keydown", function (event) {
      const tag = document.activeElement && document.activeElement.tagName;
      if (event.key === "/" && tag !== "INPUT" && tag !== "TEXTAREA" && tag !== "SELECT") {
        event.preventDefault();
        document.getElementById("q").focus();
      }
    });
    renderInvoice();
    renderIndex();
    const hash = location.hash.replace("#", "");
    const target = hash && document.getElementById(hash);
    if (target && target.classList.contains("entry")) {
      const btn = target.querySelector("button");
      if (btn) btn.click();
    }
  }

  init();
})();
