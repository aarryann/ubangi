# PLG-01 — Validate the staged copy

Status — Proposed, M3.

## Parent

[UBG-PLG-002](../features/ubg-plg-002-deployment-safety.md) AC1.

## Slice

Validate the copied artifact before moving the existing installation to backup.
A failed staged validation must leave the installed plugin untouched.

## Verification

Use the deployment API with a temporary root and an injected copy failure or
corrupted staged entry. See the [TDD plan](../testing/plans/staged-validation.md).
