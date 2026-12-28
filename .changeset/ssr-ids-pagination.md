---
'@swisspost/design-system-components': patch
---

Fixed `post-pagination` rendering a random id on the server, which made the server-side rendered (SSR) HTML differ on every render. The unused id on the internal `nav` element was removed.
