---
'@swisspost/design-system-components': patch
---

Fixed `post-pagination` not re-measuring its available space when `page`, `pageSize` or `collectionSize` changed, so a stale number of visible pages could be shown until the next user interaction.
