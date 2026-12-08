# Testing

Run `pnpm lint`, `pnpm format:check`, `pnpm typecheck`, `pnpm test`, and `pnpm build` before review.

The API's greeting tests use Fastify's in-memory request injection and run with Vitest. Run them from the workspace root using `pnpm test`.
The frontend currently has no automated behavior tests. Manually verify the greeting against the live API and the failure/retry state when it is unavailable. Add Vue Test Utils + Vitest when the first application behavior exists, then Playwright for the first complete user journey.
Test observable outcomes and meaningful failure paths. Add database integration tests when persistence is introduced. Establish coverage gates against actual testable behavior rather than starter files.

## Commit and PR checks

`pnpm install` installs the Lefthook pre-commit hook through the root `prepare` script. If needed, reinstall it with `pnpm exec lefthook install`.
The hook runs full-repository lint, format checking, and type checking in parallel, without modifying or staging files. Fix failures and retry the commit. Run it manually with `pnpm exec lefthook run pre-commit`.

The `Checks` GitHub Actions workflow runs the same three commands on every PR and push to `main`, using a frozen lockfile. The runner is pinned to Ubuntu 24.04, and pnpm setup uses the Node 24-based action v6. It does not deploy. CI disables local hooks with `LEFTHOOK=0`.

The status check is named `Static checks`. It is not currently enforced as a merge requirement: GitHub's branch-protection API returned HTTP 403 for this private repository, requiring a plan upgrade or public visibility. Once eligible, require this check on `main` and require PRs for changes. Passing checks on pushes to `main` do not gate the independent platform deployments.
