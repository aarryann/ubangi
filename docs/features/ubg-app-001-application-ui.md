# UBG-APP-001 — Application UI

## Parent and ownership

[M2](../roadmap.md) · Trading Cockpit · Ubangi

## Behavior

Provide the Trading Cockpit interface.

## Acceptance criteria

- **UBG-APP-001-AC1** — Main page loads with the cockpit layout.
- **UBG-APP-001-AC2** — Responsive sections remain usable at supported viewport sizes.
- **UBG-APP-001-AC3** — Displayed values and controls have defined behavior.

## Design

[Related design](../design/platform-services.md)

## Test seam

**Browser interaction.** Exercise the cockpit in a browser at agreed viewport sizes. Test control behavior and keyboard access at the page boundary.

## TDD and verification

For new behavior, select an uncovered criterion, observe a focused test fail,
make the smallest passing change, then refactor. Reuse existing coverage where
it proves the claim. See [test guidance](../testing/README.md).

### Legacy test references

TBD — UI tests

These references were carried forward. They do not establish a fresh test run.

## Delivery

See the [register](../feature-register.md) for status and
[verification](../verification/workflow-migration.md) for criterion evidence.

[APP-01](../tickets/app-01-browser-behavior.md) · [Browser plan](../testing/plans/cockpit-browser.md)
