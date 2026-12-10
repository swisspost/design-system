import { nanoid, Required, Type } from '@/utils';
import { version } from '@root/package.json';
import { Component, Element, h, Host, Prop, State, Build } from '@stencil/core';

/**
 * @slot default - Slot for the content of the tab item. Can contain text or an <a> element for Page Tabs variant.
 */

@Component({
  tag: 'post-tab-item',
  shadow: true,
})
export class PostTabItem {
  private readonly mutationObserver = new MutationObserver(this.checkPagesVariant.bind(this));

  @Element() host!: HTMLPostTabItemElement;

  @State() tabId!: string;
  @State() isPagesVariant = false;

  /**
   * The name of the tab, used to associate it with a tab panel or identify the active tab in panel mode.
   */
  @Prop({ reflect: true })
  @Required()
  @Type('string')
  readonly name!: string;

  /**
   * Whether the tab item is disabled.
   */
  @Prop({ reflect: true })
  disabled: boolean = false;

  connectedCallback() {
    this.mutationObserver.observe(this.host, {
      childList: true,
      subtree: true,
    });
  }

  componentWillLoad() {
    // skip the random id on the server to keep the SSR output deterministic, the client generates it on hydration
    if (this.host.id || !Build.isServer) this.tabId = `tab-${this.host.id || nanoid(6)}`;
    this.checkPagesVariant();
  }

  disconnectedCallback() {
    if (this.mutationObserver) {
      this.mutationObserver.disconnect();
    }
  }

  private checkPagesVariant() {
    const hasAnchor = this.host.querySelector('a') !== null;
    this.isPagesVariant = hasAnchor;
  }

  render() {
    const isSSR = Build.isServer;
    return (
      <Host
        id={this.tabId}
        role={this.isPagesVariant ? undefined : 'tab'}
        data-version={version}
        data-pages-variant={this.isPagesVariant.toString()}
        aria-selected={this.isPagesVariant ? undefined : 'false'}
        aria-disabled={this.disabled ? 'true' : undefined}
        tabindex={this.isPagesVariant ? undefined : '-1'}
        class={`${this.isPagesVariant ? 'nav-item' : 'tab-title'}${isSSR && !this.isPagesVariant ? ' ssr' : ''}`}
        style={
          isSSR && !this.isPagesVariant
            ? { '--active': `var(--post-tab-item-${this.name}, 0)` }
            : undefined
        }
      >
        <slot />
      </Host>
    );
  }
}
