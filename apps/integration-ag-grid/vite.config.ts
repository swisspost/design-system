import { defineConfig } from 'vite';

export default defineConfig({
  resolve: {
    // Makes the theme package use this app's copy of AG Grid, like in a real project.
    // Without it, the theme would use the copy installed in `packages/theme-ag-grid`,
    // so checking another AG Grid version here would test the grid and the theme with different versions.
    dedupe: ['ag-grid-community'],
  },
  server: {
    strictPort: true,
  },
});
