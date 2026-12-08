# Fine Trade frontend

Run `pnpm dev:web` from the repository root. The landing page calls `GET /hello` on the Fastify API and renders `hello` followed by the returned name. Loading and failure states are shown, with a retry button on failure.

Development defaults to `http://localhost:4000`. To override it, copy `.env.example` to `.env.local` and set `VITE_API_URL`.

For the Cloudflare build, set `VITE_API_URL` to the deployed Fastify API HTTPS origin (no `/hello` suffix). This is public build-time configuration; rebuild after changing it. Production has no localhost fallback. Build from the monorepo root with `pnpm build`; output is `apps/web/dist`.

The root `wrangler.jsonc` records the Cloudflare Worker name, compatibility date, and static asset directory. It explicitly enables the public `workers.dev` address and preview URLs, preserving the deployed behavior without implicit-default warnings. Cloudflare's build command is `pnpm run build`; the deploy and preview commands can be `npx wrangler deploy` and `npx wrangler preview`. Run these from the repository root. Keep `VITE_API_URL` in Cloudflare's build variables.

This Vue app uses Ionic Vue for its mobile-oriented UI and Capacitor 8 to package the Vite `dist` output for Android and iOS. The native projects are in `android/` and `ios/` and should be committed with the app.

After changing web code or `VITE_API_URL`, run `pnpm --filter @gamerec/web cap:sync` to build the frontend and copy it into both native projects. Open the projects with `pnpm --filter @gamerec/web cap:open:ios` or `pnpm --filter @gamerec/web cap:open:android`.

For native builds, `VITE_API_URL` must point to an API origin reachable from the simulator or device. The local `localhost:4000` default refers to the device itself on physical devices; use a LAN-reachable or hosted API origin instead.

Building iOS requires macOS and Xcode. Building Android requires Android Studio with its SDK and a configured JDK. See [the environment guide](../../docs/environment.md) for platform prerequisites.

See the [deployment guide](../../docs/DEPLOY.md) for the live URLs, build variables, release verification, and rollback.
