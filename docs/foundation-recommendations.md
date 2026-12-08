# Foundation recommendations

## Evidence from chuzqo

The April 7 initial commits were a README and a Vite landing-page scaffold. The reusable foundation arrived later:

| Commits                                       | Foundation                                                  |
| --------------------------------------------- | ----------------------------------------------------------- |
| `53995723`, `638fadbd`, `7e34251a` (April 28) | pnpm workspaces, API, frontend                              |
| `c9bb2f33`, `566082c5`, `4d48329e`            | mise runtime pins, devcontainer, PR template                |
| `4f60ca5e` (May 7)                            | shared TypeScript configuration and shared package          |
| `f7d3d828`, `73c65f6f`, `60ff32e0`            | Prettier, Husky/lint-staged, TypeScript ESLint              |
| `cb0661f7`, `8a596764` (May 8)                | CI lint/format/typecheck                                    |
| `bd5ddcd7` (May 14)                           | first architecture ADR and feature-based frontend structure |
| `d94c7b0f`                                    | dependency minimum-release-age policy                       |
| `b67f515d` (June 4)                           | testing charter, coverage gates and test linting            |

## Included in this scaffold

pnpm workspace and lockfile; mise pins for Node and pnpm; named applications; root development/check commands; Vue-aware ESLint; Prettier; EditorConfig; git ignores; documentation index, architecture, environment and testing notes; ADR template and initial stack decision.

## Next steps after the greeting flow

The repository now includes `AGENTS.md` with validation and documentation rules. Lefthook now checks lint, formatting, and types before commits, and a small GitHub Actions workflow repeats these checks on PRs and pushes to `main`. There is no PR template.

1. The hosted Vue-to-API greeting flow has been confirmed working by the user.
2. Require `Static checks` on `main` when GitHub branch protection becomes available for this private repository.
3. The [deployment guide](DEPLOY.md) now records the verified hosting setup and identifies dashboard settings still to confirm.
4. Evaluate Encore-generated clients and add frontend behavior tests as the application grows.
5. Consider a dependency release-age policy when justified.

## Defer until justified

An empty shared package, copied React/Next/Fastify conventions, Effect or ts-reset, custom lint plugins, domain-specific documentation, database containers, coverage thresholds, and a devcontainer. Encore should manage its supported local infrastructure rather than duplicating chuzqo's Docker setup automatically.
