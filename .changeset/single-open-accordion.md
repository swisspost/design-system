---
'@swisspost/design-system-components': patch
---

Fixed the `post-accordion` keeping several items open when `multiple` is not set and the `collapsed` property of an item was changed programmatically: expanding an item this way now also collapses the other items. Also fixed the `aria-expanded` and `aria-controls` attributes of the `post-accordion-item` buttons not correctly reflecting the state of the item.