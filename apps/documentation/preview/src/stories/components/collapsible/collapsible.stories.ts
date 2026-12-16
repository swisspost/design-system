import { useArgs } from 'storybook/preview-api';
import { StoryContext, StoryObj } from '@storybook/web-components-vite';
import { ElementPart, html, nothing } from 'lit';
import { Directive, directive } from 'lit/directive.js';
import { spreadArgs } from '@preview/authoring/utils/spread-args';
import { MetaComponent } from '@preview/authoring/types/storybook';
import { unsafeHTML } from 'lit/directives/unsafe-html.js';
import { ifDefined } from 'lit/directives/if-defined.js';

const meta: MetaComponent<HTMLPostCollapsibleElement> = {
  id: '6a91848c-16ec-4a23-bc45-51c797b5b2c3',
  title: 'Components/Collapsible',
  tags: ['package:components', 'keyword:Expander'],
  component: 'post-collapsible',
  render: RenderCollapsible,
  parameters: {
    badges: [],
    controls: {
      exclude: ['innerHTML'],
    },
  },
  args: {
    innerHTML: `<p class='border rounded-4 p-24'>This is collapsible content that can be shown or hidden.</p>`,
    collapsed: false,
  },
};

export default meta;

//RENDERER
let isApplyingArgs = false;

// Applies the "collapsed" arg only if it doesn't match the element's state, so the re-render
// following a toggle doesn't interrupt the animation. The `postToggle` events this causes are
// flagged, so that a re-render with outdated args can't overwrite the args with its own value.
class CollapsedDirective extends Directive {
  render(_collapsed: boolean) {
    return nothing;
  }

  update(part: ElementPart, [collapsed]: [boolean]) {
    const element = part.element as HTMLPostCollapsibleElement;

    isApplyingArgs = true;
    element.toggleAttribute('collapsed', collapsed);
    if (element.collapsed !== undefined && !!element.collapsed !== collapsed) {
      element.collapsed = collapsed;
    }
    isApplyingArgs = false;

    return nothing;
  }
}

const collapsedArg = directive(CollapsedDirective);

function Collapsible(
  { innerHTML, collapsed, ...args }: Partial<HTMLPostCollapsibleElement>,
  id?: string,
) {
  const [_, updateArgs] = useArgs();

  // Keep the "collapsed" control in sync when the collapsible is toggled
  const handleToggle = (e: CustomEvent<boolean>) => {
    if (!isApplyingArgs) updateArgs({ collapsed: !e.detail });
  };

  return html`
    <post-collapsible
      id=${ifDefined(id)}
      ${collapsedArg(!!collapsed)}
      ${spreadArgs(args)}
      @postToggle="${handleToggle}"
    >
      ${unsafeHTML(innerHTML)}
    </post-collapsible>
  `;
}

function RenderCollapsible(
  args: Partial<HTMLPostCollapsibleElement>,
  context: StoryContext<HTMLPostCollapsibleElement>,
) {
  return html`
    <post-collapsible-trigger for=${context.id}>
      <button class="btn btn-secondary mb-16">Toggle Collapsible</button>
    </post-collapsible-trigger>

    ${Collapsible(args, context.id)}
  `;
}

// STORIES
type Story = StoryObj<HTMLPostCollapsibleElement>;

export const Default: Story = {};

export const InitiallyCollapsed: Story = {
  args: { collapsed: true },
};

export const WrappedCollapsible: Story = {
  render: (args: Partial<HTMLPostCollapsibleElement>) => html`
    <post-collapsible-trigger>
      <button class="btn btn-secondary mb-16">Toggle Collapsible</button>
      ${Collapsible(args)}
    </post-collapsible-trigger>
  `,
};
