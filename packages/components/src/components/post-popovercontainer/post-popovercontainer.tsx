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
} from '@stencil/core';
import { popIn } from '@/animations/pop-in';
import { PLACEMENT_TYPES } from '@/types';
import { OneOf, Type } from '@/utils';
import {
  arrow,
  autoUpdate,
  hide,
  inline,
  limitShift,
  Middleware,
  offset,
  Placement,
  shift,
  size,
} from '@floating-ui/dom';
import { Dimensions, getSide, Side } from '@floating-ui/utils';
import { flip } from '@/utils/floating-ui/middleware/flip';
import { getOppositeSide } from '@/utils/floating-ui/util';
import { computePositionWithSafeArea } from '@/utils/floating-ui/platform/safe-area';
import { SAFE_SPACE_MIDDLEWARE, safeSpace } from '@/utils/floating-ui/middleware/safe-space';

// Polyfill for popovers, can be removed when https://caniuse.com/?search=popover is green
import { apply, isSupported } from '@oddbird/popover-polyfill/fn';

const AVAILABLE_WIDTH_PROPERTY = '--post-popovercontainer-available-width';
const AVAILABLE_HEIGHT_PROPERTY = '--post-popovercontainer-available-height';
const ANCHOR_WIDTH_PROPERTY = '--post-popovercontainer-anchor-width';
const SAFE_SPACE_PROPERTY = '--post-popovercontainer-safe-space';

/**
 * @slot - Default slot for placing content inside the popover.
 */
@Component({
  tag: 'post-popovercontainer',
  styleUrl: 'post-popovercontainer.scss',
  shadow: true,
})
export class PostPopovercontainer {
  /** The element the popover is anchored to */
  private anchorRef: HTMLElement | null = null;
  private arrowRef: HTMLElement | null = null;

  private hasBeenOpened: boolean = false;
  private toggleTimeoutId: ReturnType<typeof globalThis.setTimeout> | null = null;

  private runningAnimation: Animation | null = null;

  private stopAutoUpdate: VoidFunction | null = null;

  @Element() host: HTMLPostPopovercontainerElement;

  /**
   * Emitted just before the popover is shown.
   *
   * The payload contains a `first` boolean, that is set to `true` when the popover is about to be
   * shown for the first time.
   */
  @Event() postBeforeShow: EventEmitter<{ first?: boolean }>;

  /**
   * Emitted just after the popover is shown.
   *
   * The payload contains a `first` boolean, that is set to `true` when the popover is shown for the
   * first time.
   */
  @Event() postShow: EventEmitter<{ first?: boolean }>;

  /**
   * Emitted just after the popover is hidden.
   */
  @Event() postHide: EventEmitter;

  /**
   * Emitted just before the popover's state changes.
   *
   * The payload contains a `willOpen` boolean, that is set to `true` when the popover is about to
   * be shown, `false` when it is about to be hidden.
   */
  @Event() postBeforeToggle: EventEmitter<{ willOpen: boolean }>;

  /**
   * Emitted just after the popover's state changes.
   *
   * The payload contains a `isOpen` boolean, that is set to `true` when the popover is shown,
   * `false` when it is hidden.
   */
  @Event() postToggle: EventEmitter<{ isOpen: boolean }>;

  /**
   * Placement of the popover according to the floating-ui options.
   */
  @Prop()
  @OneOf(PLACEMENT_TYPES)
  readonly placement?: Placement = 'top';

  /**
   * Gap between the edge of the viewport and the popover.
   */
  @Prop()
  @Type('number')
  readonly edgeGap?: number = 8;

  /**
   * Offset for more precise placement
   */
  @Prop() readonly offset?: number;

  /**
   * Show a little indicator arrow
   */
  @Prop() readonly arrow?: boolean = false;

  /**
   * Whether to add a space through which the mouse can move without the popover being hidden.
   */
  @Prop({ reflect: true })
  readonly safeSpace?: boolean;

  /**
   * Whether to automatically hide the popover when the anchor moves outside the scrollport.
   *
   * If the `post-header` can cover the anchor, the popover will also be hidden as soon as the
   * anchor scrolls behind it.
   */
  @Prop() readonly autoHide?: boolean;

