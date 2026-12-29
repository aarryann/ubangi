# Workspace and build layout

## Source and output

`src/index.html` contains the cockpit preview, `src/manifest.json` the plugin metadata and `src/assets/` the icon. `microrx.json` configures the compiler. UnoCSS generates styles from source classes.

`pnpm build` creates `dist/` with the compiled entry, manifest, assets and CSS. Build before deploying to avoid stale output. Keep generated files separate from source and user data.

Related records include UBG-BUILD-001 and UBG-DEV-001.
