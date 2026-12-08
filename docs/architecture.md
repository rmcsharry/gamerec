# Architecture

One repository, two applications, one pnpm lockfile. `apps/api` is a standard Node.js Fastify service; frontend files live in `apps/web`.

The API exposes `GET /hello`, returning `{ "name": "GameRec" }`. Fastify owns HTTP routing and CORS; `PORT` defaults to 4000 and `HOST` defaults to `0.0.0.0`.
The Ionic Vue landing page fetches that name and renders `hello GameRec`. It includes loading, error, and retry states. Capacitor packages the same Vite build for Android and iOS from `apps/web/android` and `apps/web/ios`. There is no router, authentication, or persistence yet.

`VITE_API_URL` selects the API origin at frontend build time. Development defaults to localhost:4000; production requires an explicit URL. The public request omits credentials and the API allows cross-origin requests.

Do not add a shared DTO package by default. Share framework-independent domain code only when both applications need it.
Choose API module boundaries around real domain behavior as it emerges.
