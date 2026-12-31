# Historical verification baseline

The [previous handoff](../handoff.md) reports that `pnpm lint` and seven targeted
deployment and workflow tests passed during the earlier documentation pass.
The build test was not run because it regenerates `dist/`. The platform was
not recorded in that checkpoint.

Feature statuses were carried forward from the register except UBG-PLG-002.
Its staged-copy validation criterion remains open after source review. The
existing rollback test covers activation failure and cleanup. No historical
red-green run is documented for the new staged-validation plan.
