# UBG-APP-001 — Browser verification plan

## Scope

[APP-01](../../tickets/app-01-browser-behavior.md). Supported viewports and
control behavior require agreement before checks are written.

## Seam

Open the built page in a browser. Observe layout, keyboard navigation and
control outcomes through the rendered interface.

## Planned checks

- Confirm the main cockpit loads with illustrative values.
- Check responsive sections at the agreed viewport sizes.
- Verify each agreed control outcome and relevant keyboard access.

Use focused failing browser checks for missing behavior, then implement and
refactor. Record actual results and distinguish native WebView verification.
