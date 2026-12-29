import { defineConfig } from 'eslint/config';

import vitest from '@vitest/eslint-plugin';

export default defineConfig({
  name: 'post/vitest',
  files: ['**/*.{spec,test}.{js,jsx,mjs,cjs,ts,tsx,mts,cts}'],
  extends: [vitest.configs.recommended],
  languageOptions: {
    globals: vitest.environments.env.globals,
  },
  rules: {
    '@typescript-eslint/require-await': 'off',
  },
});
