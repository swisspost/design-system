---
'@swisspost/design-system-components': patch
---

Fixed `post-collapsible-trigger` generating a random id for a nested `post-collapsible` on the server, which made the server-side rendered (SSR) HTML differ on every render. The id is now only generated in the browser.
