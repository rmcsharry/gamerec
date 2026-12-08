# Environment and configuration

- Node.js: 24 or later; pnpm: 11.24.0 (root `packageManager`).
- `VITE_API_URL`: public Fastify API origin, embedded during the frontend build. Optional locally (defaults to `http://localhost:4000`), required for hosted builds to connect successfully. See `apps/web/.env.example`. No backend secrets are needed.
- API `PORT` defaults to 4000 and `HOST` to `0.0.0.0`; Vite defaults to 5173 (may choose another free port).
- Never commit real `.env` files or secrets. Keep `apps/web/.env.example` updated when configuration changes.
- Document backend secrets alongside their purpose and provisioning steps when introduced.
- The frontend is deployed on Cloudflare. The former Encore API deployment is not compatible with Fastify; deploy the API to a Node.js host and set `VITE_API_URL` to that service's origin. See [deployment](DEPLOY.md). Database and authentication are undecided.
