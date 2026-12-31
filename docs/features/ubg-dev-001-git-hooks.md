# UBG-DEV-001 — Git hooks

## Parent and ownership

[M4](../roadmap.md) · Developer workflow · Ubangi

## Behavior

Run lightweight checks before commit and project verification before push.

## Acceptance criteria

- **UBG-DEV-001-AC1** — Setup is repeatable and preserves other hook configurations.
- **UBG-DEV-001-AC2** — Pre-commit checks staged whitespace.
- **UBG-DEV-001-AC3** — Pre-push runs `pnpm lint` and `pnpm test` (including build output verification).

## Design

[Related design](../design/workspace.md)

## Test seam

**Workflow scripts.** Run hook setup and hooks in temporary Git repositories. Exercise lintProject with fixture files.

## TDD and verification

For new behavior, select an uncovered criterion, observe a focused test fail,
make the smallest passing change, then refactor. Reuse existing coverage where
it proves the claim. See [test guidance](../testing/README.md).

### Legacy test references

`test/project.test.mjs` — `hook installer is repeatable and does not replace a custom hook path`, `pre-commit rejects staged whitespace errors`, `lint checks JavaScript syntax, trailing whitespace, and final newlines`, `pre-push runs pnpm lint and pnpm test`; `.githooks/pre-commit`, `.githooks/pre-push`

These references were carried forward. They do not establish a fresh test run.

## Delivery

See the [register](../feature-register.md) for status and
[verification](../verification/workflow-migration.md) for criterion evidence.
