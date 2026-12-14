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

// the skiplinks use fixed ids, so each color scheme needs its own story (one render per page)
const renderScheme = (colorScheme: string) =>
  schemes(() => html`<div class="skiplinks-container">${renderSkiplinks()}</div> `, {
    filter: scheme => scheme === colorScheme,
  });

export const SkiplinksLight: Story = {
  render: () => renderScheme(COLOR_SCHEMES.light),
};

export const SkiplinksDark: Story = {
  render: () => renderScheme(COLOR_SCHEMES.dark),
};
