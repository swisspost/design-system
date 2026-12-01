import type { StoryContext, StoryObj } from '@storybook/web-components-vite';
import meta from './accordion.stories';
import { html } from 'lit';
import { schemes } from '@preview/authoring/utils/snapshots/schemes';

const { id, ...metaWithoutId } = meta;

export default {
  ...metaWithoutId,
  title: 'Snapshots',
};

type Story = StoryObj<HTMLPostAccordionElement & HTMLPostCollapsibleElementEventMap>;

export const Accordion: Story = {
  render: (
    _args: HTMLPostAccordionElement,
    context: StoryContext<HTMLPostAccordionElement & HTMLPostCollapsibleElementEventMap>,
  ) => {
    return schemes(
      () => html`
        <div class="d-flex flex-column gap-16">${meta.render?.({ ...context.args }, context)}</div>
      `,
    );
  },
};
