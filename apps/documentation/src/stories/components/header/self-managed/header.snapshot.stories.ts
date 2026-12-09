import type { StoryObj } from '@storybook/web-components-vite';
import { forceCompactAppearance } from '../../../../../.storybook/helpers';
import meta from './header.stories';

const { id, ...metaWithoutId } = meta;

export default {
  ...metaWithoutId,
  title: 'Snapshots/Header',
  parameters: {
    ...metaWithoutId.parameters,
    badges: [],
  },
};

type Story = StoryObj;

// Regression guard: main-nav and title without any global header slot must keep the compact 32px global header
// Compact appearance is forced because the default appearance renders 72px with and without the bug on desktop
export const MicrositeWithoutGlobalSlots: Story = {
  decorators: [forceCompactAppearance],
  args: {
    title: '[Microsite Title]',
    mainNav: true,
    globalNavPrimary: false,
    globalNavSecondary: false,
    targetGroup: false,
    postLogin: false,
    languageMenu: false,
    localNav: false,
  },
};
