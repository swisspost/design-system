import type { StoryObj } from '@storybook/web-components-vite';
import meta, { renderSkiplinks } from './skiplinks.stories';
import { html } from 'lit';
import { COLOR_SCHEMES, schemes } from '@/shared/snapshots/schemes';

const { id, ...metaWithoutId } = meta;

export default {
  ...metaWithoutId,
  title: 'Snapshots',
};

type Story = StoryObj;

export const Skiplinks: Story = {
  render: () => {
    return schemes(() => html`<div class="skiplinks-container">${renderSkiplinks()}</div> `, {
      // the skiplinks use fixed ids, so they can only be rendered once per page
      filter: scheme => scheme === COLOR_SCHEMES.light,
    });
  },
};
