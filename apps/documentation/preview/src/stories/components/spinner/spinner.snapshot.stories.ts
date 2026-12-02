import type { Args, StoryContext, StoryObj } from '@storybook/web-components-vite';
import meta from './spinner.stories';
import { html } from 'lit';
import { schemes } from '@preview/authoring/utils/snapshots/schemes';
import { bombArgs } from '@preview/authoring/utils/bomb-args';

const { id, ...metaWithoutId } = meta;

export default {
  ...metaWithoutId,
  title: 'Snapshots',
};

type Story = StoryObj;

export const Spinner: Story = {
  render: (_args: Args, context: StoryContext) => {
    return schemes(
      () => html`
        <div class="d-flex flex-wrap align-items-start gap-16 p-16">
          ${bombArgs({
            size: context.argTypes.size.options,
          }).map((args: Args) => {
            return html`<div class="position-relative" style="width: 100px;height: 100px;">
              ${meta.render?.({ ...context.args, ...args }, context)}
            </div>`;
          })}
        </div>
      `,
    );
  },
};
