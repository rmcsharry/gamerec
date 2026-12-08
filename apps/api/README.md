# Fine Trade API

Run `pnpm dev:api` from the repository root. Fastify serves `GET /hello`, returning `{ "name": "GameRec" }` for the Vue landing page. The default port is 4000; configure `PORT` and `HOST` for deployment.

Run `pnpm test` for route tests using Fastify's in-memory request injection. Build with `pnpm --filter @gamerec/api build` and start the compiled server with `pnpm --filter @gamerec/api start`.

The public greeting allows cross-origin requests without credentials so the separately hosted frontend can call it. Revisit origin restrictions when authentication is introduced.
