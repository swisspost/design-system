---
'@swisspost/design-system-components': patch
---

Fixed the `post-collapsible-trigger` only updating its `aria-expanded` attribute once the animation of its collapsible has finished, so assistive technologies now announce the new state as soon as the trigger is activated.
