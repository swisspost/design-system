---
'@swisspost/design-system-components': patch
---

Fixed `post-tabs`, `post-tab-item` and `post-tab-panel` rendering random ids and empty `aria-controls` / `aria-labelledby` values on the server, which made the server-side rendered (SSR) HTML differ on every render.

`post-tabs` now sets the ids and the ARIA links of its tabs and panels. Existing ids are kept, otherwise they are derived from the `id` of the `post-tabs` and the tab name (e.g. `my-tabs-tab-first`), or generated in the browser if there is none. `post-tab-item` and `post-tab-panel` no longer render an `id` themselves, so an `id` set by the consumer is no longer replaced.

Behavior change: `post-tabs` now always sets `aria-controls` on the tabs and `aria-labelledby` on the panels. Values set by the consumer on these attributes are overwritten.
