# 0003 — Ionic Vue and Capacitor for mobile

## Metadata

- Status: Accepted
- Date: 2026-12-08
- Basis: User-requested Android and iOS scaffolding with Ionic Framework.

## Context and causes

The Vue + Vite frontend needs native Android and iOS application projects while retaining its web build and Cloudflare deployment.

## Constraints

- Keep the existing pnpm monorepo and Vite frontend.
- Use the Vite `dist` output as the native web asset directory.
- Keep native platform source projects in version control.

## Alternatives considered

Use Capacitor without a component framework: rejected because Ionic Framework was explicitly requested. Replace the Vue frontend with Ionic's starter: unnecessary because Ionic Vue integrates with the existing app.

## Decision

Use Ionic Vue 9 for UI components and Capacitor 8 for native runtime integration. Configure the app as `com.gamerec.app` with display name `GameRec`. Keep Android and iOS projects in `apps/web/android` and `apps/web/ios` and provide scripts to sync web assets and open each native project.

## Consequences and trade-offs

The app remains a Vite web app and can still deploy to Cloudflare. Native builds require Android Studio/SDK for Android and Xcode on macOS for iOS. This checkout has Xcode but lacks detected Android Studio/SDK; platform projects were generated, but Android builds still need local platform setup. Capacitor 8 uses Swift Package Manager by default, so CocoaPods is optional.

## Rules

- Run `pnpm --filter @gamerec/web cap:sync` after web changes before running the native app.
- Treat native platform directories as source artifacts; commit intentional project configuration and plugin changes.
- Add Capacitor plugins only for implemented native capabilities.

## Related decisions

- [0002 — Fastify API](0002-fastify-api.md)

## Revision triggers

Revisit the UI framework if the app no longer needs mobile-oriented components or if native platform requirements change materially.
