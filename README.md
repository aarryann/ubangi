# Ubangi developer guide

Ubangi is the Trading Cockpit design app and a CLAW plugin example. The current page is a design preview with sample values. Its manifest has no `runtime` declaration, so Congo treats it as a direct WebView plugin; it does not start a Node worker.

## The river

The Ubangi (Oubangui) River is formed by the Uele and Mbomou rivers, runs along borders in Central Africa, and joins the Congo as its major northern tributary. It is also navigable to Bangui, linking communities along its course; the project name is a tribute to that regional role. ([FAO](https://www.fao.org/4/t0473e/t0473e13.htm), [Columbia Encyclopedia via Infoplease](https://www.infoplease.com/encyclopedia/places/africa/physical-geography/ubangi))

## Commands

| Command | Purpose | Output or action |
|---|---|---|
| `pnpm install` | Install the local MicroRX link and UnoCSS tools. | Dependencies in `node_modules/`. |
| `pnpm run build` | Compile the app with MicroRX and generate UnoCSS. | `dist/` with the entry, plugin manifest, icon, compiled assets, and styles. |
| `pnpm run deploy` | Validate and deploy `dist/` to the current user's Congo plugin folder. | Replaces only `trading-cockpit`; preserves its `user-data/` folder. |
| `pnpm lint` | Run JavaScript syntax and whitespace checks. | No generated output. |
| `pnpm test` | Verify build and transactional deploy behavior. | Test results. |
| `pnpm hooks:install` | Install this repository's Git hooks. `pnpm install` also runs it through `prepare`. | Configures `.githooks/` while preserving a different configured hooks path. |

Run `pnpm run build` before `pnpm run deploy` so the deploy command does not use stale `dist/` output. The package command deploys the configured `trading-cockpit` ID from `dist/`. For a different ID/source, call the script directly: `node scripts/deploy.mjs <plugin-id> <source-directory>`.

## Build and plugin manifest

The MicroRX build configuration is [microrx.json](./microrx.json). The plugin manifest source is [src/manifest.json](./src/manifest.json); the build copies it into `dist/manifest.json`.

The current manifest is:

```json
{
  "schemaVersion": 1,
  "id": "trading-cockpit",
  "name": "Trading Cockpit",
  "version": "1.0.0",
  "entry": "index.html",
  "icon": "assets/icon.svg",
  "capabilities": {
    "storage": true,
    "events": [],
    "network": [],
    "filesystem": []
  }
}
```

There is no `runtime` field, so Congo opens `index.html` directly. The MicroRX compiler still emits browser-side compiled assets; this plugin does not request a MicroRX Node HTTP worker. Keep the manifest ID, deploy ID, and folder name the same.

## Deploy locally to Congo

By default the deploy script uses the current user's plugin directory:

- macOS: `~/Library/Application Support/com.microrx.desktop/plugins/`
- Windows: `%APPDATA%\com.microrx.desktop\plugins\`
- Linux: `$XDG_DATA_HOME/com.microrx.desktop/plugins/` or `~/.local/share/com.microrx.desktop/plugins/`

Set `UBANGI_PLUGIN_ROOT` to use a temporary or test directory. The deploy script validates `manifest.json` and its entry, stages the replacement, keeps existing `user-data/`, and restores the previous plugin if activation fails.

## Create a marketplace package with Merrimack

`pnpm run build` creates the payload directory. From the Merrimack project directory, run its publisher to create the ZIP and hash metadata:

```sh
cd ../merrimack
pnpm run package:publish -- \
  --source ../ubangi/dist \
  --id trading-cockpit \
  --kind plugin \
  --version 1.0.0 \
  --platform any \
  --arch any \
  --base-url http://127.0.0.1:8787/artifacts
```

This creates the ZIP, a generated `package-manifest.json`, and a catalog-ready `package-record.json`. `src/manifest.json` remains inside the ZIP and describes the plugin to Congo; it is different from the generated package manifest. Publishing does not add the record to a startup catalog.

## Current design boundary

The page displays illustrative values and is not connected to live market data. The source currently has a placeholder MicroRX script URL and a CDN UnoCSS runtime reference; inspect the generated `dist/index.html` and asset paths before treating browser interactions as complete. The product direction is to make the app MicroRX-language driven after the base CLAW runtime is established. At that point, create a separate host-managed build manifest using `server.adapter: "node-http"`, set `server.clientRuntime: "host"`, and add a MicroRX runtime declaration to the plugin manifest. Do not add those fields while keeping this as a direct static plugin.

## Project records

- [Agent instructions](AGENTS.md) describe the development workflow.
- [Product context](docs/product-context.md) explains scope and ownership.
- [Architecture](docs/architecture.md) records system boundaries.
- [Design notes](docs/design/README.md) describe contracts and proposals.
- [Roadmap](docs/roadmap.md) sequences milestones.
- [Documentation map](docs/README.md) links the workflow records.
- [Feature register](docs/feature-register.md) indexes specs and status.
- [Session handoff](docs/handoff.md) records the latest checkpoint.
