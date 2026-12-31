# Architecture

## Boundaries

Ubangi owns the cockpit UI and build/deployment scripts. MicroRX compiles the app. Congo hosts the resulting plugin. Merrimack creates marketplace archives and integrity metadata.

## Application and hosting

`src/index.html` contains the cockpit preview. `src/manifest.json` describes the plugin and icon. `microrx.json` configures compilation and asset handling. The current source includes a placeholder MicroRX script URL and CDN UnoCSS loading. Verify generated assets before claiming offline support.

## Runtime lifecycle

[ADR 0001](decisions/0001-static-plugin.md) records the static target. The manifest has no runtime declaration. Congo opens the HTML entry directly in a WebView. A future host-managed target would need a separate build config and explicit runtime declaration.

## Data ownership

Current values are illustrative. The deploy script preserves the installed plugin's `user-data/` directory during replacement. Define persistent application storage and migration behavior before adding real data.

## Security boundaries

`scripts/deploy.mjs` validates manifest identity and entry paths, stages a copy, backs up the existing plugin and restores it if activation fails. [ADR 0002](decisions/0002-staged-deployment.md) records the deployment direction and staged-validation gap. The host owns native permissions. Local validation does not establish a complete sandbox.

## Future decisions

Define supported viewports and control behavior before expanding UI verification. Review remote asset dependencies and permission requirements before any live data integration.

## System layers

Source HTML and assets feed the MicroRX and UnoCSS builds. The generated `dist/` contains the plugin payload. Local deployment and marketplace publication are separate paths.

See [design notes](design/README.md) for detailed contracts.
