---
'@swisspost/design-system-components': patch
---

Fixed non-deterministic server-side rendered (SSR) HTML caused by randomly generated ids, so the same content now always renders the same markup:

- `post-accordion-item`, `post-breadcrumbs` and `post-language-menu` use static ids for their internal elements, which are unique within their shadow root.
- `post-pagination` no longer sets an unused id on its internal `nav` element.
- `post-tabs` now sets the ids and the `aria-controls` / `aria-labelledby` links of its tabs and panels. Existing ids are kept, otherwise they are derived from the `id` of the `post-tabs` and the tab name (e.g. `my-tabs-tab-first`), or generated in the browser if there is none. `post-tab-item` and `post-tab-panel` no longer render an `id` themselves, so an `id` set by the consumer is no longer replaced, and no empty ARIA references are rendered on the server.
- `post-listbox-option` no longer renders a generated id. The id needed for `aria-activedescendant` is added by `post-listbox` when an option becomes active.
- `post-autocomplete` derives the ids of the listbox and the label from the `id` of the input (e.g. `country-listbox`). Without an input id, they are generated in the browser only.
- `post-collapsible-trigger` generates the id of a nested `post-collapsible` in the browser only.
- `post-popover-trigger` and `post-date-picker` set up their trigger and calendar in the browser only. The calendar of `post-date-picker` depends on the current date, so it can no longer be part of the server output.

Note: the Stencil hydration ids (`s-id`, `c-id`) can still differ between renders.
