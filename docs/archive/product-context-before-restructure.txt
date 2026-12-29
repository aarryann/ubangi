# Ubangi project context

Ubangi is an HTML-first application intended to run as a web app and as a CLAW plugin. It is built with MicroRX and UnoCSS. The source currently includes a Trading Cockpit screen, a MicroRX manifest, and a deployment script.

## Project relationships

- **CLAW/Congo** is the desktop host and plugin container. Its project-wide decisions and cross-project milestones are tracked in [Congo's context](../congo/CLAW-CONTEXT.md) and [feature register](../congo/CLAW-FEATURES.md).
- **MicroRX** provides the compiler/runtime used by this project.
- **Ubangi** owns its UI, build configuration, and plugin artifact/deployment behavior.

## Current implementation snapshot

- `src/index.html` is a MicroRX cockpit page with inline styles and UnoCSS runtime loading from a CDN.
- `src/manifest.json` identifies `trading-cockpit` and declares the plugin entry and icon.
- `microrx.json` describes the MicroRX build inputs and assets.
- `scripts/deploy.mjs` validates a plugin manifest and transactionally replaces the matching plugin directory under the configured CLAW data location.
- `package.json` exposes a build script and a deploy script. No automated tests were found in the project during setup of this context.

When resuming, inspect the current source and deployment configuration; this note is an orientation aid, not a guarantee that the snapshot is current.
