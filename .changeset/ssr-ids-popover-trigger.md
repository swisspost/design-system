---
'@swisspost/design-system-components': patch
---

Fixed `post-popover-trigger` generating a random id for a nested `post-popover` on the server, which made the server-side rendered (SSR) HTML differ on every render. The trigger is now only set up in the browser.
