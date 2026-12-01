import type { StoryObj } from '@storybook/web-components-vite';
import meta, { renderSkiplinks } from './skiplinks.stories';
import { html } from 'lit';
import { COLOR_SCHEMES, schemes } from '@preview/authoring/utils/snapshots/schemes';

const { id, ...metaWithoutId } = meta;

export default {
  ...metaWithoutId,
  title: 'Snapshots',
};

type Story = StoryObj;

export const Skiplinks: Story = {
  render: () => {
    return schemes(() => html`<div class="skiplinks-container">${renderSkiplinks()}</div> `, {
      filter: scheme => scheme === COLOR_SCHEMES.light,
    });
  },
};
