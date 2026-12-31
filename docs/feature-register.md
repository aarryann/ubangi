# Feature register

The index owns feature IDs, milestone membership and status. Linked specs own detailed criteria, test seams and evidence references. Cross-project requirements remain with the owning repository.

## Status meanings

- **Planned** — implementation has not started.
- **Partial** — some acceptance criteria remain unmet.
- **Needs verification** — implementation exists but verification is outstanding.
- **Implemented** — all criteria have automated evidence or documented platform verification.
- **Dropped** — explicitly rejected or superseded.

Statuses are carried forward except UBG-PLG-002, now Partial after source review. The staged-copy validation criterion remains open. See the [historical verification baseline](verification/legacy-baseline.md).

## Features

| Feature | Epic | Milestone | Status | Spec |
|---|---|---|---|---|
| UBG-APP-001 | Trading Cockpit | M2 | Partial | [Application UI](features/ubg-app-001-application-ui.md) |
| UBG-BUILD-001 | Build and assets | M1 | Implemented | [Build](features/ubg-build-001-build.md) |
| UBG-PLG-001 | Plugin delivery | M3 | Implemented | [CLAW plugin artifact](features/ubg-plg-001-claw-plugin-artifact.md) |
| UBG-PLG-002 | Plugin delivery | M3 | Partial | [Deployment safety](features/ubg-plg-002-deployment-safety.md) |
| UBG-DEV-001 | Developer workflow | M4 | Implemented | [Git hooks](features/ubg-dev-001-git-hooks.md) |

## Uncommitted follow-ups

Promote an item to a feature before implementation.

| ID | Follow-up | Related feature | Promotion trigger |
|---|---|---|---|
| UBG-TODO-001 | Tighten lint beyond JavaScript syntax and whitespace checks. | UBG-DEV-001 | Agree on additional lint rules and confirm the rollout does not create unrelated bulk changes. |
| UBG-TODO-002 | Plan a gradual formatting cleanup and formatter check. | UBG-DEV-001 | Choose a formatter configuration and a manageable set of files for the first rollout. |
| UBG-TODO-003 | Add browser-level responsive and interaction coverage for the Trading Cockpit. | UBG-APP-001 | Define supported viewport sizes and observable behavior for the page controls. |
