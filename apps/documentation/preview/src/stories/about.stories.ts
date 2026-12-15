import { StoryObj } from '@storybook/web-components-vite';
import { MetaExtended } from '@preview/authoring/types/storybook';

const meta: MetaExtended = {
  id: '25eddfb4-20fb-4e1a-a11a-18c4b85de4cb',
  title: 'About',
  parameters: {
    badges: [],
  },
};

export default meta;

type Story = StoryObj;

export const Default: Story = {};
