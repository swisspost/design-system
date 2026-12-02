import type { Args, StoryContext, StoryObj } from '@storybook/web-components-vite';
import meta from './switch.stories';
import { html } from 'lit';
import { schemes } from '@preview/authoring/utils/snapshots/schemes';
import { bombArgs } from '@preview/authoring/utils/bomb-args';

const { id, ...metaWithoutId } = meta;

export default {
  ...metaWithoutId,
  title: 'Snapshots',
};

type Story = StoryObj;

export const Switch: Story = {
  render: (_args: Args, context: StoryContext) => {
    const longerText =
      'Longa etikedo kiu plej versajne ne taugas sur unu linio kaj tial devas esti envolvita. Kaj nur por esti sur la sekura flanko, ni simple aldonu unu plian tre sencelan frazon ci tie. Vi neniam scias...';
    const templateVariants = (scheme: string) =>
      bombArgs({
        labelPosition: ['before', 'after'],
        label: ['Notifications', longerText],
        hiddenLabel: [false],
        checked: [false, true],
        disabled: [false, true],
        validation: ['null', 'is-valid', 'is-invalid'],
        requiredOptional: ['null', 'required', 'optional'],
      })
        .filter(
          (args: Args) =>
            !(args.labelPosition == 'before' && args.label === longerText) &&
            !(args.requiredOptional === 'required' && args.disabled === true),
        )
        .map(args => ({ ...args, id: `${scheme}-${crypto.randomUUID()}` }))
        .map(
          (args: Args) => html`
            <div class="col-6 col-lg-4 p-16">
              ${meta.render?.({ ...context.args, ...args }, { ...context, id: args.id })}
            </div>
          `,
        );

    return schemes(scheme => html` <div class="row">${templateVariants(scheme)}</div>`);
  },
};
