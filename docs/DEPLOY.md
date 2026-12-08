# Deployment

## Current architecture

The Vue frontend is deployed as static assets on Cloudflare Workers. The API is a Fastify Node.js service and must be deployed to a Node.js host. The previous Encore Cloud deployment serves the old Encore build and cannot run this Fastify implementation. No Fastify API host has been connected or verified yet.

Keep frontend and API deploys independent. Configure `VITE_API_URL` in the Cloudflare **build** environment to the Fastify service origin (without `/hello`) and rebuild whenever it changes. The value is public and embedded at build time. Preview builds need a reachable API origin too.

## Fastify API

The API package is rooted at `apps/api`. A Node.js host should install from the repository root with the pnpm workspace lockfile, build `@gamerec/api`, and start it with the package's `start` script. The service listens on `PORT` (default `4000`) and `HOST` (default `0.0.0.0`). The host must provide HTTPS for production frontend requests and allow inbound traffic to the configured port.

Required commands from the repository root:

```sh
pnpm install --frozen-lockfile
pnpm --filter @gamerec/api build
pnpm --filter @gamerec/api start
```

The API exposes `GET /hello`, returning `{"name":"GameRec"}`. CORS accepts cross-origin requests for this public, credential-free route. Restrict allowed origins if authentication or sensitive data is added.

## Cloudflare frontend

The existing Cloudflare Workers static asset configuration remains in `wrangler.jsonc`.

| Build setting      | Value                                        |
| ------------------ | -------------------------------------------- |
| Root / Path        | `/` (repository root)                        |
| Build command      | `pnpm run build`                             |
| Deploy command     | `npx wrangler deploy`                        |
| Preview command    | `npx wrangler preview`                       |
| Static output      | `apps/web/dist`                              |
| Public API setting | `VITE_API_URL` set to the Fastify API origin |

Build the frontend after setting `VITE_API_URL`; redeploying an old bundle will preserve its old API origin. The app has no localhost fallback in production and shows a retryable failure state when the API cannot be reached.

## Verification and release

1. Run `pnpm install --frozen-lockfile`, `pnpm lint`, `pnpm format:check`, `pnpm typecheck`, `pnpm test`, and `pnpm build`.
2. Deploy the API and confirm `GET <api-origin>/hello` returns HTTP 200 and `{"name":"GameRec"}`.
3. Configure `VITE_API_URL` in Cloudflare's build environment and publish the frontend.
4. Open the frontend and verify it displays **hello GameRec**. In browser network tools, confirm `/hello` reaches the intended API and succeeds.
5. Verify the failure/retry state with the API unavailable.

For rollback, redeploy a known-good API revision and restore a known-good Cloudflare version. A Cloudflare rollback restores the built API URL as well. There is no persistence to recover.
