import { defineConfig } from 'eslint/config';

import { fixupConfigRules } from '@eslint/compat';
import react from 'eslint-plugin-react';

export default defineConfig({
  name: 'post/react',
  extends: fixupConfigRules(react.configs.flat.recommended),
  settings: {
    react: {
      version: 'detect',
    },
  },
});
