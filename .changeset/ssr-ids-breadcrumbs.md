---
'@swisspost/design-system-components': patch
---

Fixed `post-breadcrumbs` rendering a random id on the server, which made the server-side rendered (SSR) HTML differ on every render. The internal fallback id is now static.
