---
icm_layer: L3
type: reference
---

# Data model

All content is stored in repository files. The application has no database and no user accounts. Types are defined in [src/lib/types.ts](../../src/lib/types.ts).

```mermaid
flowchart LR
  P[programs.json] --> A[programs.ts accessors]
  A --> D[Directory and tool pages]
  J[jobs.ts] --> U[Use-case pages]
  S[stacks.ts] --> SP[Stacks page]
  C[compares.ts] --> CP[Comparison pages]
  A --> U
  A --> SP
  A --> CP
  PR[presets.ts] --> K[Calculator]
  S --> K
  PRICE[pricing.ts] --> K
```

## Program records

[src/data/programs.json](../../src/data/programs.json) is the canonical array of programs. [src/data/programs.ts](../../src/data/programs.ts) casts that JSON to `Program[]` and exports lookup and search helpers. The cast does not validate the JSON at runtime, so run the data check below after editing it.

As documented on 26 December 2026, the file contains 55 programs. All 55 have `verifiedFresh: true`, and 3 contain a stored `sourceArchiveUrl`. These are stored values and do not prove that the vendor pages were read again after their recorded dates.

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | string | Stable internal identifier, such as `gworkspace`. Other data files refer to this value. |
| `slug` | string | Unique URL segment for `/tools/<slug>/`. Changing it changes the public URL. |
| `name` | string | Display name. |
| `company` | string | Vendor name. |
| `category` | string | One of `assistant`, `office`, `design`, `meetings`, `work`, `automation`, `audience`, `build`. Labels are in `CATEGORY_LABELS`. |
| `nonprofitPrice` | string | Price as published for nonprofits, including relevant units or limits. |
| `commercialPrice` | string or null | Commercial reference price. Use `null` when no commercial price is recorded. |
| `verificationDate` | string | Date the vendor page was read, in `YYYY-MM-DD` format. |
| `verifiedFresh` | boolean | `false` marks the row as needing another read. |
| `eligibility` | string | Who can apply and how the vendor verifies the organization. |
| `eligibilityBadges` | string array | Values from `TechSoup`, `Goodstack`, `Direct`, `501(c)(3)`, and `Exclusions apply`. |
| `theCatch` | string array | Exclusions, limits, and conditions. |
| `summary` | string | Short description of the offer. |
| `howToClaim` | string array | Ordered steps for applying. |
| `sourceUrl` | string | Vendor page used for the reading. |
| `sourceLabel` | string | Link text for the vendor page. |
| `sourceArchiveUrl` | optional string | Confirmed archive capture from the verification pass. |
| `searchKeys` | string | Additional search terms separated by spaces. |
| `relatedJobs` | string array | Slugs of related jobs in `src/data/jobs.ts`. |
| `sortOrder` | number | Recorded ordering value. No application code currently sorts by this field; lists retain the JSON array order. |

[src/data/programs.generated.json](../../src/data/programs.generated.json) contains an older set of 38 records. No file in `src/` imports it. Do not edit it to update the site.

## Related content

| Entity | Source | Relationships |
| --- | --- | --- |
| Job guide | [src/data/jobs.ts](../../src/data/jobs.ts), `JOBS` | `primaryProgramId` and `alternativeProgramIds` refer to program IDs. `slug` creates `/use-cases/<slug>/`. |
| Curated stack | [src/data/stacks.ts](../../src/data/stacks.ts), `CURATED_STACKS` | `tools[].programId` refers to a program ID. `calculatorPresetId` refers to a calculator preset. Each stack is a section at `/stacks/#<slug>`. |
| Comparison | [src/data/compares.ts](../../src/data/compares.ts), `COMPARES` | `leftId` and `rightId` refer to program IDs. `points` stores comparison text directly. `slug` creates `/compare/<slug>/`. |
| Calculator preset | [src/data/presets.ts](../../src/data/presets.ts), `STACK_PRESETS` | IDs are `tiny`, `growing`, and `mid`. |
| Verification log | [src/data/verification-log.ts](../../src/data/verification-log.ts), `VERIFICATION_LOG` | Public history displayed on `/about/`. Add new entries at the beginning. |

Jobs, stacks, and comparisons also contain written descriptions of prices. Search those files for the old price whenever a program changes.

## Verification behavior

[src/lib/verification.ts](../../src/lib/verification.ts) defines the monthly cadence and builds archive links. If `sourceArchiveUrl` exists, the tool page links to that capture. Otherwise it builds a Wayback lookup URL from `verificationDate` and `sourceUrl`. A lookup URL is not evidence that a capture exists.

[src/lib/format.ts](../../src/lib/format.ts) shows a verified badge only when `verifiedFresh` is true and the reference date is no more than 30 days after `verificationDate`. By default, that reference date is fixed at `2026-12-03`. Badges therefore do not expire automatically as the calendar advances. Review this default during each monthly pass and set it to the date of the completed pass if the existing behavior is still intended.

