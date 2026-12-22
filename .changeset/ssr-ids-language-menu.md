---
'@swisspost/design-system-components': patch
---

Fixed `post-language-menu` rendering random ids on the server, which made the server-side rendered (SSR) HTML differ on every render. The internal ids are now static.
