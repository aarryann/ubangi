# UBG-PLG-002 — Deployment safety

## Parent and ownership

[M3](../roadmap.md) · Plugin delivery · Ubangi

## Behavior

Replace the installed plugin transactionally.

## Acceptance criteria

- **UBG-PLG-002-AC1** — A staged copy is validated before replacement.
- **UBG-PLG-002-AC2** — Previous plugin is restored if activation fails.
- **UBG-PLG-002-AC3** — Temporary staging and backup folders are cleaned up after success.

## Design

[Related design](../design/plugins.md)

## Test seam

**Deployment API with filesystem failure injection.** Inject an activation rename failure through deployPlugin and inspect the previous installation and temporary directories.

## TDD and verification

For new behavior, select an uncovered criterion, observe a focused test fail,
make the smallest passing change, then refactor. Reuse existing coverage where
it proves the claim. See [test guidance](../testing/README.md).

### Legacy test references

`test/project.test.mjs` — `deployment restores the previous plugin if activation fails and cleans temporary directories`

These references were carried forward. They do not establish a fresh test run.

## Delivery

See the [register](../feature-register.md) for status and
[verification](../verification/workflow-migration.md) for criterion evidence.

[PLG-01](../tickets/plg-01-staged-validation.md) · [TDD plan](../testing/plans/staged-validation.md) · [ADR 0002](../decisions/0002-staged-deployment.md)
