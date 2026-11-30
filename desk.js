/* Nonprofit AI desk.
   conf "vendor": read on the provider page, 1 Dec 2026.
   conf "guide": 25 Nov 2026 field guide. Marked confirm. Not re-opened.
*/
(function () {
  const CATS = {
    assistants: "Assistants",
    design: "Design and media",
    meetings: "Meetings",
    teamwork: "Teamwork",
    automation: "Automation",
    fundraising: "Fundraising",
    cloud: "Cloud and code",
  };

  const PROGRAMS = [
    p("gworkspace", "Google", "Workspace for Nonprofits", "assistants", "free", "Donated", "$0", "up to 2,000 users", "Goodstack", "goodstack", null, 0, "vendor",
      "The nonprofit edition is $0 on Google's page, capped at 2,000 users.",
      ["The $0 Workspace edition", "A 2,000-user cap on the nonprofit offers"],
      ["A line, in what this pass captured, that puts Gemini or NotebookLM inside the free edition. A November field guide says they are. Check the plan table.", "Gemini inside every Doc and Gmail. That can require a paid edition."],
      "Organizations accepted into Google for Nonprofits.",
      ["Apply for Google for Nonprofits.", "Activate the $0 edition.", "Read the comparison table before you tell staff Gemini is included."],
      "https://www.google.com/nonprofits/offerings/workspace/", "Google for Nonprofits", "gmail drive meet gemini notebooklm"),
    p("m365-basic", "Microsoft", "Microsoft 365 Business Basic", "assistants", "free", "Donated", "$0", "up to 300 users, with Copilot Chat", "Microsoft", "microsoft", null, 0, "vendor",
      "Free for up to 300 users. Web and mobile Office, Teams, and Copilot Chat. Not the desktop apps.",
      ["Business Basic at no charge up to 300 users", "Copilot Chat included"],
      ["Desktop Word, Excel, and PowerPoint", "The Copilot add-on. That is $25.50, paid yearly."],
      "Eligible nonprofits validated by Microsoft. Read their rule on volunteers before you assign seats.",
      ["Validate with Microsoft Nonprofits.", "Claim Business Basic.", "Use Copilot Chat before anyone asks for the add-on."],
      "https://www.microsoft.com/en-us/nonprofits/offers-for-nonprofits", "Microsoft Nonprofits", "office teams copilot chat"),
    p("claude", "Anthropic", "Claude Team", "assistants", "cut", "$8 or $3", "$8", "per seat / month, or $3 in listed countries", "Goodstack", "goodstack", 2, 8, "vendor",
      "Eight dollars a seat. Three dollars if the organization is in a low- or middle-income country on Anthropic's list. Includes Claude Code. Minimum two seats.",
      ["Claude and Claude Code", "The $3 country rate, when it applies"],
      ["API credits. The seat plan is not an API grant.", "A seat ceiling printed on the page. A November field guide cites 150, then Enterprise."],
      "Eligible nonprofits. Minimum two seats.",
      ["Check the country list before you budget $8.", "Verify with Goodstack.", "Do not also buy ChatGPT in the first month unless people will use both."],
      "https://claude.com/solutions/nonprofits", "Claude for Nonprofits", "anthropic claude code team"),
    p("chatgpt", "OpenAI", "ChatGPT Business", "assistants", "cut", "60% off", "$8", "per Standard seat / month, annual", "Goodstack", "goodstack", 2, 8, "vendor",
      "Standard seats are $8 a month billed annually, or $10 billed monthly, after Goodstack. The discount applies at checkout.",
      ["Standard seats on ChatGPT Business", "The nonprofit rate at checkout"],
      ["Premium seats", "ChatGPT Plus, ChatGPT Pro, and the API", "A healthcare BAA on Business. That is an Enterprise conversation."],
      "Eligible nonprofits in a supported country. Minimum two seats.",
      ["Verify with Goodstack.", "Start ChatGPT Business.", "Confirm Standard seats show $8 before you tell the board."],
      "https://help.openai.com/en/articles/9359041-openai-for-nonprofits", "OpenAI Help Center", "openai chatgpt plus pro api"),
    p("canva", "Canva", "Canva for Nonprofits", "design", "free", "Donated", "$0", "one team, up to 50 people", "Canva", "vendor", null, 0, "vendor",
      "One team of up to 50, with Pro features, including the AI assistant. Further seats are 50% off Enterprise.",
      ["Canva Pro for one team of 50", "50% off Enterprise above that"],
      ["A second free team", "Unlimited AI use", "Every nonprofit. Some foundations, schools, and political organizations are excluded."],
      "Registered nonprofits, NGOs, and social-impact organizations that pass review.",
      ["Apply from a Canva account.", "Put communications on the one team.", "Talk about Enterprise only after 50."],
      "https://www.canva.com/nonprofits/", "Canva Nonprofits", "design pro magic"),
    p("gworkspace-paid", "Google", "Workspace Standard and Plus", "assistants", "cut", "About 75% off", "$3.50", "Standard, per user / month, one-year term", "Goodstack", "goodstack", null, 3.5, "vendor",
      "Business Standard is $3.50 on a one-year commitment, or $4.20 monthly. Business Plus is $7.40 billed monthly. Both sit under the 2,000-user cap.",
      ["Standard at $3.50 on a one-year term", "Plus at $7.40 when billed monthly"],
      ["A reason to pay for this and for Microsoft", "The one-year Plus price as a single captured number. This pass has the monthly rate."],
      "The same Google for Nonprofits eligibility as the free edition.",
      ["Name the gap in the free edition first.", "Compare Standard and Plus on Google's table."],
      "https://www.google.com/nonprofits/offerings/workspace/", "Google for Nonprofits", "business standard plus"),
    p("m365-prem", "Microsoft", "Microsoft 365 Business Premium", "assistants", "cut", "Discounted", "$5.50", "per user / month, paid yearly", "Microsoft", "microsoft", null, 5.5, "vendor",
      "Desktop apps, Copilot Chat, and the security features, at $5.50 paid yearly.",
      ["Desktop, web, and mobile apps", "Copilot Chat at no extra charge"],
      ["The $25.50 Copilot add-on", "A reason to skip Basic if Basic already covers the work"],
      "Eligible nonprofits that need desktop apps or the stronger security stack.",
      ["Price Basic at $0 first.", "Move up only for a feature you can name."],
      "https://www.microsoft.com/en-us/nonprofits/offers-for-nonprofits", "Microsoft Nonprofits", "premium desktop"),
    p("m365-e3", "Microsoft", "Microsoft 365 E3", "assistants", "cut", "Discounted", "$9.75", "per user / month, paid yearly", "Microsoft", "microsoft", null, 9.75, "vendor",
      "E3 at $9.75, paid yearly. Copilot Chat is included. The Copilot add-on is not.",
      ["E3 at the printed nonprofit rate"],
      ["The $25.50 add-on", "A small-shop default. Premium is the closer step."],
      "Eligible nonprofits that already know they need E3.",
      ["Read it against Business Premium before you commit."],
      "https://www.microsoft.com/en-us/nonprofits/offers-for-nonprofits", "Microsoft Nonprofits", "e3"),
    p("m365-copilot", "Microsoft", "Microsoft 365 Copilot", "assistants", "cut", "15% off", "$25.50", "per user / month, paid yearly, add-on", "Microsoft", "microsoft", null, 25.5, "vendor",
      "The add-on inside Word, Excel, Outlook, and Teams. It needs a qualifying Microsoft 365 license.",
      ["Copilot in the Office apps at $25.50"],
      ["Copilot Chat, which Basic already includes", "A standalone grant", "Metered agents, which can cost extra"],
      "Staff who already sit on a qualifying plan.",
      ["Use Copilot Chat first.", "Confirm the base license.", "Budget $25.50, not zero."],
      "https://www.microsoft.com/en-us/nonprofits/offers-for-nonprofits", "Microsoft Nonprofits", "copilot addon word excel"),
    p("claude-ent", "Anthropic", "Claude Enterprise", "assistants", "quote", "Quoted", "Quoted", "through sales", "Anthropic sales", "sales", null, null, "vendor",
      "Enterprise is on the nonprofit page. This pass did not find a printed percent. Do not borrow 75% from a roundup.",
      ["A sales quote"],
      ["A checkout rate"],
      "Nonprofits that have outgrown Team.",
      ["Ask for the rate in writing, including API use."],
      "https://claude.com/solutions/nonprofits", "Claude for Nonprofits", "enterprise anthropic"),
    p("chatgpt-ent", "OpenAI", "ChatGPT Enterprise", "assistants", "quote", "Up to 75% off", "Quoted", "through sales", "OpenAI sales", "sales", null, null, "vendor",
      "Larger nonprofits can ask sales for up to 75% off Enterprise. That is on OpenAI's page. It is not the $8 checkout.",
      ["An enterprise discount up to 75%"],
      ["A published per-seat rate", "The Business Standard discount"],
      "Larger nonprofits ready for that deployment.",
      ["Verify eligibility.", "Talk to sales."],
      "https://help.openai.com/en/articles/9359041-openai-for-nonprofits", "OpenAI Help Center", "openai enterprise"),
    p("perplexity", "Perplexity", "Perplexity Enterprise", "assistants", "cut", "25% off", "25% off", "Enterprise Pro and Max only", "Perplexity", "vendor", null, null, "vendor",
      "Twenty-five percent off Enterprise Pro and Enterprise Max. The consumer Pro plan is marked as having no nonprofit discount. No dollar rate is printed.",
      ["25% off Enterprise Pro and Enterprise Max, if approved"],
      ["A discount on consumer Pro", "A seat price you can budget without their reply"],
      "Eligible nonprofits applying with an organizational email.",
      ["Use the form on the plan page.", "Get the dollar rate before you compare it with Claude or ChatGPT."],
      "https://www.perplexity.ai/help-center/en/articles/11187416-which-perplexity-subscription-plan-is-right-for-you", "Perplexity Help Center", "enterprise pro max"),
    p("adobe", "Adobe", "Adobe Express, Creative Cloud, Acrobat", "design", "free", "Express free", "$0", "up to 50 Express Premium licenses", "Adobe / TechSoup", "techsoup", null, 0, "vendor",
      "Up to 50 Express Premium licenses at no charge. Up to 10 Acrobat Pro licenses at a discount. Creative Cloud Pro is discounted through TechSoup.",
      ["Express Premium, up to 50", "Discounted Acrobat Pro, up to 10", "Discounted Creative Cloud Pro"],
      ["Unrestricted Firefly credits or Acrobat AI Assistant", "Donated Creative Cloud. It is discounted."],
      "Eligible nonprofit staff. Donors, members, and many foundations, schools, hospitals, and government bodies are out.",
      ["Request Express on its own.", "Ask whether Firefly credits are included.", "Route Creative Cloud through TechSoup."],
      "https://www.adobe.com/nonprofits.html", "Adobe for Nonprofits", "firefly express acrobat creative cloud"),
    p("descript", "Descript", "Descript nonprofit plan", "design", "cut", "Reduced", "$8", "per editor / month, annual. Max 3.", "Descript", "vendor", null, 8, "vendor",
      "Hobbyist features at $8 an editor a month billed annually, or $12 monthly. Three editors. Not Business.",
      ["The Hobbyist set at the nonprofit rate", "Up to 3 editors"],
      ["A fourth editor at this rate", "Business limits. Minutes and AI credits still cap you."],
      "Qualifying 501(c)(3) nonprofits, and also students, teachers, and academic staff.",
      ["Apply with an organizational email.", "Count editors, not viewers."],
      "https://help.descript.com/billing-payments-plans/nfp-edu", "Descript Help Center", "video podcast"),
    p("eleven", "ElevenLabs", "ElevenLabs Impact", "design", "term", "Apply", "Ask", "duration not restated on 1 Dec", "ElevenLabs", "vendor", null, 0, "vendor",
      "The Impact page invites nonprofits to apply. On 1 December it did not restate a 12-month Pro grant. A November field guide described that term.",
      ["A door to apply for free access"],
      ["A duration you can budget from the current page", "An automatic yes"],
      "Nonprofits, with a separate door for voice loss, clinicians, students, and museums.",
      ["Apply as a nonprofit.", "Ask what tier you get, and when it ends."],
      "https://elevenlabs.io/impact", "ElevenLabs Impact", "voice audio speech"),
    p("notion", "Notion", "Notion Business", "teamwork", "cut", "50% off", "50% off", "Business plan, up to 3 workspaces", "Notion", "vendor", null, null, "vendor",
      "Half off Business, up to three workspaces. The page does not say whether AI is inside that price.",
      ["50% off Business", "Up to three workspaces"],
      ["Other Notion plans", "A clear inclusion of Notion AI"],
      "Civil society organizations that can document nonprofit status.",
      ["Apply with the workspace ID.", "Ask about AI before you turn it on."],
      "https://www.notion.com/nonprofits", "Notion for nonprofits", "wiki docs ai"),
    p("slack", "Slack", "Slack for Nonprofits", "teamwork", "free", "Pro free to 250", "$0", "Pro up to 250 members. 85% off above that.", "Slack", "vendor", null, 0, "vendor",
      "Pro is free up to 250 members, and 85% off above that. Business+ is 85% off at any size. Slack AI still depends on the plan.",
      ["Free Pro up to 250 members", "85% off larger Pro", "85% off Business+"],
      ["Every AI feature inside free Pro", "Eligibility for government, schools, hospitals, many religious and political organizations, and private foundations"],
      "Workspaces that pass Slack's exclusion list. Read it.",
      ["Read who qualifies.", "Pick Pro or Business+ based on the AI you actually need."],
      "https://slack.com/help/articles/204368833-Apply-for-the-Slack-for-Nonprofits-discount", "Slack Help Center", "chat business plus"),
    p("airtable", "Airtable", "Airtable Team", "automation", "cut", "50% off", "$12", "per user / month. AI excluded.", "Airtable", "vendor", null, 12, "vendor",
      "Half of the $24 monthly Team rate: $12 a user a month, $144 a year. The annual discount does not stack. Airtable AI cannot be added.",
      ["Team at $12 a user a month"],
      ["Airtable AI, also called Omni", "The usual annual discount on top"],
      "Qualifying nonprofits and accredited educational organizations. Several categories are excluded.",
      ["Apply from an existing account.", "If you wanted Airtable for the AI, stop."],
      "https://support.airtable.com/articles/4920135568-applying-for-non-profit-education-and-student-airtable-plans", "Airtable Help Center", "database omni ai excluded"),
    p("zoom", "Zoom", "Zoom for nonprofits", "meetings", "quote", "Via TechSoup", "Ask", "percent no longer printed on the Cares page", "TechSoup", "techsoup", null, null, "vendor",
      "On 1 December the Cares page said nonprofit discounts run through TechSoup. It did not restate the 50% figure from November.",
      ["A path to a TechSoup discount"],
      ["A percent you can copy off the Cares page", "A promise that AI Companion is inside the discounted product"],
      "Nonprofits eligible at TechSoup.",
      ["Open the TechSoup offer.", "Ask whether AI Companion is included."],
      "https://explore.zoom.us/docs/en-us/zoomcares.html", "Zoom Cares", "techsoup meetings companion"),
    p("atlassian", "Atlassian", "Atlassian and Loom", "teamwork", "free", "Donated", "$0", "up to 25 users, per the November guide", "Goodstack", "goodstack", null, 0, "guide",
      "A November field guide: Teamwork Collection and Loom, including Business+AI, donated up to 25 users.",
      ["A reported free grant up to 25 users"],
      ["User 26 at that rate", "Government and political organizations"],
      "Eligible nonprofits and social enterprises. Confirm on Atlassian's page.",
      ["Re-read the page before you migrate.", "Count users against 25."],
      "https://www.atlassian.com/teams/nonprofits", "Atlassian for nonprofits", "jira confluence loom rovo"),
    p("monday", "monday.com", "monday.com", "teamwork", "cut", "10 free seats", "10 free", "then 70% off, per the November guide", "monday.com", "vendor", null, null, "guide",
      "A November field guide: 10 free Pro seats, 70% off more, and 33% off eligible Enterprise and advertised AI, with a 25-seat Enterprise minimum.",
      ["A reported seat grant"],
      ["Unlimited AI credits", "Enterprise below 25 seats at that discount"],
      "Nonprofits with valid charitable status. Confirm the current offer.",
      ["Check monday's page.", "Get AI credits in the quote."],
      "https://monday.com/w/nonprofits", "monday.com nonprofits", "project pro"),
    p("asana", "Asana", "Asana", "teamwork", "cut", "50% off", "50% off", "Starter and Advanced, per the November guide", "Asana", "vendor", null, null, "guide",
      "A November field guide: 50% off Starter and Advanced. Hospitals are excluded.",
      ["A reported 50% cut"],
      ["A printed Enterprise rate", "Hospitals and hospital auxiliaries"],
      "Qualifying registered nonprofits and public libraries.",
      ["Apply before you pay.", "Ask which AI features are on the discounted plan."],
      "https://asana.com/industry/nonprofit", "Asana for nonprofits", "projects tasks"),
    p("miro", "Miro", "Miro", "teamwork", "cut", "30% off", "30% off", "eligible paid plans, per the November guide", "Miro", "vendor", null, null, "guide",
      "A November field guide: 30% off eligible paid plans. Not retroactive.",
      ["A reported 30% cut"],
      ["A refund on a plan already paid", "A free pool of AI credits"],
      "Organizations that can show nonprofit status.",
      ["Apply before you subscribe."],
      "https://help.miro.com/hc/en-us/articles/360026839633-Miro-for-non-profits", "Miro help center", "whiteboard"),
    p("otter", "Otter", "Otter via TechSoup", "meetings", "term", "72% off", "72% off", "first year only, per the November guide", "TechSoup", "techsoup", null, null, "guide",
      "A November field guide, citing TechSoup: 72% off the first year of Business. Renewal was not published.",
      ["A reported first-year cut"],
      ["Year two at the same rate"],
      "Verified nonprofits buying through TechSoup.",
      ["Open the TechSoup offer.", "Write down year two before you move the notes."],
      "https://help.otter.ai/hc/en-us/articles/15871360236951-Otter-x-TechSoup-Nonprofit-discount", "Otter help center", "transcription meetings"),
    p("fireflies", "Fireflies", "Fireflies", "meetings", "cut", "10% off", "10% off", "Pro, Business, Enterprise, per the November guide", "Fireflies", "vendor", null, null, "guide",
      "A November field guide: 10% off. Limits stay. Do not buy this and Otter.",
      ["A reported 10% cut"],
      ["A large discount", "A waiver of recording limits"],
      "Nonprofits and NGOs.",
      ["Request it before you pay.", "Pick one recorder."],
      "https://guide.fireflies.ai/articles/8062778578-learn-about-discounts-on-the-fireflies-pricing-plan", "Fireflies guide", "meetings notes"),
    p("make", "Make", "Make NGO program", "automation", "term", "12 months", "$0", "Pro, if selected, per the November guide", "Make", "vendor", null, 0, "guide",
      "A November field guide: 12 months of Pro and 40,000 operations a month, if Make selects you.",
      ["A reported one-year grant"],
      ["Automatic acceptance", "Free outside AI models", "Month 13"],
      "Registered, nonpartisan organizations selected for the program.",
      ["Apply.", "Name an owner."],
      "https://www.make.com/en/nonprofits", "Make for nonprofits", "automation ngo"),
    p("zapier", "Zapier", "Zapier", "automation", "cut", "15% off", "15% off", "the plan, not pay-per-task, per the November guide", "Zapier", "vendor", null, null, "guide",
      "A November field guide: 15% off the subscription. Pay-per-task AI charges were excluded.",
      ["A reported 15% off the plan"],
      ["A discount on AI task charges"],
      "Organizations with recognized nonprofit status.",
      ["Apply before you buy.", "Read how AI steps are billed."],
      "https://zapier.com/non-profits", "Zapier for non-profits", "zaps tasks"),
    p("salesforce", "Salesforce", "Power of Us", "fundraising", "free", "Licenses", "10?", "cited in the November guide, confirm", "Power of Us", "vendor", null, 0, "guide",
      "A November field guide: 10 donated Nonprofit Cloud Core licenses, plus credits that are not unlimited AI. Implementation is not donated.",
      ["A reported license donation"],
      ["A migration", "Unlimited AI credits"],
      "Qualifying nonprofits approved for Power of Us. Confirm the current count.",
      ["Read the current FAQ.", "Do not start a migration without an owner."],
      "https://www.salesforce.org/", "Salesforce.org", "crm nonprofit cloud"),
    p("hubspot", "HubSpot", "HubSpot", "fundraising", "cut", "40% off", "40% off", "new Professional and Enterprise, per the November guide", "HubSpot", "vendor", null, null, "guide",
      "A November field guide: 40% off new Professional and Enterprise, annual, in limited regions. Starter was excluded. The bill can still be wrong for a small shop.",
      ["A reported 40% cut on large plans"],
      ["Starter", "Existing subscriptions", "A small number"],
      "New customers in the regions HubSpot lists.",
      ["Price the discounted bill, including onboarding, against a real year."],
      "https://www.hubspot.com/nonprofits", "HubSpot for nonprofits", "crm marketing"),
    p("mailchimp", "Mailchimp", "Mailchimp", "fundraising", "cut", "15% off", "15% off", "ask before you buy, per the November guide", "Mailchimp", "vendor", null, null, "guide",
      "A November field guide: 15% off eligible plans, and only if you ask first.",
      ["A reported 15% cut"],
      ["A retroactive credit", "An AI grant"],
      "Verified nonprofits and charities.",
      ["Write to billing before you purchase."],
      "https://mailchimp.com/help/about-nonprofit-discount/", "Mailchimp help", "email"),
    p("buffer", "Buffer", "Buffer", "fundraising", "cut", "50% off", "50% off", "paid plans, per the November guide", "Buffer", "vendor", null, null, "guide",
      "A November field guide: 50% off paid plans. Channel and AI limits stay.",
      ["A reported 50% cut"],
      ["A waiver of those caps"],
      "Organizations that can show charitable status.",
      ["Confirm the discount is on the account before you connect channels."],
      "https://buffer.com/nonprofits", "Buffer for nonprofits", "social scheduling"),
    p("hootsuite", "Hootsuite", "HootGiving", "fundraising", "cut", "Up to 60% off", "Up to 60%", "not guaranteed, per the November guide", "Hootsuite", "vendor", null, null, "guide",
      "A November field guide: a quote up to 60% off. The quote can be lower.",
      ["A nonprofit quote"],
      ["A guaranteed 60% on the product you want"],
      "Eligible nonprofits.",
      ["Request the current quote.", "Compare it with Buffer if scheduling is the only job."],
      "https://www.hootsuite.com/about/hootgiving", "Hootsuite HootGiving", "social"),
    p("adgrants", "Google", "Google Ad Grants", "fundraising", "credit", "In-kind ads", "$10,000", "per month cap, not cash, per the November guide", "Google for Nonprofits", "goodstack", null, null, "guide",
      "Not an AI tool. Listed so it is not confused with Gemini. Up to $10,000 a month in Search ads, in kind.",
      ["An advertising allowance, if you qualify"],
      ["Cash", "Gemini", "A guaranteed spend"],
      "Organizations in Google for Nonprofits that keep the Ad Grants rules.",
      ["Finish Google for Nonprofits first."],
      "https://www.google.com/nonprofits/find-solutions/ad-grants/", "Google Ad Grants", "ads search"),
    p("github", "GitHub", "GitHub for nonprofits", "cloud", "free", "Team free", "$0", "Copilot excluded, per the November guide", "GitHub", "vendor", null, 0, "guide",
      "A November field guide: free GitHub Team, or 25% off Enterprise Cloud, on an organization. Copilot is excluded.",
      ["A reported free Team plan"],
      ["GitHub Copilot", "A discount on a personal account"],
      "Eligible nonprofit organizations.",
      ["Verify an organization, not a person.", "Do not budget Copilot under this grant."],
      "https://github.com/nonprofit", "GitHub for nonprofits", "copilot excluded"),
    p("azure", "Microsoft", "Azure credits", "cloud", "credit", "Credits", "$2,000", "a year, per the November guide", "Microsoft", "microsoft", null, null, "guide",
      "A November field guide: $2,000 in annual Azure credits. Not unlimited AI, and it expires.",
      ["A reported annual credit"],
      ["Unlimited model use", "A credit that applies itself"],
      "Approved eligible nonprofits.",
      ["Activate it.", "Check which services it covers."],
      "https://learn.microsoft.com/en-us/industry/nonprofit/microsoft-for-nonprofits/claim-activate-nonprofit-azure-grant", "Microsoft Learn", "cloud azure"),
    p("aws", "Amazon Web Services", "AWS credits via TechSoup", "cloud", "credit", "Credits, with a fee", "$1,000+", "TechSoup fees apply, per the November guide", "TechSoup", "techsoup", null, null, "guide",
      "A November field guide: $1,000, $2,000, or $5,000 in credits, with fees of $95, $190, or $475 by budget. Twelve months. Not free money.",
      ["Promotional credits, if you pay the fee"],
      ["A fee-free grant at those tiers", "Every AWS service"],
      "Eligible nonprofits. Local terms can differ.",
      ["Decide if the fee is worth it.", "Confirm the services are eligible."],
      "https://aws.amazon.com/government-education/nonprofits/nonprofit-credit-program/", "AWS nonprofit credit program", "amazon cloud"),
    p("gcloud", "Google Cloud", "Research credits", "cloud", "credit", "Research", "$5,000", "by application, per the November guide", "Google Cloud", "vendor", null, null, "guide",
      "A November field guide: an application for $5,000 in research credits. Not a Google for Nonprofits benefit.",
      ["A research application"],
      ["An automatic charity grant", "Gmail"],
      "Eligible researchers.",
      ["Do not apply for this when you wanted Workspace."],
      "https://cloud.google.com/edu/researchers", "Google Cloud for researchers", "research gcp"),
    p("claude-science", "Anthropic", "Claude Team for Scientists", "assistants", "term", "12 months", "$0", "research groups, per the November guide", "Anthropic", "vendor", null, 0, "guide",
      "A November field guide: free Standard seats, or Premium at $15, for 12 months, for qualifying research groups. Not the general nonprofit rate.",
      ["A reported research award"],
      ["An automatic benefit for every charity"],
      "Qualifying scientists at universities and nonprofit research institutions.",
      ["Read that plan before you use the general nonprofit rate."],
      "https://support.claude.com/en/articles/16634237-claude-team-plan-for-scientists", "Anthropic support", "research science"),
  ];

  const CLOSED = [
    { name: "Midjourney", status: "The provider has said nonprofit discounts are unavailable.", keys: "midjourney" },
    { name: "Synthesia", status: "The provider has said nonprofit pricing is unavailable.", keys: "synthesia avatar" },
    { name: "GitHub Copilot", status: "Excluded from GitHub's nonprofit subsidy.", keys: "github copilot coding" },
    { name: "Grok / xAI", status: "No dedicated public nonprofit offer in a November 2026 review.", keys: "grok xai" },
    { name: "DeepSeek", status: "No dedicated public nonprofit offer in a November 2026 review.", keys: "deepseek" },
    { name: "Mistral", status: "No dedicated public nonprofit offer in a November 2026 review.", keys: "mistral" },
    { name: "Grammarly", status: "No dedicated nonprofit offer confirmed. A promo code is not a program.", keys: "grammarly" },
    { name: "Gamma", status: "No dedicated nonprofit offer confirmed. A promo code is not a program.", keys: "gamma slides" },
  ];

  function p(id, vendor, name, cat, kind, offer, price, unit, verify, vgroup, min, cost, conf, summary, gets, misses, who, steps, href, source, keys) {
    return { id: id, vendor: vendor, name: name, cat: cat, kind: kind, offer: offer, price: price, unit: unit, verify: verify, vgroup: vgroup, min: min, cost: cost, conf: conf, summary: summary, gets: gets, misses: misses, who: who, steps: steps, href: href, source: source, keys: keys };
  }
  function byId(id) { return document.getElementById(id); }
  function el(tag, props, kids) {
    const node = document.createElement(tag);
    if (props) Object.keys(props).forEach(function (key) {
      const value = props[key];
      if (value == null || value === false) return;
      if (key === "class") node.className = value;
      else node.setAttribute(key, String(value));
    });
    (kids == null ? [] : Array.isArray(kids) ? kids : [kids]).forEach(function (kid) {
      if (kid == null || kid === false) return;
      node.append(kid instanceof Node ? kid : document.createTextNode(String(kid)));
    });
    return node;
  }
  function money(cents) {
    const abs = Math.abs(Math.round(cents));
    const dollars = Math.floor(abs / 100);
    const rem = abs % 100;
    return (cents < 0 ? "-" : "") + "$" + (rem === 0 ? dollars.toLocaleString("en-US") : dollars.toLocaleString("en-US") + "." + String(rem).padStart(2, "0"));
  }

  const JOB = {
    gworkspace: "office", "gworkspace-paid": "office", "m365-basic": "office", "m365-prem": "office", "m365-e3": "office", "m365-copilot": "office",
    canva: "design", adobe: "design", descript: "design", eleven: "design",
    notion: "work", slack: "work", atlassian: "work", monday: "work", asana: "work", miro: "work",
    zoom: "meetings", otter: "meetings", fireflies: "meetings",
    airtable: "automate", make: "automate", zapier: "automate",
    salesforce: "audience", hubspot: "audience", mailchimp: "audience", buffer: "audience", hootsuite: "audience", adgrants: "audience",
    github: "build", azure: "build", aws: "build", gcloud: "build"
  };
  const state = { job: "all" };

  function jobOf(item) { return JOB[item.id] || "assistant"; }

  function readCfg() {
    const data = new FormData(document.getElementById("pricecfg"));
    return {
      seats: Number(data.get("seats")) || 10,
      assistant: data.get("assistant") || "claude",
      lmic: data.get("lmic") === "on",
      office: data.get("office") || "basic",
      copilot: data.get("copilot") === "on",
      workspace: data.get("workspace") || "free",
      canva: data.get("canva") === "on"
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
      if (listCents != null) { list += listCents; hasList = true; }
    }
    if (cfg.workspace === "free") add("Google Workspace, free edition", n + " users, if approved", 0, null);
    else if (cfg.workspace === "standard") {
      add("Workspace Business Standard", n + " users at $3.50, one-year rate", 350 * n * 12, null);
      feet.push("Standard uses the one-year rate of $3.50. Paying monthly is $4.20.");
    } else if (cfg.workspace === "plus") {
      add("Workspace Business Plus", n + " users at the $7.40 monthly rate", 740 * n * 12, null);
      feet.push("Plus is the published monthly rate of $7.40, times 12. A lower one-year price exists and was not captured as a single number.");
    }
    if (cfg.office === "basic") add("Microsoft 365 Business Basic", "Up to 300 users. Includes Copilot Chat.", 0, null);
    else if (cfg.office === "premium") add("Microsoft 365 Business Premium", n + " users at $5.50, paid yearly", 550 * n * 12, null);
    if ((cfg.workspace === "standard" || cfg.workspace === "plus") && cfg.office === "premium") {
      notes.push("You are paying for Google and for Microsoft. Most small staffs should keep one.");
    }
    if (cfg.copilot) {
      if (cfg.office === "none") notes.push("Copilot at $25.50 needs a Microsoft 365 plan. It is not a standalone grant.");
      else {
        add("Microsoft 365 Copilot", n + " users at $25.50. Chat is already in Basic.", 2550 * n * 12, 3000 * n * 12);
        feet.push("Copilot's $30 comparison is the commercial list. Microsoft prints $25.50.");
      }
    }
    const claudeOn = cfg.assistant === "claude" || cfg.assistant === "both";
    const chatOn = cfg.assistant === "chatgpt" || cfg.assistant === "both";
    if (claudeOn) {
      const rate = cfg.lmic ? 3 : 8;
      add("Claude Team", n + " seats at $" + rate + ". Includes Claude Code.", rate * 100 * n * 12, 2000 * n * 12);
      feet.push(cfg.lmic
        ? "The $3 rate is Anthropic's country price. The $20 comparison is the published Team annual list."
        : "Claude's $20 comparison is the published Team annual list. The nonprofit page prints $8, and $3 for qualifying countries.");
    }
    if (chatOn) {
      add("ChatGPT Business", n + " Standard seats at $8, billed annually.", 800 * n * 12, 2000 * n * 12);
      feet.push("ChatGPT's $20 comparison is the published annual list. The nonprofit page prints $8 and $10.");
    }
    if (cfg.assistant === "both") notes.push("Both assistants are on. The order at the top of this page says not in the first month.");
    if (cfg.lmic && !claudeOn) notes.push("The $3 rate only changes Claude. Claude is not in this stack.");
    if (cfg.canva) {
      add("Canva nonprofit team", n === 50 ? "50 people, the free cap" : "One team, up to 50", 0, null);
      if (n === 50) notes.push("Canva's free team stops at 50. The next person is an Enterprise quote.");
    }
    let year = 0;
    lines.forEach(function (line) { year += line.year; });
    return { lines: lines, notes: notes, feet: feet, year: year, list: hasList ? list : null, seats: n };
  }

  function renderInvoice() {
    const result = priceYear(readCfg());
    const root = document.getElementById("invoice");
    if (!root) return;
    root.replaceChildren();
    root.append(el("p", { class: "inv-k" }, "For the year"));
    root.append(el("p", { class: "inv-total", id: "inv-total" }, money(result.year)));
    root.append(el("p", { class: "inv-sub" }, result.seats + " people. Annual billing where the vendor sells it. Before tax."));
    const table = el("table");
    result.lines.forEach(function (line) {
      table.append(el("tr", null, [
        el("td", null, [line.label, el("span", null, line.detail)]),
        el("td", null, money(line.year))
      ]));
    });
    root.append(table);
    if (result.year === 0) root.append(el("p", { class: "inv-sub" }, "This stack is donated, if they approve you. Budget the time to apply."));
    if (result.list != null) {
      root.append(el("p", { class: "inv-foot" }, "Against published list rates, where we have one: " + money(result.list) + ". Difference " + money(result.list - result.year) + "."));
    }
    if (result.notes.length) root.append(el("ul", { class: "inv-notes" }, result.notes.map(function (note) { return el("li", null, note); })));
    if (result.feet.length) root.append(el("p", { class: "inv-foot" }, result.feet.join(" ")));
  }

  function visible() {
    const q = document.getElementById("q").value.trim().toLowerCase();
    return PROGRAMS.filter(function (item) {
      if (state.job === "check" && item.conf === "vendor") return false;
      if (state.job !== "all" && state.job !== "check" && jobOf(item) !== state.job) return false;
      if (!q) return true;
      const hay = [item.vendor, item.name, item.offer, item.summary, item.who, item.keys, item.unit].concat(item.misses, item.steps, item.gets).join(" ").toLowerCase();
      return hay.indexOf(q) !== -1;
    });
  }

  function renderIndex() {
    const list = visible();
    const count = document.getElementById("count");
    if (count) count.textContent = list.length === PROGRAMS.length ? PROGRAMS.length + " programs" : list.length + " of " + PROGRAMS.length;
    const root = document.getElementById("index-body");
    const empty = document.getElementById("empty");
    if (!root) return;
    root.replaceChildren();
    if (empty) {
      empty.hidden = list.length !== 0;
      if (!list.length) {
        const query = document.getElementById("q").value.trim().toLowerCase();
        const hit = query.length >= 3 && CLOSED.find(function (item) {
          return item.name.toLowerCase().indexOf(query) !== -1 || item.keys.indexOf(query) !== -1;
        });
        empty.textContent = hit
          ? hit.name + " is not in the index. " + hit.status
          : "Nothing on the desk matches that. Try a vendor name, or clear the search.";
      }
    }
    list.forEach(function (item) {
      const marks = el("span", { class: "emarks" });
      marks.append(el("span", { class: item.conf === "vendor" ? "mark read" : "mark prior" }, item.conf === "vendor" ? "1 Dec" : "Prior"));
      const btn = el("button", { class: "rowbtn", type: "button", "aria-expanded": "false" }, [
        el("span", { class: "num" }, String(PROGRAMS.indexOf(item) + 1).padStart(2, "0")),
        el("span", { class: "ename" }, [item.name, el("small", null, item.vendor)]),
        el("span", { class: "eoffer" }, item.offer),
        marks
      ]);
      const detail = el("div", { class: "detail", hidden: "hidden" }, [
        el("div", null, [
          el("p", { class: "k" }, "The offer"),
          el("p", null, item.summary),
          el("p", { class: "k" }, "Not included"),
          el("ul", null, item.misses.map(function (miss) { return el("li", null, miss); }))
        ]),
        el("div", null, [
          el("p", { class: "k" }, "Who"),
          el("p", null, item.who),
          el("p", { class: "k" }, "Claim"),
          el("ul", null, item.steps.map(function (step) { return el("li", null, step); })),
          el("p", { class: "src" }, [
            el("a", { href: item.href, target: "_blank", rel: "noopener noreferrer" }, item.source),
            item.conf === "vendor" ? " · Read 1 Dec 2026." : " · November 2026 field guide. Open the link before you budget it."
          ])
        ])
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
    const form = document.getElementById("pricecfg");
    if (form) {
      form.addEventListener("change", renderInvoice);
      form.addEventListener("submit", function (event) { event.preventDefault(); });
    }
    const q = document.getElementById("q");
    if (q) q.addEventListener("input", renderIndex);
    const filters = document.getElementById("filters");
    if (filters) filters.addEventListener("click", function (event) {
      const btn = event.target.closest("button");
      if (!btn) return;
      state.job = btn.getAttribute("data-job") || "all";
      filters.querySelectorAll("button").forEach(function (other) { other.classList.toggle("on", other === btn); });
      renderIndex();
    });
    document.addEventListener("keydown", function (event) {
      const tag = document.activeElement && document.activeElement.tagName;
      if (event.key === "/" && tag !== "INPUT" && tag !== "TEXTAREA" && tag !== "SELECT") {
        event.preventDefault();
        if (q) q.focus();
      }
    });
    const closed = document.getElementById("closed-list");
    if (closed) {
      CLOSED.forEach(function (item) {
        closed.append(el("li", null, [el("strong", null, item.name + ". "), item.status]));
      });
    }
    renderInvoice();
    renderIndex();
  }

  init();
})();
