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
  State,
  Watch,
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
  private content: HTMLDivElement;
  private animation?: Animation;

  @Element() host: HTMLPostCollapsibleElement;

  @State() private animating = false;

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
  }

  @Watch('collapsed')
  onCollapsedChange() {
    this.updateTriggers();
  }

  disconnectedCallback() {
    const animation = this.animation;
    this.animation = undefined;
    animation?.cancel();
    this.animating = false;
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

    if (!Build.isBrowser || !this.host.isConnected) {
      this.collapsed = !shouldExpand;
      return shouldExpand;
    }

    this.animating = true;
    this.content.removeAttribute('hidden');
    this.collapsed = !shouldExpand;
    const isExpanded = this.isExpanded;

    const animation = isExpanded ? expand(this.host) : collapse(this.host);
    const previousAnimation = this.animation;
    this.animation = animation;
    previousAnimation?.cancel();
    this.postToggle.emit(isExpanded);

    try {
      await animation.finished;
      if (this.animation !== animation) return isExpanded;
      animation.commitStyles();
      animation.cancel();
    } catch (error) {
      // Reversing or disconnecting supersedes the pending transition.
      if (
        this.animation !== animation &&
        error instanceof DOMException &&
        error.name === 'AbortError'
      ) {
        return isExpanded;
      }
      throw error;
    } finally {
      if (this.animation === animation) {
        this.animation = undefined;
        this.animating = false;
      }
    }

    return isExpanded;
  }

  /**
   * Update all post-collapsible-trigger elements referring to or wrapping the collapsible
   */
  private updateTriggers() {
    if (!Build.isBrowser) return;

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
        data-animating={this.animating ? '' : undefined}
        tabindex={this.collapsed ? -1 : undefined}
        style={this.collapsed ? (collapsedKeyframe as InlineStyles) : undefined}
      >
        <div hidden={this.collapsed && !this.animating} ref={el => (this.content = el)}>
          <slot />
        </div>
      </Host>
    );
  }
}
