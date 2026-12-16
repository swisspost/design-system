---
'@swisspost/design-system-components': patch
---

Fixed `post-date-picker` rendering a calendar based on the current date on the server, which made the server-side rendered (SSR) HTML differ on every render. The calendar is now only created in the browser. The inline variant renders a placeholder with the size of the calendar on the server and while it hydrates, so the layout does not shift or flash when the calendar appears.
