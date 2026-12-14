import type { StoryContext, StoryObj } from '@storybook/web-components-vite';
import meta, { megadropdownDecorator } from './megadropdown.stories';
import { html } from 'lit';
import { schemes } from '@preview/authoring/utils/snapshots/schemes';

const { id, ...metaWithoutId } = meta;

export default {
  ...metaWithoutId,
  title: 'Snapshots',
  decorators: [megadropdownDecorator],
};

type Story = StoryObj<HTMLPostMegadropdownElement>;

export const Megadropdown: Story = {
  render: (
    _args: HTMLPostMegadropdownElement,
    context: StoryContext<HTMLPostMegadropdownElement>,
  ) => {
    return schemes(() => html` ${meta.render?.({ ...context.args }, context)} `);
  },
};
