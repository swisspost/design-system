# AG Grid integration

Test app for [`@swisspost/design-system-theme-ag-grid`](../../packages/theme-ag-grid).
It renders one grid with the Swiss Post theme and runs Playwright tests against it.

## AG Grid versions

The theme supports several AG Grid majors, so every test runs against the newest and the oldest supported one:

- `pnpm start` runs the app with the newest major (`ag-grid-community`) on port 9230
- `pnpm start:oldest` runs it with the oldest major (`ag-grid-community-oldest`) on port 9231

In `oldest` mode, Vite replaces every `ag-grid-community` import with the `ag-grid-community-oldest` alias package (see `vite.config.ts`).
The Playwright projects are named after the installed majors, for example `ag-grid-v36` and `ag-grid-v33`.

When the supported range of `@swisspost/design-system-theme-ag-grid` changes, update:

- the versions of `ag-grid-community` and `ag-grid-community-oldest` in `package.json`
- the `allowedVersions` cap of the `ag-grid-community-oldest` rule in the root `renovate.json`

## Test states

Query parameters render the states under test:

- `?rtl` renders the grid right to left
- `?overlay=loading` shows the loading overlay
- `?overlay=no-rows` shows the no-rows overlay

## Tests

```bash
pnpm e2e        # runs all tests against both AG Grid versions
pnpm e2e:watch  # opens the Playwright UI
```

The tests use ARIA roles, labels and AG Grid's `col-id` and `row-index` attributes rather than CSS classes, because AG Grid renamed many of its classes in v36.
