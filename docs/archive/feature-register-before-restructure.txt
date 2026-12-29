# Ubangi feature register

Track Ubangi-owned scope here. Keep IDs stable and link test files and exact test names. Cross-project CLAW integration belongs in Congo's register; reference the related Congo ID instead of duplicating its criteria.

## Status meanings

- **Implemented**: code meets the stated criteria and automated tests or platform verification cover them.
- **Partial**: some criteria are implemented, but gaps remain.
- **Planned**: not implemented.
- **Needs verification**: implementation exists but needs runtime/platform confirmation.
- **Dropped**: rejected or superseded.

| Feature ID | Category | Feature description | Acceptance criteria | Test file and ID | Implementation status |
|---|---|---|---|---|---|
| UBG-APP-001 | Application UI | Provide the Trading Cockpit interface. | Main page loads with the cockpit layout; responsive sections remain usable at supported viewport sizes; displayed values and controls have defined behavior. | TBD — UI tests | Partial |
| UBG-BUILD-001 | Build | Compile the MicroRX source and generate UnoCSS output. | `pnpm build` invokes the MicroRX compiler and UnoCSS; generated output contains an HTML entry and referenced assets. | `test/project.test.mjs` — `build emits the plugin entry, manifest, icon, and UnoCSS output` | Implemented |
| UBG-PLG-001 | CLAW plugin artifact | Produce and install a valid `trading-cockpit` plugin. | Build output contains a matching manifest, entry, icon, and local assets; deployment validates the artifact; unrelated plugins and persistent data are preserved. | `test/project.test.mjs` — `deployment validates an artifact and replaces only the matching plugin`; `invalid plugin entry is rejected before the installed plugin changes` | Implemented |
| UBG-PLG-002 | Deployment safety | Replace the installed plugin transactionally. | A staged copy is validated before replacement; previous plugin is restored if activation fails; temporary staging and backup folders are cleaned up after success. | `test/project.test.mjs` — `deployment restores the previous plugin if activation fails and cleans temporary directories` | Implemented |
| UBG-DEV-001 | Git hooks | Run lightweight checks before commit and project verification before push. | Setup is repeatable and preserves other hook configurations; pre-commit checks staged whitespace; pre-push runs `pnpm lint` and `pnpm test` (including build output verification). | `test/project.test.mjs` — `hook installer is repeatable and does not replace a custom hook path`, `pre-commit rejects staged whitespace errors`, `lint checks JavaScript syntax, trailing whitespace, and final newlines`, `pre-push runs pnpm lint and pnpm test`; `.githooks/pre-commit`, `.githooks/pre-push` | Implemented |

## Follow-up backlog

These items are tracked for later consideration and are not feature commitments. Promote an item into the feature table before implementation, with observable acceptance criteria and test references.

| Backlog ID | Follow-up | Related feature | Promotion trigger |
|---|---|---|---|
| UBG-TODO-001 | Tighten lint beyond JavaScript syntax and whitespace checks. | UBG-DEV-001 | Agree on additional lint rules and confirm the rollout does not create unrelated bulk changes. |
| UBG-TODO-002 | Plan a gradual formatting cleanup and formatter check. | UBG-DEV-001 | Choose a formatter configuration and a manageable set of files for the first rollout. |
| UBG-TODO-003 | Add browser-level responsive and interaction coverage for the Trading Cockpit. | UBG-APP-001 | Define supported viewport sizes and observable behavior for the page controls. |

## Traceability workflow

Create or update a record before implementing feature work. Add or update appropriate unit, integration, and/or end-to-end tests. Run relevant tests where supported, record blocked checks, and update status and exact test references before calling a feature complete.
