# UBG-PLG-002 — Staged validation TDD plan

## Scope

[PLG-01](../../tickets/plg-01-staged-validation.md), AC1.

## Seam

Call `deployPlugin` with temporary source and plugin roots. Inject a filesystem
copy that leaves an invalid entry in staging. Inspect the installed plugin.

## Planned cycles

| Behavior | Expected red | Smallest green | Evidence |
|---|---|---|---|
| Reject invalid staged artifact before replacement | Deployment accepts the invalid copy | Validate the staging directory before backup | Planned |
| Clean failed staging | A failed validation leaves temporary files | Clean staging on failure | Planned |

Reuse the existing rollback test for activation failures. Refactor after green
and record actual commands and results when executed.
