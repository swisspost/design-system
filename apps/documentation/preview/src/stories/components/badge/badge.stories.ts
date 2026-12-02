import { Args, StoryContext, StoryFn, StoryObj } from '@storybook/web-components-vite';
import { html, nothing } from 'lit';
import { MetaComponent } from '@preview/authoring/types/storybook';
import chipMeta from '@preview/stories/components/chip/chip.stories';

const meta: MetaComponent = {
  id: 'bec68e8b-445e-4760-8bd7-1b9970206d8d',
  title: 'Components/Badge',
  tags: ['package:styles'],
  render: renderBadge,
  parameters: {
    badges: [],
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/JIT5AdGYqv6bDRpfBPV8XR/Foundations---Components-Next-Level?node-id=17-162',
    },
  },
  args: {
    showNumber: true,
    number: 1,
    size: '',
  },
  argTypes: {
    showNumber: {
      name: 'Show Number',
      description: 'If `true`, the badge contains a number, otherwise it is empty.',
      control: {
        type: 'boolean',
      },
      table: {
        category: 'Content',
      },
    },
    number: {
      name: 'Number',
      description: 'The number contained in the badge.',
      if: {
        arg: 'showNumber',
        truthy: true,
      },
      control: {
        type: 'number',
        min: 0,
      },
      table: {
        category: 'Content',
      },
    },
    size: {
      name: 'Size',
      description: 'The size of the badge.',
      if: {
        arg: 'showNumber',
        truthy: true,
      },
      control: {
        type: 'radio',
        labels: {
          '': 'Large (default)',
          'badge-sm': 'Small',
        },
      },
      options: ['', 'badge-sm'],
      table: {
        category: 'General',
      },
    },
  },
};

export default meta;

// RENDERER
function renderBadge(args: Args) {
  const sizingClass = args.showNumber && args.size !== '' ? ` ${args.size}` : '';
  return html`
    <div class=${`badge${sizingClass}`}>${args.showNumber ? args.number : nothing}</div>
  `;
}

// STORIES
type Story = StoryObj;

export const Default: Story = {};

export const LargeNumber: Story = {
  render: args => html`
    ${renderBadge({ ...args, number: 256 })} ${renderBadge({ ...args, number: '+99' })}
  `,
};

export const Position: Story = {
  render: (_args, context) => html`
    ${chipMeta.render?.({ ...chipMeta.args, badge: true }, context)}

    <div class="position-relative d-inline">
      <post-icon name="shop" scale="1.5"></post-icon>
      <div class="badge badge-sm position-absolute top-0 start-100 translate-middle">3</div>
    </div>
  `,
  decorators: [
    (story: StoryFn, { args, context }: StoryContext) => html`
      <div class="d-flex gap-24 align-items-center">${story(args, context)}</div>
    `,
  ],
};
