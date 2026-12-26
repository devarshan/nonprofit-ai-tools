---
icm_layer: L3
type: system-map
updated: 2026-12-26
---

# MissionStack system map

MissionStack is a BuildwithDEV project that helps nonprofit staff find published software discounts, check eligibility, and estimate a yearly budget. Next.js builds static HTML from files in `src/data/`. Interactive search, budget calculation, and policy drafting run in the browser.

## Repository

| Path | Responsibility |
| --- | --- |
| [src/app](../../../src/app/) | App Router pages, root layout, global styles, sitemap, and robots file |
| [src/components](../../../src/components/) | Shared interface and interactive features |
| [src/data](../../../src/data/) | Programs, jobs, stacks, comparisons, presets, and verification history |
| [src/lib](../../../src/lib/) | Types, pricing, formatting, verification, site settings, and motion |
| [public](../../../public/) | Static public assets |
| [docs](../../../docs/verification-cadence.md) | Existing monthly verification summary |
| [.github/ISSUE_TEMPLATE](../../../.github/ISSUE_TEMPLATE/monthly-verification.md) | GitHub issue template for a monthly verification pass |
| [_legacy](../../../_legacy/README.md) | Archived version of the original static site |
| [icm](../../../CONTEXT.md) | Agent and maintainer workflows |

## Routes

The exported site uses trailing slashes.

| Route | Source | Behavior |
| --- | --- | --- |
| `/` | [src/app/page.tsx](../../../src/app/page.tsx) | Search introduction, starting steps, featured jobs, and recently checked programs |
| `/directory/` | [src/app/directory/page.tsx](../../../src/app/directory/page.tsx) | Search and category filters. `?q=` initializes the search. |
| `/tools/[slug]/` | [src/app/tools/[slug]/page.tsx](../../../src/app/tools/%5Bslug%5D/page.tsx) | Program prices, eligibility, exclusions, claim steps, source, archive, and related content |
| `/use-cases/` | [src/app/use-cases/page.tsx](../../../src/app/use-cases/page.tsx) | List of job guides |
| `/use-cases/[slug]/` | [src/app/use-cases/[slug]/page.tsx](../../../src/app/use-cases/%5Bslug%5D/page.tsx) | One job guide with a primary program and alternatives |
| `/stacks/` | [src/app/stacks/page.tsx](../../../src/app/stacks/page.tsx) | Three starter stacks linked to calculator presets |
| `/compare/` | [src/app/compare/page.tsx](../../../src/app/compare/page.tsx) | List of comparisons |
| `/compare/[slug]/` | [src/app/compare/[slug]/page.tsx](../../../src/app/compare/%5Bslug%5D/page.tsx) | Side-by-side comparison of two programs |
| `/calculator/` | [src/app/calculator/page.tsx](../../../src/app/calculator/page.tsx) | Annual budget calculator. `?preset=` applies a preset. |
| `/policy/` | [src/app/policy/page.tsx](../../../src/app/policy/page.tsx) | Drafts rules for what staff may paste into AI tools |
| `/about/` | [src/app/about/page.tsx](../../../src/app/about/page.tsx) | Verification method, monthly checklist, and public log |
| `/contact/` | [src/app/contact/page.tsx](../../../src/app/contact/page.tsx) | Information about help from BuildwithDEV |

The root [layout](../../../src/app/layout.tsx) adds fonts, metadata, the skip link, header, footer, and slash-key search shortcut.

## Components

| Component | Responsibility |
| --- | --- |
| `SiteHeader.tsx`, `NavLinks.tsx`, `SiteFooter.tsx` | Site navigation, active links, and footer |
| `HomeHero.tsx`, `HeroPriceSheet.tsx` | Homepage introduction, search form, and price sheet |
| `SearchDirectory.tsx`, `ToolCard.tsx` | Directory filtering and program entries |
| `SlashSearch.tsx` | Focuses or opens search when the user presses `/` |
| `JobCard.tsx` | Summary of a job guide |
| `Calculator.tsx` | Budget controls, results, copy, Markdown download, and print |
| `PolicyBuilder.tsx` | Builds and copies a draft AI usage policy in browser state |
| `CatchCallout.tsx`, `EligibilityBadges.tsx`, `VerificationPill.tsx` | Exclusions, eligibility labels, and verification status |
| `ReportOutdated.tsx` | Opens a prefilled email draft. The visitor must send the email from their mail client. |
| `editorial/` | Page introductions and titles |
| `motion/`, `ToolDetailMotion.tsx` | Animation wrappers |
| `ui/` | Button, badge, card, input, and separator primitives |

`ModePills.tsx`, `PageMotion.tsx`, and `TrustStrip.tsx` exist but are not imported by other source files as of 26 December 2026.

## Data and external services

```mermaid
flowchart TD
  V[Vendor nonprofit pages] -->|Manual monthly reading| D[src/data]
  D --> B[Next.js static build]
  L[src/lib] --> B
  C[src/components and src/app] --> B
  B --> O[out/]
  O --> W[Cloudflare Worker mission-stack]
  W --> U[Visitor browser]
  U -->|Optional report| E[Visitor email client]
  U -->|Source and archive links| V
```

The site does not call an AI model. The report form uses `SITE.reportEmail`, and the About page also links to GitHub issues. See the [data model](../../_shared/data-model.md) for fields and calculations.

## Impact index

| Change | Also inspect |
| --- | --- |
| Add a program | `src/data/programs.json`, related jobs, `src/app/directory/page.tsx`, and the sitemap generated by `src/app/sitemap.ts` |
| Change a program price or eligibility | `programs.json`, `src/lib/pricing.ts`, `jobs.ts`, `stacks.ts`, `compares.ts`, `presets.ts`, and the homepage price sheet |
| Rename or remove a program ID | Every reference in `jobs.ts`, `stacks.ts`, and `compares.ts` |
| Rename a program slug | Existing public links and internal hardcoded links. The static export has no redirect configuration. |
| Add a route | `src/app/sitemap.ts`, `SiteHeader.tsx`, `NavLinks.tsx`, and `SiteFooter.tsx` if the route needs navigation |
| Change site URL or parent branding | `src/lib/site.ts`, metadata, sitemap, and footer |
| Change header dimensions | `--site-header-h` and `.directory-toolbar` in `src/app/globals.css` |
| Complete a verification pass | `verification-log.ts`, `src/lib/verification.ts`, `src/lib/format.ts`, `SITE.lastAudited`, and `docs/verification-cadence.md` |
| Change hosting | `next.config.ts`, `wrangler.jsonc`, `worker.js`, and [deployment](../../_shared/deployment.md) |
