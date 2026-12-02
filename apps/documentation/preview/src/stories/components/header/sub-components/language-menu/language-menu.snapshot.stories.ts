import type { StoryContext, StoryObj } from '@storybook/web-components-vite';
import meta from './language-menu.stories';
import { html } from 'lit';
import { schemes } from '@preview/authoring/utils/snapshots/schemes';

const { id, ...metaWithoutId } = meta;

export default {
  ...metaWithoutId,
  title: 'Snapshots',
  decorators: [],
};

type Story = StoryObj<HTMLPostLanguageMenuElement>;

export const LanguageMenu: Story = {
  render: (
    _args: HTMLPostLanguageMenuElement,
    context: StoryContext<HTMLPostLanguageMenuElement>,
  ) => {
    return schemes(
      () => html`
        <div class="d-flex flex-wrap align-items-center gap-16">
          ${meta.render?.({ ...context.args }, context)}
          ${meta.render?.({ ...context.args, variant: 'menu' }, context)}
        </div>
      `,
    );
  },
};
