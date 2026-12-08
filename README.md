# Fine Trade

A pnpm monorepo with a Fastify TypeScript API and a Vue + Vite frontend.

## Requirements

Node.js 24+ and pnpm 11.24.0.
`mise.toml` pins Node 24.18.0 and pnpm 11.24.0; run `mise install` if using mise.

## Local development

```sh
pnpm install
pnpm dev
```

API: http://localhost:4000 — try `/hello`.
Frontend: use the URL printed by Vite (normally http://localhost:5173).
The frontend calls `GET /hello` and displays `hello GameRec` using the returned name.
For a hosted frontend, set `VITE_API_URL` to your Fastify API origin in the Cloudflare build environment. See [frontend configuration](apps/web/README.md).

```sh
pnpm dev:api
pnpm dev:web
pnpm lint
pnpm format:check
pnpm typecheck
pnpm test
pnpm build
```

`build` builds the frontend and API. The frontend is configured for Cloudflare Workers; choose a Node.js host for the Fastify API and set `VITE_API_URL` to its origin. See [deployment](docs/DEPLOY.md).

## Layout

- `apps/api`: Fastify greeting endpoint and its tests.
- `apps/web`: Ionic Vue app calling the Fastify API, wrapped for Android and iOS with Capacitor.
- `packages/*`: workspace glob reserved for genuinely shared packages; none yet.
- `docs`: documentation index, architecture decisions, and setup recommendations.

Lefthook checks lint, formatting, and types before each commit. GitHub Actions repeats those checks on PRs and pushes to `main`. See [testing](docs/testing.md).

Start with [the documentation index](docs/README.md).
