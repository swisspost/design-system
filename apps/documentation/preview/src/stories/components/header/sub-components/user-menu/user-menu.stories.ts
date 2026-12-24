import { renderLogo } from '@preview/stories/components/header/self-managed/renderers/logo';
import { renderUserMenu } from '@preview/stories/components/header/self-managed/renderers/user-menu';
import { fakeContent } from '@preview/authoring/utils/fake-content';
import { MetaComponent } from '@preview/authoring/types/storybook';
import type { StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';

const meta: MetaComponent = {
  id: '45fc1125-467a-4499-bfd3-e1e9d1d84f8d',
  title: 'Components/Header/Sub Components/User Menu (Deprecated)',
  tags: ['package:components'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      story: {
        inline: false,
        iframeHeight: 400,
      },
    },
  },
  decorators: [story => html`${story()} ${fakeContent()}`],
};

export default meta;

type Story = StoryObj;

export const LoggedIn: Story = {
  render: () => html`
    <post-header text-menu="Menu">${renderLogo()} ${renderUserMenu()}</post-header>
  `,
};

export const LoggedOut: Story = {
  render: () => html`
    <post-header text-menu="Menu">
      ${renderLogo()}
      <a href="" slot="post-login">
        <span>Login</span>
        <post-icon name="login"></post-icon>
      </a>
    </post-header>
  `,
};
