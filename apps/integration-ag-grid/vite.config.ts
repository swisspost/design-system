import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

/**
 * The app runs against the newest supported AG Grid major by default.
 * `--mode oldest` swaps every `ag-grid-community` import for the `ag-grid-community-oldest`
 * alias package, including the one inside `@swisspost/design-system-theme-ag-grid`,
 * so the theme is tested with the oldest and the newest supported major.
 *
 * The alias points to this app's own copy of the package, because the theme package
 * cannot resolve `ag-grid-community-oldest` from its own location.
 */
const oldestAgGrid = fileURLToPath(
  new URL('./node_modules/ag-grid-community-oldest', import.meta.url),
);

export default defineConfig(({ mode }) => ({
  // separate dependency caches, so both versions can run side by side
  cacheDir: `node_modules/.vite-${mode}`,
  resolve: {
    alias: mode === 'oldest' ? [{ find: /^ag-grid-community$/, replacement: oldestAgGrid }] : [],
  },
  server: {
    strictPort: true,
  },
}));
