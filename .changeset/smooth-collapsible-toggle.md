---
'@swisspost/design-system-components': patch
---

Fixed the `post-collapsible` jumping when it is toggled during its animation: the new animation now starts from the current height, with only the last toggle applying the final state. In addition, `toggle()` no longer rejects when the collapsible is hidden during its animation, and the `aria-expanded` attribute of its triggers is updated as soon as the state changes.