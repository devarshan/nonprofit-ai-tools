---
icm_layer: L2
stage: monthly/02_update-records
---

# Monthly 02 Update records

## Purpose

Apply reviewed vendor evidence to the directory and to every place that repeats the affected prices.

## Inputs

- The run's `monthly-01-evidence.md` and passing `monthly-01-check.md`.
- [Data model](../../_shared/data-model.md).

## Process

1. For each confirmed program, update its price, eligibility, exclusions, claim steps, and source in `src/data/programs.json`. Set `verificationDate` to the actual reading date and `verifiedFresh` to `true`.
2. Set `sourceArchiveUrl` to the new confirmed capture. If no new capture exists, remove the old archive URL when it no longer represents the current reading, so the page uses the lookup fallback.
3. For an unconfirmed program, set `verifiedFresh` to `false` and retain its previous verification date.
4. Search `src/lib/pricing.ts`, `src/data/jobs.ts`, `src/data/stacks.ts`, `src/data/compares.ts`, `src/data/presets.ts`, and `src/components/HeroPriceSheet.tsx` for repeated values.
5. Add a newest-first entry to `src/data/verification-log.ts`.
6. Update `SITE.lastAudited` in `src/lib/site.ts` only for a completed audit. Update `VERIFICATION_CADENCE.nextPassLabel` in `src/lib/verification.ts` and the next pass in `docs/verification-cadence.md`.
7. Review the fixed reference date in `src/lib/format.ts`, as explained in the data model.

## Outputs

- Updated data and dependent source files.
- `icm/runs/<run-id>/monthly-02-update.md`, listing changed programs, unconfirmed programs, and dependent files.

## Check

Run the data validation command in the [data model](../../_shared/data-model.md#data-validation) and `npm run typecheck`. Confirm that every updated date corresponds to recorded evidence. Write `monthly-02-check.md`.

Next: [03 Review](../../03_review/CONTEXT.md).
