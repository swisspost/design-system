import { collapse, collapsedKeyframe, expand } from '@/animations/collapse';
import { Type } from '@/utils';
import { version } from '@root/package.json';
import {
  Build,
  Component,
  Element,
  Event,
  EventEmitter,
  h,
  Host,
  Method,
  Prop,
} from '@stencil/core';

type InlineStyles = { [key: string]: string };

/**
 * @slot default - Slot for placing content within the collapsible element.
 */
@Component({
  tag: 'post-collapsible',
  styleUrl: 'post-collapsible.scss',
  shadow: true,
})
export class PostCollapsible {
  @Element() host: HTMLPostCollapsibleElement;
  private contentElement: HTMLDivElement;

  /**
   * If `true`, the element is collapsed otherwise it is displayed.
   */
  @Prop({ mutable: true })
  @Type('boolean')
  collapsed?: boolean = false;

  /**
   * An event emitted when the collapse element is shown or hidden, before the transition.
   *
   * The event payload is a boolean: `true` if the collapsible is expanded, `false` if it is collapsed.
   */
  @Event() postToggle: EventEmitter<boolean>;

  get isExpanded() {
    return !this.collapsed;
  }

  componentDidLoad() {
    this.updateTriggers();
    if (Build.isBrowser) this.contentElement?.toggleAttribute('hidden', this.collapsed);
  }

  /**
   * Triggers the collapse programmatically.
   * If there is a collapsing transition running already, it will be reversed.
   * If no parameter is provided, the current state (this.isExpanded) will be toggled.
   */
  @Method()
  async toggle(shouldExpand = !this.isExpanded): Promise<boolean> {
    // if the parameter (shouldExpand) is set during the call (e.g. `document.querySelector('post-collapsible').toggle(true)`)
    // and it matches the current state, the current state is returned and the function exits early
    if (shouldExpand === this.isExpanded) return this.isExpanded;

    // applying the new state to this.collapsed will also indirectly update this.isExpanded,
    // due to its implementation with the getter, which returns !this.collapsed
    this.collapsed = !shouldExpand;
    const isExpanded = this.isExpanded;

    if (Build.isBrowser) {
      const animation = isExpanded ? expand(this.host) : collapse(this.host);
      if (shouldExpand) this.contentElement?.removeAttribute('hidden');
      this.postToggle.emit(isExpanded);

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

    return isExpanded;
  }

  /**
   * Update all post-collapsible-trigger elements referring to or wrapping the collapsible
   */
  private updateTriggers() {
    const triggers = this.host.id
      ? Array.from(
          document.querySelectorAll<HTMLPostCollapsibleTriggerElement>(
            `post-collapsible-trigger[for="${this.host.id}"]`,
          ),
        )
      : [];

    // also update an ancestor trigger when the collapsible is nested inside one
    const nestedTrigger = this.host.closest<HTMLPostCollapsibleTriggerElement>(
      'post-collapsible-trigger',
    );
    if (nestedTrigger && !triggers.includes(nestedTrigger)) {
      triggers.push(nestedTrigger);
    }

    triggers.forEach(trigger => trigger.update());
  }

  render() {
    return (
      <Host
        data-version={version}
        tabindex={this.collapsed ? -1 : undefined}
        style={this.collapsed ? (collapsedKeyframe as InlineStyles) : undefined}
      >
        {/* Set initial hidden state on the server only, client side hidden state is handled in toggle and componentDidLoad */}
        <div ref={el => (this.contentElement = el)} hidden={Build.isServer && this.collapsed}>
          <slot />
        </div>
      </Host>
    );
  }
}
