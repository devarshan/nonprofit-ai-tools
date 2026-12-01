/* Nonprofit AI prices.
   read: vendor page open on 1 Dec 2026.
   prior: 25 Nov 2026 field guide, not reopened for this edition.
*/
(function () {
  const PROGRAMS = [
    {
      id: "gworkspace",
      n: "01",
      job: "office",
      read: true,
      vendor: "Google",
      name: "Workspace for Nonprofits",
      offer: "$0",
      summary: "Google lists the nonprofit edition at $0, capped at 2,000 users. Their nonprofit help page (answer 18865828), which I had open on 1 December 2026, says it includes the Gemini app, Gemini Notebook, and AppSheet Core.",
      misses: [
        "Gemini inside Docs, Gmail, and Meet. The help article names the app and the notebook. It does not name every in-app feature.",
        "Government, healthcare, and education institutions. A charitable arm of one of those can still qualify.",
      ],
      who: "Organizations accepted into Google for Nonprofits. Verification goes through Goodstack.",
      steps: [
        "Apply for Google for Nonprofits.",
        "Turn on the $0 edition after you are in.",
        "Before you tell staff that Gemini is in their Docs, check a document. The help article does not promise that.",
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
      vendor: "Microsoft",
      name: "Microsoft 365 Business Basic",
      offer: "$0 up to 300",
      summary: "Free for up to 300 users. Web and mobile Office, Teams, 1 TB, and Copilot Chat. The desktop apps are not in this grant.",
      misses: [
        "Desktop Word, Excel, and PowerPoint.",
        "Copilot inside the Office apps. That add-on is $25.50 a user, paid yearly.",
      ],
      who: "Nonprofits Microsoft has validated. Read their rule on volunteers before you assign those seats.",
      steps: [
        "Validate the organization with Microsoft Nonprofits.",
        "Claim Business Basic.",
        "Have people use Copilot Chat on real work before anyone asks for the add-on.",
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
      vendor: "Anthropic",
      name: "Claude Team",
      offer: "$8, or $3",
      summary: "Eight dollars a seat a month. Three dollars if the organization is based in a low- or middle-income country on Anthropic's list. The plan includes Claude and Claude Code, and it requires at least two seats.",
      misses: [
        "Pooled API credits. A seat plan is not an API grant.",
        "A seat ceiling printed on the page I read. A November field guide says 150, then Enterprise. I did not see that number on 1 December.",
      ],
      who: "Eligible nonprofits, verified with Goodstack. Two seats minimum.",
      steps: [
        "Check the country list before you tell anyone the price is $8.",
        "Verify with Goodstack.",
        "Leave ChatGPT off the first invoice unless people will actually use both.",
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
      vendor: "OpenAI",
      name: "ChatGPT Business",
      offer: "$8 Standard",
      summary: "Standard seats are $8 a user a month billed annually, or $10 billed monthly, after Goodstack verification. The discount is applied at checkout. Premium seats are not discounted.",
      misses: [
        "Premium seats.",
        "ChatGPT Plus, ChatGPT Pro, and the API.",
        "A healthcare BAA on Business. That conversation is Enterprise.",
      ],
      who: "Eligible nonprofits in a supported country. Business is a team plan, so the minimum is two seats.",
      steps: [
        "Verify with Goodstack.",
        "Start ChatGPT Business, not a personal Plus subscription.",
        "Look at the checkout. It should say $8 on Standard seats before you tell the board.",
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
      vendor: "Canva",
      name: "Canva for Nonprofits",
      offer: "$0, 50 people",
      summary: "One team, up to 50 people, with Pro features, including the AI assistant. Seats past 50 are 50% off Enterprise. There is not a second free team.",
      misses: [
        "Another free team.",
        "Unlimited AI use. The allowances are still there.",
        "Every nonprofit. Canva turns away some foundations, schools, and political organizations.",
      ],
      who: "Registered nonprofits, NGOs, and social-impact organizations that pass Canva's review.",
      steps: [
        "Apply from a Canva account.",
        "Put the people who actually publish on that one team.",
        "Talk about Enterprise after you have counted past 50, not before.",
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
      summary: "Business Standard is $3.50 a user a month on a one-year commitment, or $4.20 billed monthly. Business Plus is $7.40 billed monthly. I did not copy a separate one-year Plus price. Both plans sit under the same 2,000-user nonprofit cap as the free edition.",
      misses: [
        "A reason to pay for this and for Microsoft out of habit. Most small staffs need one paid office suite.",
        "A single annual price for Plus. This pass has the $7.40 monthly rate.",
      ],
      who: "Same Google for Nonprofits eligibility as the free edition.",
      steps: [
        "Name the thing the free edition will not do before you sign a year of Standard.",
        "Compare Standard and Plus on Google's own table, not on a roundup.",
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
      summary: "Desktop apps, Copilot Chat, and the security features, at $5.50 a user a month paid yearly. The Copilot add-on is still $25.50 on top of that.",
      misses: [
        "The Copilot add-on. It is not bundled into the $5.50.",
        "A reason to buy Premium when Basic already covers the work.",
      ],
      who: "Eligible nonprofits that need the desktop apps or the stronger security tools.",
      steps: [
        "Price Basic at $0 first.",
        "Move up for a feature you can name.",
      ],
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
      summary: "E3 is $9.75 a user a month, paid yearly, on Microsoft's nonprofit page. Copilot Chat is included. The Copilot add-on is not. For a small staff, Business Premium is the nearer step up from Basic.",
      misses: [
        "The $25.50 Copilot add-on.",
        "A sensible default for a ten-person shop.",
      ],
      who: "Eligible nonprofits that already know they need E3.",
      steps: ["Read it next to Business Premium before you commit the year."],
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
      summary: "The add-on that puts Copilot inside Word, Excel, Outlook, and Teams. $25.50 a user a month, paid yearly. It needs a qualifying Microsoft 365 license underneath it. Copilot Chat, which Business Basic already includes, is not this product.",
      misses: [
        "Copilot Chat.",
        "A grant that stands on its own. No base license, no add-on.",
        "Metered agents. Those can cost more.",
      ],
      who: "People who already sit on a qualifying plan and spend the day in the Office apps.",
      steps: [
        "Use Copilot Chat first.",
        "Confirm the base license qualifies.",
        "Budget $25.50. Do not budget zero.",
      ],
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
      summary: "Enterprise is on the nonprofit page. I did not find a printed percent on 1 December. Do not borrow 75% from a roundup and attach it to Claude.",
      misses: ["A rate you can check out yourself."],
      who: "Nonprofits that have outgrown Team.",
      steps: ["Ask for the rate in writing, and ask what happens to API use."],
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
      summary: "Larger nonprofits can ask sales for up to 75% off Enterprise. That sentence is on OpenAI's nonprofit page. It is not the $8 Business checkout, and there is no published price per seat.",
      misses: [
        "A per-seat rate you can multiply.",
        "The Business Standard discount. Different plan.",
      ],
      who: "Larger nonprofits that are ready for an enterprise deployment.",
      steps: ["Verify eligibility, then talk to sales. The $8 rate will not be the answer."],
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
      summary: "Twenty-five percent off Enterprise Pro and Enterprise Max, for eligible nonprofits, for schools that are not already in the student program, and for government. The page prints a percent, not a seat price. Consumer Pro is marked as having no nonprofit discount.",
      misses: [
        "A dollar figure. Get one in the reply before you compare it with Claude or ChatGPT.",
        "Any discount on consumer Pro. Do not invent a $30 rate.",
      ],
      who: "Eligible organizations applying with an organizational email.",
      steps: ["Use the discount request on the plan page, then wait for the dollar rate."],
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
      summary: "Up to 50 Express Premium licenses at no charge. Up to 10 Acrobat Pro licenses at a discount, described as one-year subscriptions. Creative Cloud Pro is discounted through TechSoup, and the FAQ does not cap how many of those you can buy.",
      misses: [
        "Unrestricted Firefly credits, and Acrobat AI Assistant. Do not assume either one is in the grant.",
        "Donated Creative Cloud. It is discounted, not given.",
      ],
      who: "Eligible nonprofit staff. Beneficiaries, donors, and members are out. Adobe also lists private foundations and many healthcare, government, and education entities.",
      steps: [
        "Request Express separately from Creative Cloud.",
        "Ask whether Firefly credits are included, and for how long.",
        "Buy Creative Cloud through TechSoup.",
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
      summary: "Hobbyist features at $8 an editor a month billed annually, or $12 if you pay monthly. Three editor seats on a Drive. This is not the Business plan, and media minutes and AI credits still run out.",
      misses: [
        "A fourth editor at this rate.",
        "Business or Enterprise limits.",
      ],
      who: "Qualifying 501(c)(3) nonprofits. Students, teachers, and academic staff are on the same price, which is a different door.",
      steps: [
        "Apply with an organizational email.",
        "Count editors. People who only watch a cut do not need one of the three seats.",
      ],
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
      summary: "The Impact page asks nonprofits to apply for free access, with the emphasis on education, healthcare, and culture. On 1 December it did not restate a 12-month Pro grant. A November field guide described that term. The current page does not.",
      misses: [
        "A duration you can type into a budget from the page as it stood on 1 December.",
        "An automatic yes.",
      ],
      who: "Nonprofits, and, through other doors, people with voice loss, clinicians, students, and museums. Read which door you are using.",
      steps: ["Apply as a nonprofit, then ask which tier you received and when it ends before you plan a year of audio on it."],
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
      summary: "Half off the Business plan, for up to three workspaces. The page does not say whether AI use sits inside that price or gets metered on top. Other Notion plans are not included in the discount.",
      misses: [
        "A discount on Plus, or on whatever the plan is called when you are not on Business.",
        "A clear sentence that Notion AI is included.",
      ],
      who: "Civil society organizations that can document nonprofit status.",
      steps: [
        "Apply with the workspace ID.",
        "Ask about AI before you turn it on for the whole staff.",
      ],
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
      summary: "Pro is free for workspaces of 250 members or fewer, and 85% off above that. Business+ is 85% off at any size. Whether Slack AI is included still depends on the plan you land on.",
      misses: [
        "A promise that every AI feature is inside the free Pro grant.",
        "Eligibility, if you are government, a school, a hospital or health plan, many religious organizations, a political organization, or a private foundation. The list is specific.",
      ],
      who: "Workspaces that pass Slack's list. Read the exclusions before the application, not after.",
      steps: [
        "Read who qualifies.",
        "Decide whether the AI you want is on Pro or only on Business+.",
      ],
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
      summary: "Half of the $24 monthly Team rate, so $12 a user a month, $144 a year. The annual-plan discount does not stack on top of the nonprofit price. Airtable AI, also called Omni, cannot be added to this plan. The help article says so.",
      misses: [
        "Omni. If you wanted Airtable for the AI, this discount does not get you there.",
        "Healthcare, religious, government, political, and private-foundation accounts, when those exclusions apply to you.",
      ],
      who: "Qualifying nonprofits and accredited educational organizations.",
      steps: ["Apply from an existing Airtable account. If the reason was Omni, stop here."],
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
      summary: "On 1 December the Zoom Cares page said nonprofit discounts run through TechSoup. It did not restate the 50 percent figure that was in circulation in November. I would not budget 50 percent off this page.",
      misses: [
        "A percent, on the Cares page, as it stood that day.",
        "A promise that AI Companion is inside whatever TechSoup is discounting.",
      ],
      who: "Nonprofits buying through TechSoup. Confirm eligibility there, not on an old roundup.",
      steps: ["Open the TechSoup offer and ask whether AI Companion is in the discounted product or billed next to it."],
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
      summary: "A November field guide describes Teamwork Collection and Loom, including a Business+AI tier, as donated for up to 25 users. I did not reopen the Atlassian page for this edition.",
      misses: [
        "User 26, at this rate.",
        "Government and political organizations.",
      ],
      who: "Eligible nonprofits and social enterprises that are non-governmental and non-political. Goodstack verifies them.",
      steps: ["Read the Atlassian page again before you move Jira. Count users against 25."],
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
      summary: "Ten free Pro seats, 70% off any seats after that, and 33% off eligible Enterprise and the AI they advertise. The Enterprise discount had a 25-seat minimum.",
      misses: [
        "Free, unlimited AI credits.",
        "An Enterprise purchase below 25 seats at that discount.",
      ],
      who: "Nonprofits with valid charitable status. Exclusions apply.",
      steps: ["Check the current seat grant on monday's page, and get the AI credit number in the quote."],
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
      summary: "Starter and Advanced were half off. Enterprise did not have a printed rate. Hospitals are excluded.",
      misses: [
        "A printed Enterprise price.",
        "Eligibility for hospitals and hospital auxiliaries.",
      ],
      who: "Qualifying registered nonprofits and public libraries.",
      steps: ["Apply before you pay, and ask which AI features sit on the discounted plan."],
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
      summary: "Eligible paid plans were 30% off. It does not reach back to a plan you already paid for, and the AI allowance stays the one the plan already had.",
      misses: [
        "A refund on a plan you already paid.",
        "A separate pool of free AI credits.",
      ],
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
      summary: "TechSoup had Business at 72% off for the first year. Nobody published the renewal price.",
      misses: [
        "Year two at the same rate.",
        "Any reason to assume the discount continues.",
      ],
      who: "Verified nonprofits buying through TechSoup.",
      steps: ["Open the TechSoup offer, not the public Otter price, and write down year two before you move the notes."],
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
      summary: "Pro, Business, and Enterprise were 10% off. Recording and storage limits stay. There is no larger discount hiding behind that.",
      misses: [
        "A large discount.",
        "A waiver of the plan limits.",
      ],
      who: "Nonprofits and NGOs. The request uses an organizational email.",
      steps: ["Compare it with one other recorder. Buying both is how a small staff wastes a renewal."],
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
      summary: "If Make selects you, the offer was 12 months of Pro and 40,000 operations a month. Acceptance is not automatic, and month 13 is not described.",
      misses: [
        "A guaranteed acceptance.",
        "Free use of outside AI models.",
        "Anything past the twelfth month.",
      ],
      who: "Registered, nonpartisan, cause-based organizations that Make selects.",
      steps: ["Apply, and name a person who will own it. A free seat with no owner is shelfware."],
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
      summary: "The plan itself was 15% off. Pay-per-task charges were not, including many AI steps, and neither were outside API charges.",
      misses: [
        "A discount on pay-per-task AI.",
        "A discount on outside APIs.",
      ],
      who: "Organizations with recognized nonprofit status.",
      steps: ["Apply before you pick a plan, and read how AI steps are billed. That line is often the real cost."],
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
      summary: "After Power of Us approval, 10 Nonprofit Cloud Core licenses were donated, plus credits that are not unlimited AI. Nobody donates the implementation.",
      misses: [
        "Someone to move you onto it. The licenses do not include a migration.",
        "Unlimited AI credits, or credits that renew on their own.",
      ],
      who: "Qualifying nonprofits approved for Power of Us.",
      steps: ["Confirm the current license count. Do not start a migration without a person who will own it after the consultant leaves."],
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
      summary: "New Professional and Enterprise products were 40% off on an annual contract. Starter was excluded, anything you already pay for was excluded, and the regions were limited. Forty percent off a large plan can still be the wrong bill.",
      misses: [
        "Starter.",
        "A subscription you already pay for.",
        "A small bill, automatically.",
      ],
      who: "New customers registered as nonprofits, in the regions HubSpot lists. Check the map.",
      steps: ["Price the bill after the discount, including onboarding, against a year of actual budget."],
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
      summary: "Eligible marketing plans were 15% off, and only if you ask before you buy. This is a mail discount. It is not an AI grant.",
      misses: [
        "A credit after you have already paid.",
        "Any AI allowance hiding inside the 15%.",
      ],
      who: "Verified nonprofits and charities.",
      steps: ["Send the paperwork to billing first. Buying and then asking does not work, on this reading."],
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
      summary: "Paid plans were half off. The channel cap and the AI cap stay where the plan put them.",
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
      summary: "A nonprofit quote of up to 60% off. The quote can come back lower, and it may not cover the product you wanted.",
      misses: ["A guaranteed 60% on a specific product."],
      who: "Eligible nonprofits.",
      steps: ["Request the current quote. If all you need is scheduling, compare it with Buffer."],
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
      summary: "This is not an AI tool. It is here so it stops getting confused with Gemini. The November guide has up to $10,000 a month in Search ads, in kind, not cash.",
      misses: [
        "Cash.",
        "A guarantee you will spend the full amount.",
        "Gemini, or Workspace.",
      ],
      who: "Organizations in Google for Nonprofits whose sites keep the Ad Grants rules.",
      steps: ["Finish Google for Nonprofits first. Treat this as advertising work, with someone who will look at the account."],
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
      summary: "GitHub Team was free, and Enterprise Cloud was 25% off, on an organization account. Copilot is not in the subsidy. A personal account does not qualify.",
      misses: [
        "GitHub Copilot.",
        "A discount on a personal login.",
      ],
      who: "Eligible nonprofit organizations.",
      steps: ["Verify an organization, not a person. Budget Copilot separately, or do not budget it."],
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
      summary: "Approved nonprofits were offered $2,000 in Azure credits for the year. It does not cover unlimited AI services, and the credit expires.",
      misses: [
        "Unlimited model use.",
        "A credit that applies itself. Someone has to turn the grant on.",
      ],
      who: "Approved eligible nonprofits.",
      steps: ["Activate the grant, then check which services the credit actually covers."],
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
      summary: "TechSoup tiers of $1,000, $2,000, or $5,000 in credits, with fees of $95, $190, or $475 depending on budget. Credits last 12 months. A separate TechAction path was listed up to $5,000. Not every AWS service is covered, and the fee is real.",
      misses: [
        "A fee-free grant at those tiers.",
        "Every AWS service.",
      ],
      who: "Eligible nonprofits. Local partner terms can differ.",
      steps: ["Decide whether the fee is worth the credit, and confirm the services you will run are on the list."],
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
      summary: "Researchers can apply for $5,000 in credits. It does not come with Google for Nonprofits, and it is not Gmail.",
      misses: [
        "An automatic grant for every charity.",
        "The Workspace edition.",
      ],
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
      summary: "Qualifying research groups could get Standard seats free, or Premium at $15, for 12 months. That is a scientists' program. It is not the general nonprofit price, and it does not roll on by itself.",
      misses: [
        "A benefit that arrives with every charity.",
        "A second year.",
      ],
      who: "Qualifying scientists at universities and nonprofit research institutions.",
      steps: ["Read the scientists plan before you apply under the general nonprofit rate and wonder why the price is different."],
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
      add("Google Workspace, nonprofit edition", n + " users, if Google approves you", 0, null);
    } else if (cfg.workspace === "standard") {
      add("Workspace Business Standard", n + " users at $3.50, the one-year rate", 350 * n * 12, null);
      feet.push("Standard uses the one-year rate of $3.50. Paying monthly is $4.20.");
    } else if (cfg.workspace === "plus") {
      add("Workspace Business Plus", n + " users at $7.40 a month, times 12", 740 * n * 12, null);
      feet.push("Plus is $7.40 a user billed monthly, which is the rate I wrote down on 1 December 2026. I did not copy a separate one-year Plus price, so this line is $7.40 times 12. A yearly commitment could cost less.");
    }

    if (cfg.office === "basic") {
      add("Microsoft 365 Business Basic", "Up to 300 users, includes Copilot Chat", 0, null);
    } else if (cfg.office === "premium") {
      add("Microsoft 365 Business Premium", n + " users at $5.50, paid yearly", 550 * n * 12, null);
    }

    if ((cfg.workspace === "standard" || cfg.workspace === "plus") && cfg.office === "premium") {
      notes.push("This total pays for Google Workspace and for Microsoft 365. A small staff usually needs one paid office suite.");
    }

    if (cfg.copilot) {
      if (cfg.office === "none") {
        notes.push("Copilot at $25.50 is an add-on. It needs a Microsoft 365 plan, and none is selected.");
      } else {
        add("Microsoft 365 Copilot", n + " users at $25.50. Chat is already in Basic.", 2550 * n * 12, 3000 * n * 12);
        feet.push("Copilot's $30 is the commercial list. Microsoft's page prints $25.50.");
      }
    }

    const claudeOn = cfg.assistant === "claude" || cfg.assistant === "both";
    const chatOn = cfg.assistant === "chatgpt" || cfg.assistant === "both";
    if (claudeOn) {
      const rate = cfg.lmic ? 3 : 8;
      add("Claude Team", n + " seats at $" + rate + ". Includes Claude Code.", rate * 100 * n * 12, 20 * 100 * n * 12);
      feet.push(cfg.lmic
        ? "Claude at $3 applies only if Anthropic lists the country. The $20 beside it is the ordinary Team annual price, which the nonprofit page does not print."
        : "Claude's $20 is the ordinary Team annual price. The nonprofit page prints $8, and $3 if the country is on their list.");
    }
    if (chatOn) {
      add("ChatGPT Business", n + " Standard seats at $8, billed annually.", 8 * 100 * n * 12, 20 * 100 * n * 12);
      feet.push("ChatGPT's $20 is the ordinary Business annual price. OpenAI prints $8 if you pay for the year, and $10 if you pay monthly.");
    }
    if (cfg.assistant === "both") {
      notes.push("Claude and ChatGPT are both in this total. I would not put a staff on both in the same month.");
    }
    if (cfg.lmic && !claudeOn) {
      notes.push("The $3 country rate only changes Claude, and Claude is not selected.");
    }

    if (cfg.canva) {
      add("Canva nonprofit team", n >= 50 ? "The free team stops at 50 people" : "One team, up to 50, if Canva approves you", 0, null);
      if (n >= 50) notes.push("Canva's free team stops at 50. On 1 December, seats past that were 50% off Canva's then-current price. That amount is not in this total.");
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
    root.append(el("p", { class: "inv-sub" }, result.seats + " people. The annual price, where they sell one. Before tax."));
    const table = el("table");
    table.append(el("caption", { class: "vh" }, "Lines in the year total"));
    result.lines.forEach(function (line) {
      table.append(el("tr", null, [
        el("td", null, [line.label, el("span", null, line.detail)]),
        el("td", null, money(line.year)),
      ]));
    });
    root.append(table);
    if (result.year === 0) {
      root.append(el("p", { class: "inv-sub" }, "Every line here is $0, and only if the organization is approved. The work is the application."));
    }
    if (result.list != null) {
      root.append(el("p", { class: "inv-foot" }, "Published list price, where I have one: " + money(result.list) + ". This total is " + money(result.list - result.year) + " under that."));
    }
    if (result.notes.length) {
      root.append(el("ul", { class: "inv-notes" }, result.notes.map(function (note) { return el("li", null, note); })));
    }
    if (result.feet.length) {
      root.append(el("ul", { class: "inv-feet" }, result.feet.map(function (foot) { return el("li", null, foot); })));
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
      const btn = el("button", {
        class: "rowbtn",
        type: "button",
        "aria-expanded": "false",
        "aria-controls": item.id + "-d",
      }, [
        el("span", { class: "num" }, item.n),
        el("span", { class: "result" }, [
          el("span", { class: "vendor" }, item.vendor),
          el("span", { class: "ename" }, item.name),
        ]),
        el("span", { class: "offer" }, item.offer),
        el("span", { class: "when" }, item.read ? "1 Dec 2026" : "25 Nov 2026"),
      ]);
      const detail = el("div", { class: "detail", id: item.id + "-d", hidden: "hidden" }, [
        el("div", null, [
          el("h3", null, "What the page says"),
          el("p", null, item.summary),
          item.read ? null : el("p", null, "That figure is from James Graham's field guide, dated 25 November 2026. I did not reopen the vendor page."),
          el("h3", null, "Not included"),
          el("ul", null, item.misses.map(function (miss) { return el("li", null, miss); })),
        ]),
        el("div", null, [
          el("h3", null, "Who they will take"),
          el("p", null, item.who),
          el("h3", null, "How to claim it"),
          el("ul", null, item.steps.map(function (step) { return el("li", null, step); })),
          el("p", { class: "src" }, el("a", { href: item.href, target: "_blank", rel: "noopener noreferrer" }, item.source)),
        ]),
      ]);
      btn.addEventListener("click", function () {
        const open = detail.hasAttribute("hidden");
        if (open) detail.removeAttribute("hidden");
        else detail.setAttribute("hidden", "");
        btn.classList.toggle("open", open);
        btn.setAttribute("aria-expanded", open ? "true" : "false");
      });
      root.append(el("article", { class: "entry", id: item.id }, [btn, detail]));
    });
  }

  function setJob(job) {
    state.job = job;
    document.querySelectorAll("#filters button").forEach(function (other) {
      other.classList.toggle("on", other.getAttribute("data-job") === job);
    });
    const select = document.getElementById("job");
    if (select && select.value !== job) select.value = job;
    renderIndex();
  }

  function init() {
    document.getElementById("pricecfg").addEventListener("change", renderInvoice);
    document.getElementById("pricecfg").addEventListener("submit", function (event) { event.preventDefault(); });
    document.getElementById("q").addEventListener("input", renderIndex);
    document.getElementById("filters").addEventListener("click", function (event) {
      const btn = event.target.closest("button");
      if (!btn) return;
      setJob(btn.getAttribute("data-job"));
    });
    document.getElementById("job").addEventListener("change", function (event) {
      setJob(event.target.value);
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
