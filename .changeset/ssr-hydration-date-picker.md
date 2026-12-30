---
'@swisspost/design-system-components': patch
'@swisspost/design-system-documentation': patch
---

Fixed `post-date-picker` causing a hydration error in server-side rendered (SSR) React apps, because it always set `inputmode="numeric"` on its input. It now only sets `inputmode` and `placeholder` when they are missing, so you can add them to the input yourself to avoid the hydration error. The documentation explains this in a new server-side rendering section.
