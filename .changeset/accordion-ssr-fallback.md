---
'@swisspost/design-system-components': patch
---

Fixed the server-side rendering of the `post-accordion` without the `multiple` property. When rendered with the hydrate module, only the first expanded item now stays expanded. When rendered through the React components, the content of the other items is now removed from the tab order and the accessibility tree until the page is hydrated. The fallback also keeps working when an accordion item contains another collapsed element, such as a nested accordion.
