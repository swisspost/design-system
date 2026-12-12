---
'@swisspost/design-system-components': patch
---

Fixed tree-shaking of the components in Angular applications. Apps that import single standalone components (e.g. `PostBanner`) no longer bundle every component of the design system.
