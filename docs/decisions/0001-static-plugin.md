# ADR 0001 — Keep the cockpit a static plugin

## Status

Accepted in the current design. Recorded during documentation migration.

## Context

The cockpit is an HTML-first preview with illustrative values. It should
also work as a standalone web application.

## Decision

Compile with MicroRX and UnoCSS and ship an HTML entry without a runtime
declaration. Congo opens it directly in a WebView.

## Alternatives

A host-managed MicroRX worker could support server behavior. It adds a
runtime contract and deployment requirements that the current preview needs
no server to satisfy.

## Consequences

Keep the static target available. Design a separate worker target if server
behavior becomes necessary. Verify generated assets and offline behavior
before claiming the build is self-contained.

## References

[Runtime design](../design/runtime.md) · [UBG-BUILD-001](../features/ubg-build-001-build.md)
