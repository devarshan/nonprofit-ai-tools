# MissionStack

The verified AI directory and budget planner for nonprofits.

Real nonprofit rates, eligibility gates, exclusions (“the catch”), and a board-ready 1-year stack calculator. Zero affiliate links. Zero login wall. Independent.

## Stack

- Next.js (App Router) + TypeScript + Tailwind CSS
- shadcn/ui primitives (`src/components/ui`) + Lucide icons
- Static generation for tool, use-case, and comparison pages
- Program data in `src/data/programs.json`

## Develop

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Checks

```bash
npm run typecheck
npm run build
```

## Update content

Edit `src/data/programs.json` (typed via `src/lib/types.ts` and helpers in `src/data/programs.ts`).

Required honesty fields:

- `nonprofitPrice`, `commercialPrice`
- `theCatch` (exclusions / fine print)
- `verificationDate`, `verifiedFresh`
- `eligibility`, `howToClaim`, `sourceUrl`

Jobs live in `src/data/jobs.ts`. Calculator math lives in `src/lib/pricing.ts`.

## Deploy

Any static-friendly Next host works (Vercel recommended).

1. Connect the repo and deploy.
2. Point **missionstack.org** (or **nonprofitai.fyi**) at the project.
3. Update `SITE.url` in `src/lib/site.ts`.

## Motion

Soft fade + rise on key sections, directory filter transitions, calculator total crossfades, and a once-per-session Catch border pulse. All motion degrades when `prefers-reduced-motion` is set.

## Design

Editorial trust palette: deep navy `#0B1F33`, white, muted slate, amber for **The Catch**, green for fresh verification. Typography: Source Serif 4 + IBM Plex Sans + IBM Plex Mono.
