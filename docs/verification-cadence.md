# Monthly verification cadence

MissionStack stays trustworthy only if vendor pages are re-opened on a drumbeat.

## Cadence
- Full pass: once a month
- Next aimed pass: January 2027
- Amber rows always go first

## Pass steps
1. List amber programs and any rows with volatile pricing.
2. Open the vendor nonprofit page. Write price, eligibility, catch, and claim steps from what the page prints.
3. Request a Wayback save of that exact URL. Store `sourceArchiveUrl` when a capture returns.
4. Append a short entry to `src/data/verification-log.ts`.
5. Deploy.

Use the GitHub issue template `.github/ISSUE_TEMPLATE/monthly-verification.md` so the pass leaves a paper trail.

## Detailed workflow

Follow the [ICM verification workflow](../icm/monthly/01_read-sources/CONTEXT.md) to record source evidence, update dependent prices, and review the change before publishing.
