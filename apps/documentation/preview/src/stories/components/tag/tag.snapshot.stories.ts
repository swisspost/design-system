import { Args, StoryObj, StoryContext } from '@storybook/web-components-vite';
import { html } from 'lit';
import { schemes } from '@preview/authoring/utils/snapshots/schemes';
import { bombArgs } from '@preview/authoring/utils/bomb-args';
import meta, { CustomIconSignalMapping } from './tag.stories';

const { id, ...metaWithoutId } = meta;

export default {
  ...metaWithoutId,
  title: 'Snapshots',
};

type Story = StoryObj;

export const Tag: Story = {
  render: (args: Args, context: StoryContext) => {
    return schemes(
      () => html`
        ${bombArgs({
          size: context.argTypes.size.options,
          markup: [
            'Short text',
            'Long text - Lorem ipsum dolor sit amet consectetur.',
            '<div>With markup <span class="fst-italic">italic</span> <span class="fw-bold">bold</span> <img src="/favicon.svg"/></div>',
          ],
          icon: ['tag'],
          showIcon: [false, true],
        }).map(
          (bombArgs: Args) =>
            html`<div class="d-flex flex-wrap gap-4 mb-24">
              ${context.argTypes.variant.options.map((variant: string) =>
                meta.render?.(
                  {
                    ...args,
                    ...bombArgs,
                    variant,
                    icon: CustomIconSignalMapping[variant],
                  },
                  context,
                ),
              )}
            </div>`,
        )}
      `,
    );
  },
};
