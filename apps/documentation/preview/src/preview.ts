import type { Preview } from '@storybook/web-components-vite';
import { extractArgTypes, extractComponentDescription } from '@kurbar/storybook-addon-docs-stencil';
import { format } from 'prettier';
import { DEFAULT_GLOBALS } from '@shared/globals';
import DocsLayout from '@preview/setup/page/layout';
import { copyDeepLink, viewFullScreen } from '@preview/integration/deep-links/canvas-actions';
import { startApplyingDeepLinks } from '@preview/integration/deep-links/deep-links';
import { withGlobals } from '@preview/integration/globals/with-globals';
import { withStoryRecords } from '@preview/integration/deep-links/with-story-records';
import { globalsApplier } from '@preview/integration/globals/globals-applier';
import { prettierOptions } from '@preview/setup/prettier-options';
import { resetComponents } from '@preview/setup/reset-sb-styled-components';
import '@preview/setup/register-web-components';
import '@preview/setup/sync-iframe-story-args';
import '@preview/integration/bridge/storybook-adapter';
import '@preview/setup/cypress-storybook/client';

import '@preview/setup/styles/preview.scss';

import { SyntaxHighlighter } from 'storybook/internal/components';
import scss from 'react-syntax-highlighter/dist/esm/languages/prism/scss';

import '@preview/authoring/demo-components/demo-button';
import '@preview/authoring/demo-components/demo-input';
import '@preview/authoring/demo-components/demo-label';
import '@preview/authoring/demo-components/demo-list';
import '@preview/authoring/demo-components/demo-list-item';
import '@preview/authoring/demo-components/demo-list-item-group';
import '@preview/authoring/demo-components/demo-span';

SyntaxHighlighter.registerLanguage('scss', scss);

globalsApplier.start();
startApplyingDeepLinks();

const preview: Preview = {
  decorators: [withGlobals, withStoryRecords],
  initialGlobals: { ...DEFAULT_GLOBALS },
  parameters: {
    options: {
      storySort: {
        method: 'alphabetical',
        order: [
          'Introduction',

          // Category - Getting Started
          'Getting Started',

          // Category - Packages
          'Packages',

          // Category - Foundations
          'Foundations',
          [
            'Logo',
            'Icons',
            'Palettes',
            'Typography',
            ['Overview'],
            'Layout',
            ['Breakpoints', 'Sections', 'Containers', 'Grid', 'Columns'],
          ],

          // Category - Raw Components (INTERNAL ONLY)
          'Raw Components',

          // Category - Components
          'Components',

          // Category - Utilities
          'Utilities',

          // Category - Templates
          'Templates',

          // Category - Guidelines
          'Guidelines',

          // Category - Accessibility (INTERNAL ONLY)
          'Accessibility Practices',

          // Category - Misc
          'Misc',
          ['Mission', 'Design Principles', 'Migration'],
        ],
      },
    },
    docs: {
      container: DocsLayout,
      canvas: {
        additionalActions: [
          {
            title: 'View full screen',
            onClick: viewFullScreen,
          },
          {
            title: 'Copy deep link',
            onClick: copyDeepLink,
          },
        ],
      },
      argTypes: {
        sort: 'requiredFirst',
      },
      source: {
        excludeDecorators: true,
        dark: true,
        transform: (snippet: string) => format(snippet, prettierOptions),
      },
      components: resetComponents,
      extractArgTypes,
      extractComponentDescription,
    },
    actions: { argTypesRegex: '^on[A-Z].*' },
    controls: {
      hideNoControlsWarning: true,
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    },
  },
};

export default preview;
