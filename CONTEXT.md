---
icm_layer: L1
type: catalog
---

# MissionStack task routing

MissionStack uses [Interpretable Context Methodology](https://arxiv.org/abs/2603.16021) (ICM). Each workflow stage has a `CONTEXT.md` contract that lists its inputs, process, outputs, and check. Read the contract for the current stage and only the files it names.

## Choose a task

| Task | Start here |
| --- | --- |
| Understand the codebase or find where a feature lives | [System map](icm/00_system-map/output/system-map.md) |
| Add or change a page, component, feature, job, comparison, or stack | [01 Orient](icm/01_orient/CONTEXT.md) |
| Add a program or correct one outdated price | [01 Orient](icm/01_orient/CONTEXT.md), then the monthly workflow below if the change needs a vendor read |
| Run the monthly price verification | [Monthly 01 Read sources](icm/monthly/01_read-sources/CONTEXT.md) |
| Change visual design or responsive layout | [01 Orient](icm/01_orient/CONTEXT.md) and [design reference](icm/_shared/design.md) |
| Push to GitHub or deploy the site | [04 Publish](icm/04_publish/CONTEXT.md) |
| Update this documentation | [System map contract](icm/00_system-map/CONTEXT.md) |
| Check current state, known issues, or resume work | [Status](icm/status.md) |

## Change pipeline

```mermaid
flowchart LR
  A[01 Orient] --> B[02 Implement]
  B --> C[03 Review]
  C --> D[04 Publish]
  M1[Monthly 01 Read sources] --> M2[Monthly 02 Update records]
  M2 --> C
```

| Stage | Result | Next |
| --- | --- | --- |
| [01 Orient](icm/01_orient/CONTEXT.md) | Scope, affected files, and acceptance checks | [02 Implement](icm/02_implement/CONTEXT.md) |
| [02 Implement](icm/02_implement/CONTEXT.md) | Source changes | [03 Review](icm/03_review/CONTEXT.md) |
| [03 Review](icm/03_review/CONTEXT.md) | Recorded verification results | [04 Publish](icm/04_publish/CONTEXT.md), if the user asked to publish |
| [04 Publish](icm/04_publish/CONTEXT.md) | GitHub commit, deployment if requested, and handoff | End |

The monthly workflow is [Read sources](icm/monthly/01_read-sources/CONTEXT.md), followed by [Update records](icm/monthly/02_update-records/CONTEXT.md), followed by [03 Review](icm/03_review/CONTEXT.md).

## Shared reference

| File | Contents |
| --- | --- |
| [Conventions](icm/_shared/conventions.md) | Run records, checks, copy, code, and permission rules |
| [Data model](icm/_shared/data-model.md) | Program fields, relationships, and calculator behavior |
| [Design](icm/_shared/design.md) | Typography, colors, layout, and accessibility |
| [Deployment](icm/_shared/deployment.md) | Local setup, Cloudflare deployment, and troubleshooting |
| [Templates](icm/_shared/templates/run.md) | Files to copy when starting a run |

## Context layers

| Layer | Location | Role |
| --- | --- | --- |
| L0 | `AGENTS.md` | Repository entry point |
| L1 | `CONTEXT.md` | Task routing |
| L2 | `icm/**/CONTEXT.md` | Stage contracts |
| L3 | `icm/_shared/` and `icm/00_system-map/` | Stable rules and architecture |
| L4 | `icm/runs/` | Records for individual runs |
