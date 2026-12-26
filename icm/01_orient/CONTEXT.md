---
icm_layer: L2
stage: 01_orient
---

# 01 Orient

## Purpose

Turn the user's request into a bounded plan before editing the application.

## Inputs

- The user's request.
- [Conventions](../_shared/conventions.md).
- [Status](../status.md).
- The relevant sections of the [system map](../00_system-map/output/system-map.md).

## Process

1. Run `git status --short` and `git branch --show-current`. Note any existing changes and preserve work that belongs to someone else.
2. Create a run folder as described in the conventions.
3. Use the system map to identify the routes, components, and data affected by the request.
4. Read those source files. For a content change, also read the [data model](../_shared/data-model.md).
5. If the request changes vendor facts, use the [monthly source-reading stage](../monthly/01_read-sources/CONTEXT.md) for the affected programs.
6. Write the plan. If a product decision is unclear and changes the result, record the question and ask the user.

## Outputs

- `icm/runs/<run-id>/status.md`
- `icm/runs/<run-id>/01-plan.md`, containing the goal, files to change, files or behavior to preserve, acceptance checks, and whether the user authorized publishing.

## Check

Write `01-check.md` in the run folder. Mark it `pass` only if the plan names existing files or clearly identifies new files, each acceptance check is observable, and no blocking question remains.

Next: [02 Implement](../02_implement/CONTEXT.md).
