---
'@swisspost/design-system-components': patch
---

Updated the `post-collapsible` to no longer set inline styles on its host. Its content is now hidden when it is collapsed, so styles applied to the `post-collapsible` element itself, such as padding or borders, stay visible in the collapsed state. This also fixes overflowing content, such as focus outlines, being clipped when the collapsible is initially expanded.
