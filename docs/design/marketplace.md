# Marketplace publication

## Current handoff

Build `dist/` and publish the payload through Merrimack with ID `trading-cockpit`, kind `plugin` and matching version. Use `any` for both target fields for a universal package.

Merrimack creates the ZIP, per-file manifest and catalog record. The app's `manifest.json` describes the plugin. Catalog promotion is a separate reviewed step. See [README](../../README.md) for the command.

## Intended verification

Verify the generated record and package hashes in Merrimack, then test installation and launch in Congo. Publication alone does not verify host behavior.

Related record: UBG-PLG-001.
