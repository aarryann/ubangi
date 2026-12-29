# Runtime lifecycle

## Current static hosting

The build uses MicroRX compilation and browser assets. The plugin does not request a Node worker. Congo opens the HTML entry in a child WebView.

The source includes a placeholder MicroRX script URL and CDN UnoCSS reference. Inspect generated assets and verify offline behavior before claiming a self-contained build.

## Proposed host-managed target

If server behavior becomes necessary, define a separate build using `node-http`, host-provided CSR and a runtime declaration with a config path. Coordinate the protocol with MicroRX and Congo. Keep the static target available until the new target is verified.

Related records include UBG-BUILD-001 and UBG-PLG-001.
