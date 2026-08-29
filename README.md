[james-owen.xyz](https://james-owen.xyz)

To start the server in development mode (with live-reloading for `index.html` and automatic Tailwind CSS recompilation), run:

```bash
pnpm install
pnpm dev
```

The server will start on `http://localhost:3000`.

To build the CSS manually:

```bash
pnpm run build:css
```

## Deploy

This site deploys to Cloudflare Pages (migrated from Vercel) automatically on push to `main` via `.github/workflows/deploy.yml`. Requires the `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` repo secrets to be set.

To deploy manually instead, run `pnpm run deploy` (requires `wrangler login` once).
