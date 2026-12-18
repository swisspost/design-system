import type { Args, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import { MetaComponent } from '@preview/authoring/types/storybook';

export interface PostLinkarea {
  dataLink?: boolean;
  anchorDefaultLink?: string;
  anchorSpecifiedLink?: string;
  linkUrl?: string;
  heading?: string;
  description?: string;
  linkText?: string;
}

const meta: MetaComponent<PostLinkarea> = {
  id: '1d52b794-768b-464e-90eb-4fd15774aa90',
  title: 'Components/Link Area',
  tags: ['package:components', 'status:new'],
  render: renderLinkarea,
  component: 'post-linkarea',
  parameters: {},
  args: {
    linkUrl: 'https://post.ch',
  },
  argTypes: {
    linkUrl: {
      name: 'Link URL',
      description: 'This is the URL used in the link within the component.',
      control: {
        type: 'text',
      },
      table: {
        category: 'Links',
      },
    },
  },
};

export default meta;

function renderLinkarea(args: Args) {
  return html`
    <post-linkarea class="palette palette-alternate p-32 rounded-8">
      <h5>${args.heading ?? 'My clickable element'}</h5>
      <p>
        ${args.description ??
        html`Clicking anywhere within this <code>post-linkarea</code> will click on the link that is
          placed within the component.`}
      </p>
      <a href="${args.linkUrl}">${args.linkText ?? 'Link text'}</a>
    </post-linkarea>
  `;
}

export const Default: StoryObj<PostLinkarea> = {};
