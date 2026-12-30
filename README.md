# Common Obligations

An independent proposal by Prassanna Ravishankar: the freedom to build powerful AI should come with obligations to the people it affects. Six obligations, each with its own page, an illustrative case that tests it, the dated record of events that bear on it, and a line drawing you can handle.

Live at https://commonobligations.org.

## Develop

Use Node 24 (`.nvmrc`) and npm:

```sh
npm ci
npm run dev
```

`npm run build` produces static files in `dist/`; production serves them as Cloudflare static assets, with no server code. See [docs/DEVELOPING.md](docs/DEVELOPING.md) for tests and checks, [docs/CONTENT.md](docs/CONTENT.md) for editing content, [PRODUCT.md](PRODUCT.md) for purpose and editorial rules, and [DESIGN.md](DESIGN.md) for the design system, figures and motion.

## Structure

- `src/content/`: all copy (obligations, cases, events, sources, pages), validated by `src/content.config.ts`.
- `src/pages/`: home, the six obligation pages, the record, the essay, 404, sitemap and robots.
- `src/layouts/Base.astro`: the only layout.
- `src/components/`: the shared components every page is built from.
- `src/styles/`: tokens, base styles, the figures' generated CSS, view transitions.
- `hairline/kit/`: the vendored Hairline engine and its check tools (MIT); `hairline/figures/`: the seven figures.
- `src/hairline/`: figure hydration and the build-time rest-pose snapshots.
- `scripts/`: snapshots, social cards, content lint, smoke checks.
- `tests/`: Playwright, desktop and mobile, run in CI against the site as Cloudflare serves it.
- `wrangler.jsonc`, `deploy/_headers`, `scripts/cloudflare-assets.mjs`: production serving. `.github/workflows/site.yml`: CI.

## Deploy

The site is an assets-only Cloudflare Worker, `common-obligations`. CI checks every push and pull request but does not deploy. Deploy by hand from a clean checkout of `main` after CI passes:

```sh
npm ci
npm run build
npm run deploy
npm run smoke -- https://commonobligations.org --www
```

Wrangler needs `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`. Set them for `npm run deploy` only, not for the build; the token can change every Worker in the account, so it is not stored in GitHub. To roll back, run `npx wrangler rollback`.

ClusterKit owns DNS, the `commonobligations.org/*` Worker route and the www redirect to the apex.
