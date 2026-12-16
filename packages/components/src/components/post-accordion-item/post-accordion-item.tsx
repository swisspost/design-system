import { EventFrom } from '@/utils';
import { version } from '@root/package.json';
import { Component, Element, h, Host, Listen, Method, Prop, State } from '@stencil/core';
import { PostCollapsibleToggleEvent } from '@/components/post-collapsible/post-collapsible';

/**
 * @part post-accordion-button - The element that toggles the accordion item (header button).
 * @part post-accordion-body - The element that holds the accordion item's content.
 * @part post-accordion-icon - The chevron icon indicating whether the accordion item is expanded or collapsed.
 * @slot logo - Slot for placing a logo in the accordion item’s header, before the content.
 * @slot header - Slot for placing custom content within the accordion item's header.
 * @slot - Slot for placing content within the accordion item's body.
 */
@Component({
  tag: 'post-accordion-item',
  styleUrl: 'post-accordion-item.scss',
  shadow: true,
})
export class PostAccordionItem {
  @Element() host: HTMLPostAccordionItemElement;

  // a static id is unique, as it is scoped to the shadow root, and keeps the SSR output deterministic
  private readonly collapsibleId = 'collapsible';
  private collapsibleElement: HTMLPostCollapsibleElement;

  @State() logoElement: HTMLElement;

  /**
   * Whether the accordion item is collapsed.
   */
  @Prop({ mutable: true, reflect: true }) collapsed?: boolean = false;

  private get accordionElement() {
    return this.host.closest('post-accordion');
  }

  componentWillRender() {
    this.updateLogoElement();
  }

  @Listen('postToggle', { capture: true })
  @EventFrom('post-accordion-item')
  handleCollapsibleToggle(event: PostCollapsibleToggleEvent): void {
    this.collapsed = !event.detail;
  }

  /**
   * Toggles the accordion item's state from collapsed to expanded and vice versa.
   *
   * If `force` is specified, the accordion item is forced to be expanded if it is set to `true`, or
   * collapsed if it is set to `false`.
   *
   * @param force - The next state of the accordion item.
   * @returns The new state of the accordion item: `true` if it is expanded, `false` if it is
   * collapsed.
   */
  @Method()
  async toggle(force?: boolean): Promise<boolean> {
    return this.collapsibleElement.toggle(force);
  }

  private updateLogoElement() {
    this.logoElement = this.host.querySelector('img[slot="logo"]');
  }

  render() {
    const Heading = `h${this.accordionElement?.getAttribute('heading-level') ?? 2}`;

    return (
      <Host data-version={version}>
        <post-collapsible-trigger for={this.collapsibleId}>
          <Heading class="accordion-header">
            <button
              part="post-accordion-button"
              type="button"
              class={`accordion-button${this.collapsed ? ' collapsed' : ''}`}
            >
              <span
                class={{
                  'logo-container': true,
                  'has-image': !!this.logoElement,
                }}
              >
                <slot name="logo" onSlotchange={() => this.updateLogoElement()}></slot>
              </span>
              <slot name="header" />
              <post-icon part="post-accordion-icon" name="chevronup"></post-icon>
            </button>
          </Heading>
        </post-collapsible-trigger>

        <post-collapsible
          id={this.collapsibleId}
          collapsed={this.collapsed}
          ref={element => (this.collapsibleElement = element)}
        >
          <div part="post-accordion-body" class="accordion-body">
            <slot />
          </div>
        </post-collapsible>
      </Host>
    );
  }
}
