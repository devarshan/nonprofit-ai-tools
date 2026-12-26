---
icm_layer: L3
type: reference
---

# Setup and deployment

## Local setup

Use Node.js 22, as pinned in [.nvmrc](../../.nvmrc).

```bash
git clone https://github.com/devarshan/nonprofit-ai-tools.git
cd nonprofit-ai-tools
nvm use
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The first build or development run may need network access to download Google Fonts. The application does not require environment variables, a database, or an AI API key.

| Command | Behavior |
| --- | --- |
| `npm ci` | Installs the dependency versions in `package-lock.json` |
| `npm run dev` | Starts the Next.js development server |
| `npm run typecheck` | Runs `tsc --noEmit` |
| `npm run lint` | Runs the same TypeScript check; it does not run ESLint |
| `npx eslint .` | Runs ESLint with [eslint.config.mjs](../../eslint.config.mjs) |
| `npm run build` | Generates the static site in `out/` |
| `python3 -m http.server 8000 --directory out` | Serves the exported site locally at `http://localhost:8000` |

`npm run start` exists in `package.json`, but Next.js does not support `next start` for a static export. Serve `out/` with a static file server instead.

## Build output

[next.config.ts](../../next.config.ts) sets `output: "export"` and `trailingSlash: true`. Tool, job, and comparison pages use `generateStaticParams()` and `dynamicParams = false`, so only known slugs are generated.

[src/lib/site.ts](../../src/lib/site.ts) sets the canonical URL to `https://missionstack.buildwithdev.com`. Metadata, [sitemap.ts](../../src/app/sitemap.ts), [robots.ts](../../src/app/robots.ts), and exported calculator summaries use this value.

## Cloudflare Workers

The current deployment configuration is [wrangler.jsonc](../../wrangler.jsonc):

- Worker name: `mission-stack`
- Compatibility date: `2026-12-17`
- Assets directory: `./out`
- Assets binding: `ASSETS`
- Missing pages: serve the exported 404 page

[worker.js](../../worker.js) forwards requests to the `ASSETS` binding. On 26 December 2026, the canonical domain returned HTTP 200 through Cloudflare.

When the user authorizes a deployment, run:

```bash
npm ci
npm run typecheck
npm run build
npx wrangler deploy --dry-run
npx wrangler deploy
```

Wrangler requires an authenticated Cloudflare account with access to the `mission-stack` Worker. Keep credentials in the local Wrangler login or in the hosting provider's secret settings.

For a connected Cloudflare build, use `npm run build` as the build command and `npx wrangler deploy` as the deploy command for Workers. The repository does not contain a GitHub Actions workflow, so a GitHub push alone does not define an automated deployment.

After deployment, open the homepage, `/directory/`, one tool page, `/calculator/`, and a nonexistent URL. Confirm that the changed content is present and that the nonexistent URL returns the 404 page.

## Previous hosting

MissionStack was previously deployed to Netlify. The current tracked configuration targets Cloudflare. Local `.netlify/` state may remain on a maintainer's machine, but Git ignores it. Do not use that local state to choose the deployment target.

The earlier static site is archived in [_legacy](../../_legacy/README.md). Its README describes the old GitHub Pages edition.

## Rollback

If a Cloudflare deployment is faulty, use the Cloudflare dashboard for the `mission-stack` Worker to restore a previous deployment, or rebuild and deploy a known good Git commit. Record the commit and the result in the run folder.

## Troubleshooting

| Symptom | Action |
| --- | --- |
| `next: command not found` | Run `npm ci` in the repository root. |
| Type errors mention stale generated routes | Rebuild with `npm run build`, then rerun `npm run typecheck`. |
| A new dynamic page is missing from `out/` | Confirm that its data record exists and that the page's `generateStaticParams()` returns its slug. |
| Build fails on a server API | Remove the runtime server dependency or move the behavior into a client component. The project uses static export. |
| A price changes in the directory but not in the calculator | Update the separate hardcoded rate in `src/lib/pricing.ts`. |
| A badge still says verified long after the recorded date | Check the fixed reference date in `src/lib/format.ts`. |
| Cloudflare reports a missing assets directory | Run `npm run build` before `npx wrangler deploy`. |
| The domain does not resolve | Check the custom domain attached to the Cloudflare Worker and the DNS records for `buildwithdev.com`. |
| Font download fails during a build | Restore network access to Google Fonts and rebuild. |
