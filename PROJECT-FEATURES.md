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
| UBG-BUILD-001 | Build | Compile the MicroRX source and generate UnoCSS output. | `pnpm build` invokes the MicroRX compiler and UnoCSS; generated output contains an HTML entry and referenced assets. | TBD — build output test | Partial |
| UBG-PLG-001 | CLAW plugin artifact | Produce and install a valid `trading-cockpit` plugin. | Build output contains a matching manifest, entry, icon, and local assets; deployment validates the artifact; unrelated plugins and persistent data are preserved. | TBD — deployment tests | Partial |
| UBG-PLG-002 | Deployment safety | Replace the installed plugin transactionally. | A staged copy is validated before replacement; previous plugin is restored if activation fails; temporary staging and backup folders are cleaned up after success. | TBD — failure/rollback tests | Partial |

## Traceability workflow

Create or update a record before implementing feature work. Add or update appropriate unit, integration, and/or end-to-end tests. Run relevant tests where supported, record blocked checks, and update status and exact test references before calling a feature complete.
