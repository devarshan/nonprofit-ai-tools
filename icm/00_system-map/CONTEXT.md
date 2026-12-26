---
icm_layer: L2
type: reference-contract
---

# System map maintenance

## Purpose

Keep the [system map](output/system-map.md) accurate after changes to routes, data, components, or hosting.

## Inputs

- The current Git diff.
- [System map](output/system-map.md).
- The source files changed by the current run.

## Process

1. Compare the changed source files with the corresponding sections of the system map.
2. Update only the sections that no longer match the code.
3. If data fields changed, update the [data model](../_shared/data-model.md). If setup or hosting changed, update [deployment](../_shared/deployment.md). If visual rules changed, update [design](../_shared/design.md).
4. Update [README.md](../../README.md) if the change affects setup, usage, or the project overview.

## Outputs

- Updated system map and any affected reference documents.

## Check

- Every relative link in the edited documents resolves to an existing file.
- Commands, routes, and field names match the current source.
- Record the result in the current run's review check.
