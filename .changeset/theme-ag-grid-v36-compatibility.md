---
'@swisspost/design-system-theme-ag-grid': minor
---

Added support for AG Grid v34, v35 and v36. AG Grid v33 is still supported. If you upgrade to AG Grid v36:

- AG Grid v36 requires TypeScript 5.8.3 or higher.
- If you have custom CSS that targets AG Grid's classes, check it against the [AG Grid 36 upgrade guide](https://www.ag-grid.com/javascript-data-grid/upgrading-to-ag-grid-36/). Many container classes were renamed, and the theme and RTL classes moved to a parent element, so `.ag-root-wrapper.ag-rtl` becomes `.ag-rtl .ag-root-wrapper`.
