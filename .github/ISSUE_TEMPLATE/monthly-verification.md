---
name: Monthly verification pass
about: Re-read vendor nonprofit pages and refresh MissionStack rows
title: "Verification pass: YYYY-MM"
labels: verification
---

## Scope
- [ ] Open every amber row first (`verifiedFresh: false`)
- [ ] Re-sample assistants, free suites, and any row whose vendor changed pricing lately
- [ ] For each re-read: price, eligibility, catch, source URL, date

## Archive proof
- [ ] Request a Wayback save for each re-read source URL
- [ ] Store `sourceArchiveUrl` when the archive returns a capture
- [ ] Leave lookup fallback only when the save fails

## Publish
- [ ] Update `src/data/programs.json`
- [ ] Add a line to `src/data/verification-log.ts`
- [ ] Update `SITE.lastAudited` if the pass date moved
- [ ] Deploy MissionStack

## Notes
-
