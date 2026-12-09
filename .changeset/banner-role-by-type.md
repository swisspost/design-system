---
'@swisspost/design-system-components': patch
'@swisspost/design-system-documentation': patch
---

Fixed `post-banner` always using `role="alert"`, which made screen readers interrupt the user for every banner. Only error banners now use `role="alert"`, all other types use `role="status"` and are announced politely.
