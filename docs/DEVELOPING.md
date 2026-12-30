# Developing

    npm ci
    npm run build && npx wrangler dev --port <free port>
    PLAYWRIGHT_BASE_URL=http://127.0.0.1:<that port> npm test

Always point Playwright at a server you started from this checkout: a preview from another clone can be listening already.

- `npm run check`: formatting, content lint, build, tests.
- `npm run figures`: re-render figure snapshots after a figure changes (`npm run figures:check` in CI).
- `npm run og`: re-render social cards after a figure or title changes; bump the `-v1` suffix.
- `npm run smoke -- <origin>`: HTTP and header checks against the site as Cloudflare serves it (`npm run serve`, port 8787).

Figures: see DESIGN.md. Content: see docs/CONTENT.md. Deploys are manual: see the README.
