---
'@swisspost/design-system-components': patch
---

Fixed `post-autocomplete`, `post-listbox` and `post-listbox-option` rendering random ids on the server, which made the server-side rendered (SSR) HTML differ on every render.

`post-autocomplete` now derives the ids of the listbox and the label from the `id` of the input (e.g. `country-listbox`), or generates them in the browser if there is none. `post-listbox-option` no longer renders an id, `post-listbox` adds the id needed for `aria-activedescendant` when an option becomes active.
