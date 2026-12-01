import { StoryObj } from '@storybook/web-components-vite';
import { MetaExtended } from '@preview/authoring/types/storybook';

const meta: MetaExtended = {
  id: 'Introduction',
  title: 'Introduction',
  parameters: {
    badges: [],
  },
};

export default meta;

type Story = StoryObj;

export const Default: Story = {};
