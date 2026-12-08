# Working in Fine Trade

## Project boundaries

- This is a pnpm monorepo. Run commands from the repository root.
- `apps/api` is the Fastify TypeScript application.
- `apps/web` is the Vue + Vite application, deployed separately to Cloudflare.
- Use the versions in `mise.toml`. Keep one root pnpm lockfile.
- Keep changes small and driven by current requirements. Introduce shared packages only when shared code exists.
- Keep API transport code and application behavior separate as endpoints grow; avoid maintaining duplicate DTO packages.

## Validation

Before completing code changes, run the applicable checks:

```sh
pnpm lint
pnpm format:check
pnpm typecheck
pnpm test
pnpm build
```

Report any checks that could not run. Lefthook runs lint, formatting, and type checks in parallel before commits. GitHub Actions runs the same checks on PRs and pushes to `main`. There is no PR template.

## Documentation

- Read `docs/README.md` and the relevant existing docs before changing behavior.
- Update documentation in the same change as behavior, configuration, or commands.
- Keep proposals distinct from implemented behavior.
- Record consequential architectural decisions in `docs/adr` using the template and the next unused number. Preserve superseded decisions and link their replacements.
- Add glossary, data-model, and flow documentation when those concepts actually exist.
- Keep secrets out of Git. Document public frontend settings in `.env.example`; `VITE_*` values are public build-time configuration.
- Document deployment settings only after the actual hosting configuration has been verified.
