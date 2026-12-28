---
'@swisspost/design-system-components': patch
'@swisspost/design-system-components-react': patch
---

Made the SSR hydration ids (`s-id`, `c-id` and the hydration comments) the same on every request, so frameworks like Next.js no longer see a changed page on every render. Identical components on the same page now get the same ids and still hydrate correctly.
