---
'@swisspost/design-system-components': patch
---

Updated the `post-collapsible` to also emit the `postToggle` event when its `collapsed` property is changed programmatically, so that listeners such as a parent `post-accordion` are notified of every state change.
