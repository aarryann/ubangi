# ADR 0002 — Stage local deployment and preserve data

## Status

Accepted direction. Staged-copy validation remains open under UBG-PLG-002.

## Context

Local deployment replaces a plugin in the user's Congo directory. A failed
replacement must leave the prior installation recoverable.

## Decision

Validate the source artifact, copy it to a staging directory, preserve the
existing plugin's `user-data/`, and move the old installation to a backup
before activation. Restore the backup on activation failure. Leave unrelated
plugins untouched.

## Alternatives

Copying directly over the installed directory is simpler but can leave a
partial installation after failure. Replacing the whole plugin root would
risk unrelated installations.

## Consequences

The script needs temporary space and must report a preserved backup if
restoration fails. The spec also requires validation of the staged copy.
The current source validation does not establish that additional check.

## References

[Plugin design](../design/plugins.md) · [UBG-PLG-001](../features/ubg-plg-001-claw-plugin-artifact.md) ·
[UBG-PLG-002](../features/ubg-plg-002-deployment-safety.md)
