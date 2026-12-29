import { defineConfig, globalIgnores } from 'eslint/config';

import post from '@swisspost/design-system-eslint-config/base';
import postVitest from '@swisspost/design-system-eslint-config/vitest';

export default defineConfig(
  globalIgnores(['dist/', 'out-tsc/', 'eslint.play.js']),
  post,
  postVitest,

  // Pre-existing debt. Drop once sources are clean.
  {
    rules: {
      '@typescript-eslint/no-unsafe-argument': 'off',
      '@typescript-eslint/no-unsafe-enum-comparison': 'off',
      '@typescript-eslint/no-unsafe-return': 'off',
    },
  },
);
