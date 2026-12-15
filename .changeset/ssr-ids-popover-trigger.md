---
'@swisspost/design-system-components': patch
---

Fixed `post-popover-trigger` generating a random id for a nested `post-popover` on the server, which made the server-side rendered (SSR) HTML differ on every render. The id is now only generated in the browser, so the server-side rendered HTML keeps the `aria-*` attributes of the trigger and uses the id of the popover if it has one. `role` and `tabindex` for triggers that are not focusable are set in the browser.
