---
'@swisspost/design-system-components': patch
---

Fixed the back-to-top button to move keyboard focus to the main content, ignoring landmarks with `hidden` or `inert` attributes and falling back to the page body when none remain.
Focus also moves when the focused button disappears after scrolling up manually.
