import type { Args, StoryContext, StoryObj } from '@storybook/web-components-vite';
import meta, { Default } from './button.stories';
import { html } from 'lit';
import { schemes } from '@preview/authoring/utils/snapshots/schemes';
import { bombArgs } from '@preview/authoring/utils/bomb-args';

const { id, ...metaWithoutId } = meta;

export default {
  ...metaWithoutId,
  title: 'Snapshots',
};

type Story = StoryObj;

export const Button: Story = {
  render: (_args: Args, context: StoryContext) => {
    return schemes(
      () => html`
        <div class="d-flex flex-wrap align-items-start gap-16">
          ${bombArgs({
            variant: context.argTypes.variant.options,
            size: context.argTypes.size.options,
            tag: context.argTypes.tag.options,
            disabled: [false, true],
            icon: ['null', '2069'],
            secondIcon: ['2069'],
            iconPosition: context.argTypes.iconPosition.options,
          })
            .filter(args => !(args.icon === 'null' && args.iconPosition !== 'textOnly'))
            .filter(args => !(args.tag === 'a' && args.disabled))
            .filter(args => !(args.icon !== 'null' && args.tag === 'input'))
            .map((args: Args) => (args.tag === 'input' ? { ...args, type: 'button' } : args))
            .map((args: Args) =>
              Default.render?.({ ...context.args, ...args, animated: false }, context),
            )}
        </div>

        <div class="d-flex flex-wrap align-items-start gap-16 mt-24" style="max-width: 300px;">
          ${Default.render?.(
            {
              ...context.args,
              text: 'This is a very long button label that should wrap onto multiple lines',
              animated: false,
            },
            context,
          )}
        </div>
      `,
    );
  },
};
