# UBG-BUILD-001 — Build

## Parent and ownership

[M1](../roadmap.md) · Build and assets · Ubangi

## Behavior

Compile the MicroRX source and generate UnoCSS output.

## Acceptance criteria

- **UBG-BUILD-001-AC1** — `pnpm build` invokes the MicroRX compiler and UnoCSS.
- **UBG-BUILD-001-AC2** — Generated output contains an HTML entry and referenced assets.

## Design

[Related design](../design/workspace.md)

## Test seam

**Build output.** Compile the source and inspect the generated entry, manifest, icon and CSS in dist.

## TDD and verification

For new behavior, select an uncovered criterion, observe a focused test fail,
make the smallest passing change, then refactor. Reuse existing coverage where
it proves the claim. See [test guidance](../testing/README.md).

### Legacy test references

`test/project.test.mjs` — `build emits the plugin entry, manifest, icon, and UnoCSS output`

These references were carried forward. They do not establish a fresh test run.

## Delivery

See the [register](../feature-register.md) for status and
[verification](../verification/workflow-migration.md) for criterion evidence.

[ADR 0001](../decisions/0001-static-plugin.md)
