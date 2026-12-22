import type { Args, StoryContext, StoryObj } from '@storybook/web-components-vite';
import meta from './tabs.stories';
import { html } from 'lit';
import { schemes } from '@preview/authoring/utils/snapshots/schemes';
import { bombArgs } from '@preview/authoring/utils/bomb-args';
import { PALETTE_TEST_PALETTE_TYPES } from '@preview/authoring/utils/snapshots/palettes';

const { id, ...metaWithoutId } = meta;

export default {
  ...metaWithoutId,
  title: 'Snapshots',
  parameters: {
    layout: 'fullscreen',
  },
};

type TabsArgs = Parameters<NonNullable<typeof meta.render>>[0];
type Story = StoryObj<TabsArgs>;
type TabSize = 'large' | 'small';
const sizes: TabSize[] = ['large', 'small'];

function renderPageTabsInContainer(
  containerClass: string,
  size: TabSize,
  tabContent: string,
  context: StoryContext<TabsArgs>,
) {
  return html`
    <div class="${containerClass}">
      <p class="mt-8">Container: ${containerClass || 'none'} / Tab content: ${tabContent}</p>
      ${meta.render?.(
        {
          ...context.args,
          variant: 'Page Tabs',
          size,
          tabContent,
          label: context.args.label ?? 'Page navigation',
        },
        context,
      )}
      <p>The quick brown fox jumps over the lazy dog.</p>
    </div>
  `;
}

function renderPageTabsInPalette(palette: string, scheme: string, context: StoryContext<TabsArgs>) {
  return html`
    <div class="palette palette-${palette}" id="page-tabs_${palette}_${scheme}">
      <p class="fw-bold" style="text-transform: capitalize">Palette: ${palette}</p>
      ${sizes.map(
        size => html`
          <p class="mt-16">Size: ${size}</p>
          ${['text', 'icon', 'icon-text'].map(
            tabContent => html`
              ${['container', 'container-fluid', ''].map(containerClass =>
                renderPageTabsInContainer(containerClass, size, tabContent, context),
              )}
            `,
          )}
        `,
      )}
    </div>
  `;
}

export const PageTabs: Story = {
  render: (_args, context) => {
    return schemes(
      scheme => html`
        ${PALETTE_TEST_PALETTE_TYPES.map(palette =>
          renderPageTabsInPalette(palette, scheme, context),
        )}
      `,
    );
  },
};

function renderContentTabsInContainer(
  containerClass: string,
  size: TabSize,
  context: StoryContext<TabsArgs>,
) {
  return html`
    <div class="${containerClass}">
      <p class="mt-8">Container: ${containerClass || 'none'}</p>
      ${bombArgs({
        variant: ['Content Tabs'],
        activeTab: [undefined, 'third'],
        tabContent: ['text', 'icon', 'icon-text'],
      }).map(
        (args: Args) => html`
          <p class="mt-8">Tab content: ${args.tabContent}</p>
          ${meta.render?.({ ...context.args, ...args, size }, context)}
        `,
      )}
      <p>The quick brown fox jumps over the lazy dog.</p>
    </div>
  `;
}

export const ContentTabs: Story = {
  render: (_args, context) => {
    return schemes(
      () => html`
        ${sizes.map(
          size => html`
            <p class="mt-16 fw-bold">Size: ${size}</p>
            ${['container', 'container-fluid', ''].map(containerClass =>
              renderContentTabsInContainer(containerClass, size, context),
            )}
          `,
        )}
      `,
    );
  },
};
