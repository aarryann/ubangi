# Product context

## Product and ownership

Ubangi is an HTML-first Trading Cockpit application intended for web use and CLAW hosting. It uses MicroRX and UnoCSS.

| Project | Responsibility |
|---|---|
| Ubangi | Cockpit UI, sample data, build configuration, plugin manifest and local deployment script. |
| MicroRX | Compiler and browser runtime. |
| Congo | CLAW desktop host and plugin lifecycle. |
| Merrimack | Package publication and catalog delivery. |

Each repository owns its implementation and tests. Cross-project requirements link to the owning register.

## Product principles

- Keep the cockpit usable as a standalone web application and a CLAW plugin.
- Preserve application data and unrelated plugins during local deployment.
- Keep the plugin manifest and generated package metadata distinct.
- Make illustrative market values explicit until a data integration is defined.

## Initial scope

Build the Trading Cockpit as a static WebView plugin. The manifest identifies `trading-cockpit` with an HTML entry and icon. No MicroRX worker is requested.

## Longer-term direction

Improve responsive behavior and interaction coverage. A host-managed MicroRX target can be designed separately when server behavior is needed.

## Deferred scope

Live market data, privileged native access and a host-managed Node worker are outside the current static plugin scope. Do not claim the preview is a trading execution system.

## Success

The build produces a valid entry, manifest, icon and styles. Deployment replaces only the matching plugin, preserves its user data and restores the previous installation on failure.

## Users and objectives

Users need a readable cockpit with clearly defined controls. Developers need repeatable builds, safe deployment and observable browser checks. Current values are illustrative.