  /**
   * Whether to keep resizing the popover while it is open.
   *
   * Every popover is sized once when it opens: the space available around the anchor, minus the
   * `edgeGap`, becomes the maximum width and height of the popover. The placement is then
   * recalculated for that size.
   *
   * With `autoResize`, the popover's size is recalculated on every position update, for example
   * when the anchor moves while scrolling.
   */
  @Prop() readonly autoResize?: boolean;

  @State() side: Side;

  connectedCallback() {
    if (Build.isBrowser && !isSupported()) {
      apply();
    }
  }

  componentDidLoad() {
    this.host.addEventListener('beforetoggle', this.handleToggle.bind(this));
  }

  disconnectedCallback() {
    this.cleanup();
    this.host.removeEventListener('beforetoggle', this.handleToggle.bind(this));
  }

  private cleanup() {
    this.stopAutoUpdate?.();

    if (this.runningAnimation) {
      this.runningAnimation.cancel();
      this.runningAnimation = null;
    }
  }

  private isOpen() {
    return this.host?.matches(':where(:popover-open, .popover-open)');
  }

  private getContent() {
    return this.host?.shadowRoot.querySelector('[part="post-popovercontainer-content"]');
  }

  private getContentMinSize(): Partial<Dimensions> {
    const content = this.getContent();
    if (!content) return {};

    const { minWidth, minHeight } = getComputedStyle(content);
    return {
      width: Number.parseFloat(minWidth) || 0,
      height: Number.parseFloat(minHeight) || 0,
    };
  }

  /**
   * Shows the popover.
   * @param anchor - The element that the popover is visually anchored to.
   */
  @Method()
  async show(anchor: HTMLElement) {
    if (this.toggleTimeoutId || !anchor || this.isOpen()) return;

    this.anchorRef = anchor;
    this.host.showPopover();
  }

  /**
   * Hides the popover.
   */
  @Method()
  async hide() {
    if (this.toggleTimeoutId || !this.isOpen()) return;

    this.anchorRef = null;
    this.host.hidePopover();
    this.postHide.emit();
  }

  /**
   * Toggles the popover's state from hidden to showing and vice versa.
   *
   * If `force` is specified, the popover is forced to be shown if it is set to `true`, or hidden if
   * it is set to `false`.
   *
   * @param anchor - The element that the popover is visually anchored to.
   * @param force - The next state of the popover.
   * @returns The new state of the popover: `true` if it is shown, `false` if it is hidden.
   */
  @Method()
  async toggle(anchor: HTMLElement, force?: boolean): Promise<boolean> {
    const isOpen = this.isOpen();
    if (!this.host || this.toggleTimeoutId) return isOpen;

    const shouldOpen = force === true || (force === undefined && !isOpen);
    if (isOpen === shouldOpen || (shouldOpen && !anchor)) return isOpen;

    this.anchorRef = shouldOpen ? anchor : null;
    this.host.togglePopover(force);
    this.toggleTimeoutId = null;

    return this.isOpen();
  }

  /**
   * Handles the popover's state transition from hidden to showing and vice versa.
   */
  private async handleToggle(event: ToggleEvent) {
    this.toggleTimeoutId = globalThis.setTimeout(() => (this.toggleTimeoutId = null), 10);

    if (event.newState === 'open') await this.handleOpen();
    else await this.handleClose();
  }

  /**
   * Handles the popover's state transition from hidden to showing, emitting related events.
   */
  private async handleOpen() {
    this.postBeforeToggle.emit({ willOpen: true });
    this.postBeforeShow.emit({ first: !this.hasBeenOpened });

    await this.updatePosition(true);
    this.startAutoUpdate();

    try {
      await this.runOpenAnimation();
    } catch {
      return;
    }

    this.postToggle.emit({ isOpen: true });
    this.postShow.emit({ first: !this.hasBeenOpened });
    this.hasBeenOpened = true;
  }

  /**
   * Run the open animation for the popover.
   */
  private async runOpenAnimation() {
    const content = this.getContent();
    if (!content) return;

    this.runningAnimation = popIn(content);
    await this.runningAnimation.finished;
  }

