# Ubangi agent instructions

## Workflow for every change

Use $global-workflow for every change, including fixes and documentation.
Load the installed skill when available. If unavailable, follow the workflow
below directly. Scale records and tests to the change. Use red-green-refactor
for new behavior where practical and record actual verification results.

Start with the [documentation map](docs/README.md). Specs own criteria, the
register owns status and the roadmap owns milestone exit criteria. Consult
[seam guidance](docs/testing/README.md) and [ADRs](docs/decisions/README.md)
when relevant.

## Project and reading order

Ubangi is the Trading Cockpit application and a static CLAW plugin. MicroRX compiles the app, Congo hosts it and Merrimack publishes packages.

At session start, read [product context](docs/product-context.md), [handoff](docs/handoff.md) and relevant [feature records](docs/feature-register.md). Consult the [roadmap](docs/roadmap.md), [architecture](docs/architecture.md) and relevant [design notes](docs/design/README.md). Inspect the working tree and code before editing.

## Commands

Use Node.js and pnpm 10.24.0 with the sibling MicroRX checkout. See [README](README.md) for setup.

- Install: `pnpm install`
- Build: `pnpm build`
- Lint: `pnpm lint`
- Tests: `pnpm test`
- Targeted tests: `node --test test/project.test.mjs`
- Deploy: `pnpm run deploy` after building and reviewing the destination. This changes the local Congo plugin installation.

## Feature workflow

1. Locate the feature ID and read its description, criteria and test references. Create or update a record before implementing new feature work. Keep IDs stable.
2. Inspect the source and tests. Make the smallest change that meets the criteria and preserve unrelated work.
3. Add appropriate unit, integration or browser tests. Link exact test paths and names in the feature spec or verification record.
4. Run targeted checks after code changes. Record commands, results, platform and blockers. Mark Implemented only with evidence for all criteria.
5. Update architecture and design for material decisions, the roadmap for sequencing and README for developer workflows.

## Traceability across sessions

**Product → Milestone → Feature → Design → Code and tests → Verification → Status → Handoff**

1. Find the milestone, exit criteria and dependencies in the [roadmap](docs/roadmap.md).
2. Read the [feature register](docs/feature-register.md), linked specs and relevant [design notes](docs/design/README.md).
3. Inspect code, tests and Git status. Implement against the feature criteria.
4. Verify changes and update feature and milestone status from evidence.
5. Leave a checkpoint in the [handoff](docs/handoff.md) with IDs, files, results, remaining work and the next action.

Reconcile stale checkpoints with the working tree. A new session should be able to resume without prior chats.

## Session handoff

Update `docs/handoff.md` when pausing, switching models or finishing meaningful work. Distinguish pre-existing changes from your own.

## Conventions and safety

- Use ESM in scripts and explicit error handling.
- Keep static hosting and host-managed MicroRX hosting distinct.
- Do not commit secrets or modify .env files.
- Preserve other plugins and user data during deployment.
- Explain material architectural changes and obtain approval before changing an agreed direction.
