---
'@swisspost/design-system-components': patch
---

Fixed `post-accordion-item` rendering a random id on the server, which made the server-side rendered (SSR) HTML differ on every render. The internal id is now static.
