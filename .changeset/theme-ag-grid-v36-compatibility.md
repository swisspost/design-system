---
'@swisspost/design-system-theme-ag-grid': minor
---

Added support for AG Grid v34, v35, v36 and v37. AG Grid v33 is still supported from version 33.3.2. If you upgrade to AG Grid v36 or v37:

- AG Grid v36 requires TypeScript 5.8.3 or higher, v37 requires TypeScript 5.9.3 or higher.
- If you have custom CSS that targets AG Grid's classes, check it against the upgrade guides for [v36](https://www.ag-grid.com/javascript-data-grid/upgrading-to-ag-grid-36/) and [v37](https://www.ag-grid.com/javascript-data-grid/upgrading-to-ag-grid-37/). In v36 many container classes were renamed, and the theme and RTL classes moved to a parent element, so `.ag-root-wrapper.ag-rtl` becomes `.ag-rtl .ag-root-wrapper`. In v37 also check your own borders on cells and rows, because AG Grid draws them differently.
