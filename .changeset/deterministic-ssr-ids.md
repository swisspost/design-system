---
'@swisspost/design-system-components': patch
---

Fixed non-deterministic server-side rendered (SSR) HTML caused by randomly generated ids, so the same content now always renders the same markup:

- `post-accordion-item`, `post-breadcrumbs` and `post-language-menu` use static ids for their internal elements, which are unique within their shadow root.
- `post-pagination` no longer sets an unused id on its internal `nav` element.
- `post-tab-item`, `post-tab-panel` and `post-listbox-option` no longer render a generated id on the server. An `id` set by the consumer is still used, otherwise the id is generated in the browser on hydration.

Note: the Stencil hydration ids (`s-id`, `c-id`) can still differ between renders.
