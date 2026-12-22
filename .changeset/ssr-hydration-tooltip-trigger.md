---
'@swisspost/design-system-components': patch
---

Fixed a hydration error in server-side rendered (SSR) apps with the `post-tooltip-trigger` component. It no longer adds a `tabindex="0"` to content that can already receive focus, such as a button.
