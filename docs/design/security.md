# Security and data boundaries

## Trust boundaries

The deploy script operates on the user's filesystem. Validate the plugin ID and relative entry path before replacing files. Congo owns host permissions and WebView restrictions.

## Required controls

Preserve existing user data and unrelated plugin directories. Test rollback on activation failure. Do not add native access or secrets to the static payload. Review external CDN dependencies and filesystem path handling before distributing untrusted packages.

Related records include UBG-PLG-001 and UBG-PLG-002.
