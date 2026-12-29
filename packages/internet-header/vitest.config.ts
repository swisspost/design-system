import { defineVitestConfig } from '@stencil/vitest/config';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));

export default defineVitestConfig({
  stencilConfig: resolve(root, 'stencil.config.ts'),
  resolve: {
    alias: {
      '@': `${resolve(root, 'src')}/`,
      '@root': `${root}/`,
    },
  },
  test: {
    include: ['src/**/*.spec.{ts,tsx}'],
    environment: 'stencil',
    environmentOptions: {
      stencil: {
        domEnvironment: 'jsdom',
      },
    },
    globals: true,
    unstubGlobals: true,
    setupFiles: ['./src/tests/setup-tests.ts'],
  },
});
