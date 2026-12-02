import type { StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import { MetaExtended } from '@preview/authoring/types/storybook';

const meta: MetaExtended = {
  id: 'cfdf83ff-efa7-4b3c-ac91-6898c4f88701',
  title: 'Utilities/Elevation',
  tags: ['keyword:Shadow'],
  parameters: {
    badges: [],
  },
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
  render: () => html` <div class="w-half rounded p-16 elevation-500">I'm elevated!</div> `,
};
