# Session handoff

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
