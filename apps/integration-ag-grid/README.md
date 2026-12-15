# AG Grid integration

Test app for [`@swisspost/design-system-theme-ag-grid`](../../packages/theme-ag-grid).
It renders one grid with the Swiss Post theme and runs Playwright tests against it.
It uses the theme through its package name, the same way our users do.

## Scripts

```bash
pnpm start      # serves the test page on port 9230
pnpm e2e        # runs the tests
pnpm e2e:watch  # opens the Playwright UI
```

## Test states

Query parameters render the states under test:

- `?rtl` renders the grid right to left
- `?overlay=loading` shows the loading overlay
- `?overlay=no-rows` shows the no-rows overlay

## Checking another AG Grid version

The tests run against the AG Grid version installed in this app, which is the newest one the theme supports.
When you change the supported range of the theme, check the other versions by hand:

1. Commit or stash your other changes first, because step 4 resets `package.json` and the lockfile
2. Install the version you want to check in this app, for example `pnpm add ag-grid-community@33`
3. Run `pnpm e2e` and take screenshots of the test page with `pnpm start`
4. Undo the change with `git checkout package.json ../../pnpm-lock.yaml` and run `pnpm install`
5. Add the results to your pull request

The `dedupe` setting in `vite.config.ts` makes sure the theme uses the same AG Grid version as the app during this check.

## Writing tests

The tests use ARIA roles, labels and AG Grid's `col-id` and `row-index` attributes rather than CSS classes, because AG Grid renamed many of its classes in v36.
This way the same tests also work with older AG Grid versions.
