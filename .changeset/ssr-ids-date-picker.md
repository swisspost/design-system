---
'@swisspost/design-system-components': patch
---

Fixed `post-date-picker` rendering a calendar based on the current date on the server, which made the server-side rendered (SSR) HTML differ on every render. The calendar is now only created in the browser, so the inline variant shows no calendar until JavaScript is loaded.
