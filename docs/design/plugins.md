# Plugin model

## Current contract

The manifest ID is `trading-cockpit`. Its entry is `index.html` and its icon is `assets/icon.svg`. The manifest omits runtime, so Congo opens the page directly.

## Deployment

Validate the manifest and entry before replacing the matching plugin. Stage the copy, preserve existing `user-data/`, move the previous installation to backup and activate the stage. Restore the backup on activation failure. Leave other plugins untouched.

The local script accepts `UBANGI_PLUGIN_ROOT` for a test directory. Its default uses the current user's platform application-data location. Review the destination before running it.

Related records include UBG-PLG-001 and UBG-PLG-002.
