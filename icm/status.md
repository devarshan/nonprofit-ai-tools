---
updated: 2026-12-26
---

# Current status

| Item | State |
| --- | --- |
| Canonical repository | `https://github.com/devarshan/nonprofit-ai-tools`, branch `main` |
| Live site | `https://missionstack.buildwithdev.com`, served through Cloudflare on 26 December 2026 |
| Deployment configuration | Cloudflare Worker `mission-stack` in `wrangler.jsonc` |
| Directory | 55 programs, all stored with `verifiedFresh: true` |
| Last recorded audit | 3 December 2026 |
| Next scheduled verification | January 2027 |
| Documentation | ICM routing, system map, reference documents, and change and verification workflows added |

## Checks for the documentation update

On 26 December 2026, `npm run typecheck` and `npm run build` passed. This documentation update did not recheck vendor prices or deploy the site.

## Known limitations

- The freshness calculation in `src/lib/format.ts` defaults to the fixed date `2026-12-03`, so verification badges do not age automatically.
- Only 3 of 55 programs have a stored `sourceArchiveUrl`. The others link to a Wayback lookup.
- The `github` and `gcloud` programs list `build-tools` in `relatedJobs`, but no job has that slug. The data validation command reports these two references.
- Calculator prices are maintained separately in `src/lib/pricing.ts`.
- `src/data/programs.generated.json` is an older, unused data file.
- `npm run lint` runs TypeScript rather than ESLint.
- The repository has no automated test suite or GitHub Actions workflow.
- Older remote branches contain earlier versions of the site. Use `main` for current work.

## Next maintenance task

Run the January 2027 verification pass starting at [Monthly 01 Read sources](monthly/01_read-sources/CONTEXT.md).
