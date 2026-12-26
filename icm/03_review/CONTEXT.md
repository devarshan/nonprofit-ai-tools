---
icm_layer: L2
stage: 03_review
---

# 03 Review

## Purpose

Verify the completed change before handing it to the user or publishing it.

## Inputs

- The run's implementation record: `02-change.md` and `02-check.md`, or `monthly-02-update.md` and `monthly-02-check.md`.
- The current Git diff and untracked files.
- [Conventions](../_shared/conventions.md).

## Process

1. Review the diff for unrelated edits, missing dependent updates, secrets, and private information.
2. Run:

   ```bash
   git diff --check
   npm run typecheck
   npm run build
   ```

3. If program data changed, run the validation command in the [data model](../_shared/data-model.md#data-validation). Compare changed facts with the vendor evidence recorded for the run.
4. If the interface changed, open the affected pages in a browser and exercise the changed interaction. Check shared components on another page that uses them. Check layout at 375px, 768px, and 1280px.
5. If the calculator changed, test a default configuration, a preset URL, and at least one boundary such as 50 seats with Canva. Check copy, download, or print if those controls changed.
6. If documentation changed, check relative links and confirm that documented commands exist.
7. If a check fails, return to the implementation stage, fix the problem, and rerun the affected checks.

## Outputs

- `icm/runs/<run-id>/03-review.md`, containing commands and results, browser checks, and any check that could not be run.

## Check

Write `03-check.md`. Mark it `pass` only when required checks pass and the diff contains no secrets or unrelated changes. State any limitation explicitly.

Next: [04 Publish](../04_publish/CONTEXT.md) if the user requested publishing. Otherwise, update [status](../status.md) and hand the local changes to the user.
