import { Required, Type } from '@/utils';
import { version } from '@root/package.json';
import { Component, h, Host, Prop, Build } from '@stencil/core';

/**
 * @slot default - Slot for placing the content of the tab panel.
 */

@Component({
  tag: 'post-tab-panel',
  styleUrl: 'post-tab-panel.scss',
  shadow: true,
})
export class PostTabPanel {
  /**
   * The name of the tab that this panel is associated with.
   */
  @Prop({ reflect: true })
  @Required()
  @Type('string')
  readonly for!: string;

  render() {
    const isSSR = Build.isServer;
    return (
      <Host
        data-version={version}
        role="tabpanel"
        slot="panels"
        style={isSSR ? { display: `var(--post-tab-panel-${this.for}, none)` } : undefined}
      >
        <slot />
      </Host>
    );
  }
}
