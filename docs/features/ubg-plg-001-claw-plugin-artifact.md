# UBG-PLG-001 — CLAW plugin artifact

## Parent and ownership

[M3](../roadmap.md) · Plugin delivery · Ubangi

## Behavior

Produce and install a valid `trading-cockpit` plugin.

## Acceptance criteria

- **UBG-PLG-001-AC1** — Build output contains a matching manifest, entry, icon, and local assets.
- **UBG-PLG-001-AC2** — Deployment validates the artifact.
- **UBG-PLG-001-AC3** — Unrelated plugins and persistent data are preserved.

## Design

[Related design](../design/plugins.md)

## Test seam

**Deployment API.** Call validatePluginArtifact and deployPlugin with temporary plugin roots. Inspect installed files, user data and unrelated plugins.

## TDD and verification

For new behavior, select an uncovered criterion, observe a focused test fail,
make the smallest passing change, then refactor. Reuse existing coverage where
it proves the claim. See [test guidance](../testing/README.md).

### Legacy test references

`test/project.test.mjs` — `deployment validates an artifact and replaces only the matching plugin`; `invalid plugin entry is rejected before the installed plugin changes`

These references were carried forward. They do not establish a fresh test run.

## Delivery

See the [register](../feature-register.md) for status and
[verification](../verification/workflow-migration.md) for criterion evidence.

[ADR 0002](../decisions/0002-staged-deployment.md)
