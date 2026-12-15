import { collapse, COLLAPSED_STYLES, expand } from '@/animations/collapse';
import { Type } from '@/utils';
import { version } from '@root/package.json';
import { Build, Component, Element, Event, EventEmitter, h, Host, Method, Prop, } from '@stencil/core';

/**
 * @slot - Slot for placing content within the collapsible element.
 */
@Component({
  tag: 'post-collapsible',
  styleUrl: 'post-collapsible.scss',
  shadow: true,
})
export class PostCollapsible {
  @Element() private host: HTMLPostCollapsibleElement;

  private contentElement: HTMLDivElement;

  /**
   * Whether the collapsible is collapsed.
   */
  @Prop({ mutable: true })
  @Type('boolean')
  collapsed?: boolean = false;

  /**
   * Emitted just before the collapsible's state changes.
   *
   * The payload is a boolean, that is set to `true` when the collapsible is about to be expanded,
   * and `false` when it is about to be collapsed.
   */
  @Event() postToggle: EventEmitter<boolean>;

  /**
   * Whether the collapsible is expanded.
   */
  get isExpanded() {
    return !this.collapsed;
  }

  componentDidLoad() {
    this.updateTriggers();
    if (Build.isBrowser) this.contentElement?.toggleAttribute('hidden', this.collapsed);
  }

  /**
   * Toggles the collapsible's state from collapsed to expanded and vice versa.
   *
   * If `force` is specified, the collapsible is forced to be expanded if it is set to `true`, or
   * collapsed if it is set to `false`.
   *
   * @param force the next state of the collapsible.
   * @returns the new state of the collapsible: `true` if it is expanded, `false` if it is
   * collapsed.
   */
  @Method()
  async toggle(force?: boolean): Promise<boolean> {
    const isExpanded = this.isExpanded;
    // TODO: maybe add a timeout (same as for popovercontainer)?
    if (!this.host) return isExpanded;

    const shouldExpand = force === true || (force === undefined && !isExpanded);
    if (shouldExpand === isExpanded) return isExpanded;

    this.collapsed = !shouldExpand;

    if (Build.isBrowser) {
      if (shouldExpand) this.contentElement?.removeAttribute('hidden');
      const animation = shouldExpand ? expand(this.host) : collapse(this.host);

      this.postToggle.emit(shouldExpand);
      this.host.toggleAttribute('data-animating', true);

      try {
        await animation.finished;
        animation.commitStyles();
      } finally {
        if (this.collapsed) this.contentElement?.setAttribute('hidden', '');
        this.host.toggleAttribute('data-animating', false);
      }

      this.updateTriggers();
    }

    return shouldExpand;
  }

  /**
   * Updates all `post-collapsible-trigger` elements referring to or wrapping the collapsible.
   */
  private updateTriggers() {
    if (!this.host) return;

    const nearest = this.host.closest<HTMLPostCollapsibleTriggerElement>(
      'post-collapsible-trigger',
    );

    void nearest.update();

    if (this.host.id) {
      for (const element of document.querySelectorAll<HTMLPostCollapsibleTriggerElement>(
        `post-collapsible-trigger[for="${this.host.id}"]`,
      )) {
        if (element !== nearest) void element.update();
      }
    }
  }

  render() {
    return (
      <Host
        data-version={version}
        tabindex={this.collapsed ? -1 : undefined}
        style={this.collapsed ? COLLAPSED_STYLES : undefined}
      >
        {/* Set initial hidden state on the server only, client side hidden state is handled in `toggle` and `componentDidLoad` */}
        <div ref={el => (this.contentElement = el)} hidden={Build.isServer && this.collapsed}>
          <slot />
        </div>
      </Host>
    );
  }
}
