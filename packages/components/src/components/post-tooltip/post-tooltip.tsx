import { PostPopovercontainerCustomEvent } from '@/components';
import { PLACEMENT_TYPES } from '@/types/placement';
import { OneOf } from '@/utils';
import type { Placement } from '@floating-ui/dom';
import { version } from '@root/package.json';
import { Component, Element, h, Host, Method, Prop } from '@stencil/core';

/**
 * @slot - Slot for placing the content of the tooltip.
 */
@Component({
  tag: 'post-tooltip',
  styleUrl: 'post-tooltip.scss',
  shadow: true,
})
export class PostTooltip {
  private popoverRef: HTMLPostPopovercontainerElement;

  @Element() host: HTMLPostTooltipElement;

  /**
   * Defines the position of the tooltip relative to its trigger.
   * Tooltips are automatically flipped to the opposite side if there is not enough available space and are shifted towards the viewport if they would overlap edge boundaries.
   * For supported values and behavior details, see the [Floating UI placement documentation](https://floating-ui.com/docs/computePosition#placement).
   */
  @Prop()
  @OneOf(PLACEMENT_TYPES)
  readonly placement?: Placement = 'top';

  /**
   * Whether or not to display a little pointer arrow
   */
  @Prop() readonly arrow?: boolean = false;

  /**
   * Indicates the open state of the tooltip
   */
  @Prop({ reflect: true, mutable: true }) open = false;

  componentDidLoad() {
    // A tooltip wrapped in a <post-tooltip-trigger> gets its id from the trigger
    const isWrapped = this.host.parentElement?.localName === 'post-tooltip-trigger';

    if (!this.host.id && !isWrapped) {
      console.error(
        'No id set: <post-tooltip> must either have an id, linking it to its target element with a <post-tooltip-trigger> element, or be placed inside a <post-tooltip-trigger>.',
      );
    }
  }

  /**
   * Programmatically display the tooltip,
   * `target` is the HTML element the menu is anchored to.
   */
  @Method()
  async show(target: HTMLElement) {
    if (this.open) return;
    await this.popoverRef.show(target);
  }

  /**
   * Programmatically hide this tooltip.
   */
  @Method()
  async hide() {
    this.popoverRef.hide();
  }

  /**
   * Toggle tooltip display,
   * `target` is the HTML element the menu is anchored to.
   */
  @Method()
  async toggle(target: HTMLElement, force?: boolean) {
    this.popoverRef.toggle(target, force);
  }

  /**
   * Set the open state based on the toggle event.
   * @param e Popovercontainer toggle event
   */
  private handleBeforeToggle(
    e: PostPopovercontainerCustomEvent<{ willOpen: boolean; first?: boolean }>,
  ) {
    // The 'open' attribute needs to be set synchronously for the popover to be measured correctly.
    this.host.toggleAttribute('open', e.detail.willOpen);
    this.open = e.detail.willOpen;
  }

  render() {
    const popoverClass = `${this.arrow ? 'has-arrow' : ''}`;
    return (
      <Host data-version={version}>
        <post-popovercontainer
          safeSpace={true}
          class={popoverClass}
          role="tooltip"
          arrow={this.arrow}
          placement={this.placement}
          autoHide
          onPostBeforeToggle={e => this.handleBeforeToggle(e)}
          ref={(el: HTMLPostPopovercontainerElement) => (this.popoverRef = el)}
        >
          <div class="tooltip-content">
            <slot></slot>
          </div>
        </post-popovercontainer>
      </Host>
    );
  }
}