`FRESH_COUNT` and `PRIOR_COUNT` in `src/data/programs.ts` count the stored `verifiedFresh` flag only. They do not apply the 30-day calculation.

## Calculator behavior

[src/lib/pricing.ts](../../src/lib/pricing.ts) calculates annual costs in integer cents. Its prices are hardcoded and are separate from `programs.json`.

- The calculator supports 2, 5, 10, 25, and 50 seats. The default is 10 seats with free Google Workspace, Microsoft 365 Business Basic, Claude Team, and Canva.
- `/calculator/?preset=tiny`, `growing`, or `mid` applies the matching preset. An unknown preset leaves the current configuration unchanged.
- Per-user monthly rates are multiplied by seats and by 12.
- The Claude rate is $8 per seat per month, or $3 when the lower-income-country option is selected.
- Copilot is added only when a Microsoft 365 plan is selected.
- The comparison total includes only lines that have a commercial list price.
- Canva remains $0 in the calculation at 50 or more seats, and the calculator displays a note that additional seats are excluded.
- Totals exclude taxes, implementation, and overages.
- Users can copy the result, download it as Markdown, or print it.

## Data validation

As of 26 December 2026, this check reports that the `github` and `gcloud` programs refer to `build-tools`, which is not a job slug in `src/data/jobs.ts`. The existing job for building software has the slug `build`. The tool page ignores a related job slug that does not match a job.

Run this from the repository root. It checks JSON structure, unique identifiers, required fields, and references between programs and jobs. It reads TypeScript job slugs with a simple pattern, so inspect the file manually if its format changes.

```bash
node <<'NODE'
const fs = require("fs");
const p = JSON.parse(fs.readFileSync("src/data/programs.json", "utf8"));
const jobsText = fs.readFileSync("src/data/jobs.ts", "utf8");
const errors = [];
const ids = new Set(), slugs = new Set();
const categories = new Set(["assistant","office","design","meetings","work","automation","audience","build"]);
const badges = new Set(["TechSoup","Goodstack","Direct","501(c)(3)","Exclusions apply"]);
const strings = ["id","slug","name","company","category","nonprofitPrice","verificationDate","eligibility","summary","sourceUrl","sourceLabel","searchKeys"];
const arrays = ["eligibilityBadges","theCatch","howToClaim","relatedJobs"];
if (!Array.isArray(p)) throw new Error("programs.json must be an array");
for (const [i, row] of p.entries()) {
  const label = row.id || `row ${i}`;
  for (const k of strings) if (typeof row[k] !== "string") errors.push(`${label}: ${k} must be a string`);
  for (const k of arrays) if (!Array.isArray(row[k]) || row[k].some(v => typeof v !== "string")) errors.push(`${label}: ${k} must be a string array`);
  if (ids.has(row.id)) errors.push(`${label}: duplicate id`);
  if (slugs.has(row.slug)) errors.push(`${label}: duplicate slug`);
  ids.add(row.id); slugs.add(row.slug);
  if (!categories.has(row.category)) errors.push(`${label}: invalid category`);
  if (row.commercialPrice !== null && typeof row.commercialPrice !== "string") errors.push(`${label}: invalid commercialPrice`);
  if (typeof row.verifiedFresh !== "boolean") errors.push(`${label}: verifiedFresh must be boolean`);
  if (typeof row.sortOrder !== "number") errors.push(`${label}: sortOrder must be a number`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(row.verificationDate || "")) errors.push(`${label}: invalid verificationDate`);
  for (const k of ["sourceUrl", "sourceArchiveUrl"]) {
    if (k === "sourceArchiveUrl" && row[k] === undefined) continue;
    try { if (new URL(row[k]).protocol !== "https:") throw new Error(); }
    catch { errors.push(`${label}: ${k} must be an HTTPS URL`); }
  }
  for (const b of row.eligibilityBadges || []) if (!badges.has(b)) errors.push(`${label}: invalid badge ${b}`);
}
const jobSlugs = new Set([...jobsText.matchAll(/^\s+slug:\s*"([^"]+)"/gm)].map(m => m[1]));
for (const row of p) for (const j of row.relatedJobs || []) if (!jobSlugs.has(j)) errors.push(`${row.id}: unknown job ${j}`);
for (const file of ["jobs.ts","stacks.ts","compares.ts"]) {
  const text = fs.readFileSync(`src/data/${file}`, "utf8");
  for (const m of text.matchAll(/\b(?:primaryProgramId|programId|leftId|rightId):\s*"([^"]+)"/g))
    if (!ids.has(m[1])) errors.push(`${file}: unknown program ${m[1]}`);
  for (const m of text.matchAll(/alternativeProgramIds:\s*\[([^\]]*)\]/g))
    for (const id of m[1].matchAll(/"([^"]+)"/g))
      if (!ids.has(id[1])) errors.push(`${file}: unknown program ${id[1]}`);
}
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log(`pass: ${p.length} programs`);
NODE
```
