# Feature register

The authoritative Ubangi feature records. Congo owns host installation and runtime behavior. Link cross-project requirements to the owning register.

## Status meanings

- **Planned** — implementation has not started.
- **Partial** — some acceptance criteria remain unmet.
- **Needs verification** — implementation exists but required verification is outstanding.
- **Implemented** — all criteria have automated evidence or documented platform verification.
- **Dropped** — explicitly rejected or superseded.

## Evidence conventions

Paths are relative to Ubangi. Test references are pointers, not proof of a passing run. Existing statuses are carried forward from the [previous register](archive/feature-register-before-restructure.txt). Record actual commands, results and blockers in the handoff or a linked verification record.

## Records

| # | Epic | Feature ID | Category | Feature description | Acceptance criteria | Test file and ID | Implementation status |
|---|---|---|---|---|---|---|---|
| 1 | Trading Cockpit | UBG-APP-001 | Application UI | Provide the Trading Cockpit interface. | Main page loads with the cockpit layout; responsive sections remain usable at supported viewport sizes; displayed values and controls have defined behavior. | TBD — UI tests | Partial |
| 2 | Build and assets | UBG-BUILD-001 | Build | Compile the MicroRX source and generate UnoCSS output. | `pnpm build` invokes the MicroRX compiler and UnoCSS; generated output contains an HTML entry and referenced assets. | `test/project.test.mjs` — `build emits the plugin entry, manifest, icon, and UnoCSS output` | Implemented |
| 3 | Plugin delivery | UBG-PLG-001 | CLAW plugin artifact | Produce and install a valid `trading-cockpit` plugin. | Build output contains a matching manifest, entry, icon, and local assets; deployment validates the artifact; unrelated plugins and persistent data are preserved. | `test/project.test.mjs` — `deployment validates an artifact and replaces only the matching plugin`; `invalid plugin entry is rejected before the installed plugin changes` | Implemented |
| 4 | Plugin delivery | UBG-PLG-002 | Deployment safety | Replace the installed plugin transactionally. | A staged copy is validated before replacement; previous plugin is restored if activation fails; temporary staging and backup folders are cleaned up after success. | `test/project.test.mjs` — `deployment restores the previous plugin if activation fails and cleans temporary directories` | Implemented |
| 5 | Developer workflow | UBG-DEV-001 | Git hooks | Run lightweight checks before commit and project verification before push. | Setup is repeatable and preserves other hook configurations; pre-commit checks staged whitespace; pre-push runs `pnpm lint` and `pnpm test` (including build output verification). | `test/project.test.mjs` — `hook installer is repeatable and does not replace a custom hook path`, `pre-commit rejects staged whitespace errors`, `lint checks JavaScript syntax, trailing whitespace, and final newlines`, `pre-push runs pnpm lint and pnpm test`; `.githooks/pre-commit`, `.githooks/pre-push` | Implemented |

## Uncommitted follow-ups

Promote an item to a feature record before implementation.

| ID | Follow-up | Related feature | Promotion trigger |
|---|---|---|---|
| UBG-TODO-001 | Tighten lint beyond JavaScript syntax and whitespace checks. | UBG-DEV-001 | Agree on additional lint rules and confirm the rollout does not create unrelated bulk changes. |
| UBG-TODO-002 | Plan a gradual formatting cleanup and formatter check. | UBG-DEV-001 | Choose a formatter configuration and a manageable set of files for the first rollout. |
| UBG-TODO-003 | Add browser-level responsive and interaction coverage for the Trading Cockpit. | UBG-APP-001 | Define supported viewport sizes and observable behavior for the page controls. |

## Design coverage map

| Design | Feature coverage |
|---|---|
| [Workspace](design/workspace.md) | UBG-BUILD-001, UBG-DEV-001 |
| [Plugins](design/plugins.md) | UBG-PLG-001–002 |
| [Runtime](design/runtime.md) | UBG-BUILD-001, UBG-PLG-001 |
| [Marketplace](design/marketplace.md) | UBG-PLG-001 |
| [Security](design/security.md) | UBG-PLG-001–002 |
| [Application services](design/platform-services.md) | UBG-APP-001 |
| [Integrations](design/integrations.md) | UBG-BUILD-001, UBG-PLG-001–002 |

Congo and Merrimack integration requirements remain in their own registers.
