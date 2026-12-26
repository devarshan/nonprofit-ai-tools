# MissionStack

MissionStack is a directory of nonprofit prices for AI and office software. Each listing records the price published by the vendor, which organizations can apply, what the discount excludes, and when the vendor page was read. Visitors can compare programs, follow job-specific recommendations, estimate a yearly budget, and draft rules for staff use of AI.

- Live site: [missionstack.buildwithdev.com](https://missionstack.buildwithdev.com)
- Source: [devarshan/nonprofit-ai-tools](https://github.com/devarshan/nonprofit-ai-tools)
- Publisher: [BuildwithDEV](https://buildwithdev.com)

The site requires no account and uses no affiliate links. Vendors decide whether to approve each organization.

## Features

| Feature | Description |
| --- | --- |
| Directory | Search and filter 55 programs by category |
| Program pages | View prices, eligibility, exclusions, application steps, vendor sources, and archive links |
| Job guides | Find a starting program and alternatives for 10 nonprofit tasks |
| Starter stacks | Review three suggested combinations for a small organization |
| Comparisons | Compare six pairs of programs |
| Budget calculator | Estimate annual cost, then copy, download, or print a summary |
| Policy builder | Draft rules describing what staff may paste into AI tools |
| Verification page | Read the monthly verification process and public change log |

## Technology

- Next.js 16 with the App Router and static export
- React 19 and TypeScript
- Tailwind CSS 3
- Framer Motion for interface animation
- Cloudflare Workers static assets for hosting

Content lives in the repository. The application does not use a database, authentication service, or AI API.

## Quick start

Install Node.js 22, then run:

```bash
git clone https://github.com/devarshan/nonprofit-ai-tools.git
cd nonprofit-ai-tools
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run typecheck   # Check TypeScript
npm run build       # Generate static files in out/
```

## Update the directory

Edit [src/data/programs.json](src/data/programs.json). The calculator has separate rates in [src/lib/pricing.ts](src/lib/pricing.ts), so check both when a price changes. Follow the [monthly verification workflow](icm/monthly/01_read-sources/CONTEXT.md) to record evidence and update related pages.

## Documentation

The repository uses Interpretable Context Methodology (ICM). A small entry file directs each reader to the document needed for the current task, and each workflow stage defines its inputs, steps, outputs, and checks.

| Document | Contents |
| --- | --- |
| [AGENTS.md](AGENTS.md) | Entry point for coding agents |
| [CONTEXT.md](CONTEXT.md) | Task routing and workflow overview |
| [System map](icm/00_system-map/output/system-map.md) | Routes, components, data flow, and change impact |
| [Data model](icm/_shared/data-model.md) | Content schema, relationships, calculations, and validation |
| [Design system](icm/_shared/design.md) | Fonts, colors, layout, and responsive checks |
| [Setup and deployment](icm/_shared/deployment.md) | Commands, Cloudflare deployment, rollback, and troubleshooting |
| [Conventions](icm/_shared/conventions.md) | Run records, editorial rules, and publishing permissions |
| [Current status](icm/status.md) | Current state and known limitations |

## Deploy

```bash
npm run build
npx wrangler deploy
```

See [setup and deployment](icm/_shared/deployment.md) for verification and rollback steps.

## Report an outdated price

Use the report control on the site or open a [GitHub issue](https://github.com/devarshan/nonprofit-ai-tools/issues). Include the program and the vendor page showing the current information.

## Legacy site

[_legacy](_legacy/README.md) contains the previous static version of the site. It is retained for reference and is not part of the current build.
