import { Type } from '@/utils';
import { prefersReducedMotion } from '@/utils/prefers-reduced-motion';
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

const COLLAPSED_STYLES = { height: '0px', overflow: 'hidden' };
const EXPANDED_STYLES = { height: 'auto', overflow: 'visible' };

const ANIMATION_OPTIONS: KeyframeAnimationOptions = {
  duration: 350,
  easing: 'ease',
  // Holds the last frame until `applyState` has set the final inline styles
  fill: 'forwards',
};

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

  private animation: Animation | null = null;
  private willAnimate = false;
  @State() private isAnimating = false;

  private hasChanged = false;
  private isLoaded = false;

  /**
   * Whether the collapsible is collapsed.
   */
  @Prop({ mutable: true })
  @Type('boolean')
  collapsed?: boolean = false;

  @Watch('collapsed')
  onCollapsedChange(newValue?: boolean, oldValue?: boolean) {
    // Before load, the state is applied by `render`; the watcher can fire with the initial value
    // on the server, which must not be treated as a change
    if (!this.isLoaded) return;

    // e.g. removing the `collapsed` attribute sets the property to `null`
    if (!!newValue === !!oldValue) return;

    this.hasChanged = true;

    // Apply the state immediately if the value is changed programmatically from outside the component.
    if (!this.willAnimate) {
      this.postToggle.emit(this.isExpanded);
      this.applyState();
    }
  }

  /**
   * Emitted just before the collapsible's state changes, either through the `toggle()` method or
   * when the `collapsed` property is changed programmatically.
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

  private get inlineStyles(): Record<string, string> | undefined {
    if (this.collapsed) return COLLAPSED_STYLES;
    // An initially expanded collapsible has no inline styles, so the `--post-collapsible-initial-*`
    // custom properties (e.g. used by the SSR fallback of the `post-accordion`) still apply
    if (this.hasChanged) return EXPANDED_STYLES;
    return undefined;
  }

  componentDidLoad() {
    this.isLoaded = true;
    this.applyState();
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
    if (!this.host) return isExpanded;

    const shouldExpand = force === true || (force === undefined && !isExpanded);
    if (shouldExpand === isExpanded) return isExpanded;

    this.willAnimate = true;
    this.collapsed = !shouldExpand;
    this.willAnimate = false;

    this.postToggle.emit(shouldExpand);
    this.updateTriggers();

    if (!Build.isBrowser || prefersReducedMotion()) {
      this.applyState();
      return shouldExpand;
    }

    if (shouldExpand) this.contentElement?.removeAttribute('hidden');

    const from = getComputedStyle(this.host).height;
    const to = shouldExpand ? `${this.host.scrollHeight}px` : '0px';

    this.animation?.cancel();

    const animation = this.host.animate(
      [
        { height: from, overflow: 'hidden' },
        { height: to, overflow: 'hidden' },
      ],
      ANIMATION_OPTIONS,
    );

    this.animation = animation;
    this.isAnimating = true;
    this.host.toggleAttribute('data-animating', true);

    try {
      await animation.finished;
    } catch {
      return this.isExpanded;
    }

    if (this.animation === animation) this.applyState();
    return this.isExpanded;
  }

  private applyState() {
    if (!this.host) return;

    const styles = this.inlineStyles;
    if (styles) Object.assign(this.host.style, styles);
    this.contentElement?.toggleAttribute('hidden', this.collapsed);

    this.animation?.cancel();
    this.animation = null;
    this.isAnimating = false;
    this.host.toggleAttribute('data-animating', false);

    this.updateTriggers();
  }

  private updateTriggers() {
    if (!this.host) return;

    const trigger = this.host.closest<HTMLPostCollapsibleTriggerElement>(
      'post-collapsible-trigger',
    );

    void trigger?.update();

    if (this.host.id) {
      // Triggers referencing the collapsible by id are in the same root, e.g. a shadow root
      const root = this.host.getRootNode() as ParentNode;

      for (const element of root.querySelectorAll<HTMLPostCollapsibleTriggerElement>(
        `post-collapsible-trigger[for="${this.host.id}"]`,
      )) {
        if (element !== trigger) void element.update();
      }
    }
  }

  render() {
    // The state is also rendered, so that it applies on the server and before `componentDidLoad`,
    // which only runs once all the slotted components are loaded
    return (
      <Host
        data-version={version}
        tabindex={this.collapsed ? -1 : undefined}
        style={this.inlineStyles}
      >
        <div ref={el => (this.contentElement = el)} hidden={this.collapsed && !this.isAnimating}>
          <slot />
        </div>
      </Host>
    );
  }
}
