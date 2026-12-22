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

const ANIMATION_OPTIONS: KeyframeAnimationOptions = {
  duration: 350,
  easing: 'ease',
  // Hold the last frame until `applyState` applies the final state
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

  private isLoaded = false;
  private isInternalChange = false;

  @State() private animation: Animation | null = null;

  /**
   * Whether the collapsible is collapsed.
   */
  @Prop({ mutable: true, reflect: true })
  @Type('boolean')
  collapsed?: boolean = false;

  /**
   * Emitted when the collapsible's state changes, before it starts animating.
   * The `collapsed` property already reflects the new state when the event is emitted.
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
    this.isLoaded = true;
    this.applyState();
  }

  @Watch('collapsed')
  handleCollapsedChange(newValue?: boolean, oldValue?: boolean) {
    // Ignore changes before load, as the initial state is applied by `render`.
    if (!this.isLoaded) return;

    // Ignore changes that don't actually change the state, including the initial change on the
    // server (null → true/false).
    if (newValue === oldValue && typeof newValue === 'boolean') return;

    // Ignore changes that are triggered from within the component itself (e.g. through `toggle`).
    if (this.isInternalChange) return;

    this.postToggle.emit(this.isExpanded);
    this.applyState();
  }

  /**
   * Toggles the collapsible's state from collapsed to expanded and vice versa.
   *
   * If `force` is specified, the collapsible is forced to be expanded if it is set to `true`, or
   * collapsed if it is set to `false`.
   *
   * @param force - The next state of the collapsible.
   * @returns The new state of the collapsible: `true` if it is expanded, `false` if it is
   * collapsed.
   */
  @Method()
  async toggle(force?: boolean): Promise<boolean> {
    const isExpanded = this.isExpanded;
    if (!this.host) return isExpanded;

    const shouldExpand = force === true || (force === undefined && !isExpanded);
    if (shouldExpand === isExpanded) return isExpanded;

    this.isInternalChange = true;
    this.collapsed = !shouldExpand;
    this.isInternalChange = false;

    this.postToggle.emit(shouldExpand);
    this.updateTriggers();

    if (!Build.isBrowser || prefersReducedMotion()) {
      this.applyState();
      return shouldExpand;
    }

    // Measure before showing the content.
    const from = globalThis.getComputedStyle(this.host).height;
    if (shouldExpand) this.contentElement?.removeAttribute('hidden');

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
    this.host.toggleAttribute('data-animating', true);

    try {
      await animation.finished;
    } catch {
      // The animation was cancelled, either by a subsequent toggle or externally.
    }

    // Only settle the state if no other toggle has taken over in the meantime.
    if (this.animation === animation) this.applyState();
    return this.isExpanded;
  }

  private applyState() {
    if (!this.host) return;

    // Apply this attribute before cancelling the animation, so that the CSS styles can take effect
    // before dropping the ones applied by the animation.
    this.contentElement?.toggleAttribute('hidden', this.collapsed);

    this.animation?.cancel();
    this.animation = null;

    this.host.toggleAttribute('data-animating', false);
    this.updateTriggers();
  }

  private updateTriggers() {
    if (!this.host) return;

    const parent = this.host.closest<HTMLPostCollapsibleTriggerElement>('post-collapsible-trigger');
    if (parent !== null) void parent.update();

    if (this.host.id) {
      const root = this.host.getRootNode() as ParentNode;

      for (const element of root.querySelectorAll<HTMLPostCollapsibleTriggerElement>(
        `post-collapsible-trigger[for="${this.host.id}"]`,
      )) {
        // Don't call `update` on a wrapping trigger twice.
        if (element === parent) continue;
        void element.update();
      }
    }
  }

  render() {
    // The state is also rendered, so that it applies on the server and before `componentDidLoad`,
    // which only runs once all the slotted components are fully loaded.
    return (
      <Host data-version={version} tabindex={this.collapsed ? -1 : undefined}>
        <div
          ref={el => (this.contentElement = el)}
          hidden={this.collapsed && this.animation === null}
        >
          <slot />
        </div>
      </Host>
    );
  }
}
