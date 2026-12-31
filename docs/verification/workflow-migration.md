# Verification — Workflow migration

## Environment

2026-12-31, Darwin arm64. Application source was unchanged.

## Commands and results

- `pnpm lint` passed.
- `pnpm test` passed all 8 tests. The build test regenerated ignored `dist/`.
- Markdown links and feature criteria were checked against the previous register.
- `git diff --check` passed.

## Criterion evidence

All test names below are in [test/project.test.mjs](../../test/project.test.mjs).
The run establishes the tested behavior on this platform.

| Feature | Criteria | Evidence |
|---|---|---|
| UBG-BUILD-001 | AC1–AC2 | `build emits the plugin entry, manifest, icon, and UnoCSS output` |
| UBG-PLG-001 | AC1 | `build emits the plugin entry, manifest, icon, and UnoCSS output` |
| UBG-PLG-001 | AC2–AC3 | `deployment validates an artifact and replaces only the matching plugin` and `invalid plugin entry is rejected before the installed plugin changes` |
| UBG-PLG-002 | AC2 | `deployment restores the previous plugin if activation fails and cleans temporary directories` |
| UBG-PLG-002 | AC3 | `deployment validates an artifact and replaces only the matching plugin` |
| UBG-DEV-001 | AC1 | `hook installer is repeatable and does not replace a custom hook path` |
| UBG-DEV-001 | AC2 | `pre-commit rejects staged whitespace errors` |
| UBG-DEV-001 | AC3 | `pre-push runs pnpm lint and pnpm test` |

The lint test also passed. UBG-PLG-002 AC1 remains open because the script
validates the source before copying. The staged copy is not validated.
UBG-APP-001 still needs agreed viewport and control expectations and browser
verification. No native Congo checks were run.