  /**
   * Handles the popover's state transition from showing to hidden, emitting related events.
   */
  private async handleClose() {
    this.postBeforeToggle.emit({ willOpen: false });

    this.cleanup();

    this.host.style.removeProperty(AVAILABLE_WIDTH_PROPERTY);
    this.host.style.removeProperty(AVAILABLE_HEIGHT_PROPERTY);
    this.host.style.removeProperty(ANCHOR_WIDTH_PROPERTY);
    this.host.style.removeProperty(SAFE_SPACE_PROPERTY);

    this.postToggle.emit({ isOpen: false });
    this.postHide.emit();
  }

  /**
   * Listen for changes that affect the popover's position and update it accordingly.
   */
  private startAutoUpdate() {
    if (!this.host || !this.anchorRef) return;

    this.stopAutoUpdate = autoUpdate(this.anchorRef, this.host, () =>
      this.updatePosition(this.autoResize),
    );
  }

  /**
   * Updates the position of the popover based on the anchor's position and the specified placement.
   * @param withSize - Whether to resize the popover based on the available space.
   */
  private async updatePosition(withSize: boolean = false) {
    if (!this.anchorRef) return;
    this.host.style.setProperty(
      ANCHOR_WIDTH_PROPERTY,
      `${this.anchorRef.getBoundingClientRect().width}px`,
    );
    const { x, y, middlewareData, placement } = await this.computePosition(withSize);

    // Hide the popover if the anchor is outside the scrollport.
    if (middlewareData.hide?.referenceHidden) {
      this.host.hidePopover();
      return;
    }

    this.side = getSide(placement);

    // Position the popover.
    this.host.style.left = `${x}px`;
    this.host.style.top = `${y}px`;

    // Position the indicator arrow.
    if (middlewareData.arrow) {
      this.arrowRef.style.left = middlewareData.arrow.x ? `${middlewareData.arrow.x}px` : '';
      this.arrowRef.style.top = middlewareData.arrow.y ? `${middlewareData.arrow.y}px` : '';
      this.arrowRef.style[getOppositeSide(this.side)] = `-${this.arrowRef.offsetWidth / 2}px`;
    }

    // Set the safe space polygon.
    if (middlewareData[SAFE_SPACE_MIDDLEWARE]) {
      this.host.style.setProperty(
        SAFE_SPACE_PROPERTY,
        middlewareData[SAFE_SPACE_MIDDLEWARE].polygon,
      );
    }
  }

  private async computePosition(withSize: boolean) {
    const padding = this.edgeGap ?? 0;

    const middleware: Middleware[] = [
      offset(this.offset ?? (this.arrow ? padding + 4 : padding)),
      inline(),
    ];

    const flipMiddleware = flip({ padding, minSize: this.getContentMinSize() });
    const shiftMiddleware = shift({ limiter: limitShift({ offset: 32 }), padding });

    // `flip` should come before `shift` for edge-aligned placements
    // (see https://floating-ui.com/docs/flip#combining-with-shift).
    if (this.placement?.includes('-')) middleware.push(flipMiddleware, shiftMiddleware);
    else middleware.push(shiftMiddleware, flipMiddleware);

    if (withSize) {
      middleware.push(
        size({
          padding,
          apply({ availableWidth, availableHeight, elements }) {
            elements.floating.style.setProperty(
              AVAILABLE_WIDTH_PROPERTY,
              `${Math.max(0, availableWidth)}px`,
            );
            elements.floating.style.setProperty(
              AVAILABLE_HEIGHT_PROPERTY,
              `${Math.max(0, availableHeight)}px`,
            );
          },
        }),
      );
    }

    if (this.arrow) middleware.push(arrow({ element: this.arrowRef, padding }));
    if (this.safeSpace) middleware.push(safeSpace());

    // `hide` should generally be placed at the end of the middleware chain
    // (see https://floating-ui.com/docs/hide#order).
    if (this.autoHide) middleware.push(hide({ strategy: 'referenceHidden' }));

    return computePositionWithSafeArea(this.anchorRef, this.host, {
      placement: this.placement ?? 'top',
      strategy: 'fixed',
      middleware,
    });
  }

  render() {
    return (
      <Host data-version={version} popover="auto">
        <div part="post-popovercontainer-content">
          {this.arrow && (
            <span data-side={this.side} class="arrow" ref={el => (this.arrowRef = el)}></span>
          )}
          {/* exposed via ::part for consuming components to activate as a bleed mask */}
          <span part="post-popovercontainer-border-mask"></span>
          <slot></slot>
        </div>
      </Host>
    );
  }
}
