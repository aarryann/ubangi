# Ubangi delivery roadmap

The [feature register](feature-register.md) owns feature status. Linked specs own acceptance criteria. [Design notes](design/README.md) describe contracts. Milestone status is independent of feature status.

## Status and horizons

- **Proposed** — direction under consideration.
- **Planned** — scope and dependencies agreed.
- **In progress** — scoped work exists or is underway.
- **Blocked** — a named dependency prevents progress.
- **Complete** — exit criteria have documented verification.
- **Deferred** — intentionally postponed.
- **Dropped** — removed from scope.

Current covers the static cockpit. Next extends verification. Future and Exploratory outcomes require feature definition before implementation. Status is an initial assessment from existing records.

## Current and next delivery

| Milestone | Horizon | Status | Exit criteria | Feature IDs | Dependencies | Design |
|---|---|---|---|---|---|---|
| M1 — Build | Current | In progress | Compile the entry, manifest, icon and styles. | UBG-BUILD-001 | MicroRX checkout | [Workspace](design/workspace.md) |
| M2 — Cockpit UI | Current | In progress | Verify responsive layout and defined controls at supported viewports. | UBG-APP-001 | M1 | [Services](design/platform-services.md) |
| M3 — Plugin delivery | Current | In progress | Validate the artifact, preserve user data and roll back failed replacement. | UBG-PLG-001, UBG-PLG-002 | M1 | [Plugins](design/plugins.md) |
| M4 — Developer workflow | Next | In progress | Verify repeatable hooks and lint/test gates. | UBG-DEV-001 | None | [Workspace](design/workspace.md) |

## Longer-term product outcomes

| Milestone | Horizon | Status | Outcome and promotion criteria | Features | Dependencies | Design |
|---|---|---|---|---|---|---|
| F1 — Host-managed runtime | Exploratory | Proposed | Define server needs, a separate MicroRX target and host protocol verification before committing a feature. | Feature definition pending | M3; Congo and MicroRX contracts | [Runtime](design/runtime.md) |

## Uncommitted follow-ups

Promote items to feature records before implementation. See the [register](feature-register.md) for lint, formatting and browser coverage follow-ups.
