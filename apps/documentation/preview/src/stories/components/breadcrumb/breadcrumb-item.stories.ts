import { MetaComponent } from '@preview/authoring/types/storybook';
import { Args } from '@storybook/web-components-vite';
import { html, nothing } from 'lit';

const meta: MetaComponent = {
  id: 'b7db7391-f893-4b1e-a125-b30c6f0b028d',
  title: 'Components/Breadcrumb Item',
  component: 'post-breadcrumb-item',
  render,
  tags: ['package:components', 'status:new'],
  parameters: {
    badges: [],
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/JIT5AdGYqv6bDRpfBPV8XR/Foundations---Components-Next-Level?node-id=558-16158&m=dev',
    },
    controls: {
      exclude: ['variant', 'selected', 'standalone'],
    },
  },
  args: {
    variant: 'listitem',
    label: 'Products section',
    description: 'This section contains all the products you can buy.',
    selected: false,
    url: '/section1',
  },
  argTypes: {
    label: {
      control: false, // disable the control since it is not usable on the story
    },
    description: {
      control: false, // disable the control since it is not usable on the story
    },
    url: {
      control: false, // disable the control since it is not usable on the story
    },
  },
};

function render(args: Args) {
  return html`
    <post-breadcrumb-item
      url=${args.url || nothing}
      variant=${args.variant !== 'listitem' ? args.variant : nothing}
      label=${args.label || nothing}
      description=${args.description || nothing}
      ?selected=${args.selected}
    >
      Section 1
    </post-breadcrumb-item>
  `;
}

export default meta;

type Story = StoryObj;

export const Default: Story = {};
