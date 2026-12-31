# Session handoff

## Workflow migration checkpoint

Migrated five feature records to [specs](features/README.md), retaining IDs
and criteria. The [register](feature-register.md) owns status. Added two
[ADRs](decisions/README.md), a glossary, seam guidance, two proposed tickets
and two planned TDD or browser verification records. AGENTS.md now invokes
Global Workflow for every change.

[Verification](verification/workflow-migration.md) records lint and all eight
tests passing on Darwin arm64. The build test regenerated ignored dist output.
UBG-PLG-002 is Partial because staged-copy validation is missing. Browser
behavior remains unverified. No application code was changed.

Next, implement [PLG-01](tickets/plg-01-staged-validation.md) using its
[TDD plan](testing/plans/staged-validation.md). Then agree browser expectations
for [APP-01](tickets/app-01-browser-behavior.md).

Resume using [AGENTS.md](../AGENTS.md), the [roadmap](roadmap.md) and [feature register](feature-register.md). Inspect the working tree before editing.

## Active work

- Feature ID: None assigned for this documentation migration.
- Objective: Align Ubangi documentation with the shared structure.
- Milestone: Documentation preparation for M1–M4.

## Progress

- Moved the context and register to docs/, preserving the original text in the archive.
- Added architecture, roadmap, design notes and a portable handoff. Preserved all five feature IDs and inherited statuses.

## Verification

- Local Markdown links and all five feature IDs validated. `git diff --check` passed.
- `pnpm lint` passed. Seven targeted deployment and workflow tests passed. The build test was not run because it regenerates `dist/`.

## Working tree

- Documentation changes include AGENTS.md, README.md, docs/ and retirement of PROJECT-CONTEXT.md and PROJECT-FEATURES.md.
- No application code was changed in this pass. Inspect Git status before editing.

## Decisions

- Keep the static plugin target separate from a future host-managed worker.
- The feature register owns acceptance criteria and status. The roadmap owns sequencing.

## Resume next

1. Review UBG-APP-001 and UBG-TODO-003 to define supported viewports and observable cockpit controls.
2. Verify browser behavior and update feature status from evidence. Coordinate native host checks with Congo.
