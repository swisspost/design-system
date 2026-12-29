import { defineVitestConfig } from '@stencil/vitest/config';
import { stencilVitestPlugin } from '@stencil/vitest/plugin';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));

export default defineVitestConfig({
  plugins: [stencilVitestPlugin()],
  stencilConfig: path.resolve(root, 'stencil.config.ts'),
  resolve: {
    alias: {
      '@': `${path.resolve(root, 'src')}/`,
      '@root': `${root}/`,
    },
  },
  test: {
    projects: [
      {
        test: {
          name: 'unit',
          include: ['prebuild.spec.ts', '.config/rollup-plugin.air-datepicker-locale.spec.ts'],
          environment: 'node',
          globals: true,
          unstubGlobals: true,
        },
      },
      {
        test: {
          name: 'spec',
          include: ['src/**/*.spec.{ts,tsx}'],
          environment: 'jsdom',
          globals: true,
          unstubGlobals: true,
          setupFiles: ['./src/test-setup.ts'],
        },
      },
    ],
  },
});
