---
icm_layer: L2
stage: 02_implement
---

# 02 Implement

## Purpose

Make the change described in the approved plan.

## Inputs

- The run's `01-plan.md` and passing `01-check.md`.
- [Conventions](../_shared/conventions.md).
- The source files named in the plan.

## Process

1. Read the relevant Next.js guide in `node_modules/next/dist/docs/` before changing framework code.
2. Implement the planned change using the existing patterns.
3. For content, follow the [data model](../_shared/data-model.md):
   - Add a program by copying an existing record in `src/data/programs.json`, replacing every field, and choosing unique `id` and `slug` values.
   - Add a job, stack, or comparison by copying an existing entry in the corresponding data file.
   - Update duplicated price statements and calculator rates when a price changes.
4. For visual changes, follow the [design reference](../_shared/design.md).
5. Use the [impact index](../00_system-map/output/system-map.md#impact-index) to update dependent files.
6. Update documentation that the change makes inaccurate.

## Outputs

- Changed source files.
- `icm/runs/<run-id>/02-change.md`, listing changed files, behavior, and any deviation from the plan.

## Check

Run `git diff --check` and `npm run typecheck`. For data changes, also run the validation command in the [data model](../_shared/data-model.md#data-validation). Write the results to `02-check.md`.

Next: [03 Review](../03_review/CONTEXT.md).
