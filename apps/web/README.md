# Fine Trade frontend

Run `pnpm dev:web` from the repository root. The landing page calls `GET /hello` on the Fastify API and renders `hello` followed by the returned name. Loading and failure states are shown, with a retry button on failure.

Development defaults to `http://localhost:4000`. To override it, copy `.env.example` to `.env.local` and set `VITE_API_URL`.

For the Cloudflare build, set `VITE_API_URL` to the deployed Fastify API HTTPS origin (no `/hello` suffix). This is public build-time configuration; rebuild after changing it. Production has no localhost fallback. Build from the monorepo root with `pnpm build`; output is `apps/web/dist`.

The root `wrangler.jsonc` records the Cloudflare Worker name, compatibility date, and static asset directory. It explicitly enables the public `workers.dev` address and preview URLs, preserving the deployed behavior without implicit-default warnings. Cloudflare's build command is `pnpm run build`; the deploy and preview commands can be `npx wrangler deploy` and `npx wrangler preview`. Run these from the repository root. Keep `VITE_API_URL` in Cloudflare's build variables.

See the [deployment guide](../../docs/DEPLOY.md) for the live URLs, build variables, release verification, and rollback.
