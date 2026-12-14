import { nanoid, Type } from '@/utils';
import { version } from '@root/package.json';
import { Build, Component, Element, h, Host, Prop, Watch } from '@stencil/core';

const TRIGGER_EVENTS = ['pointerenter', 'pointerleave', 'focusin', 'focusout'];
let isFocusable: ((element: HTMLElement) => boolean) | undefined;

/**
 * @slot default - Content to trigger the tooltip. Can contain any focusable element or will be made focusable automatically. A `<post-tooltip>` can also be placed here, in which case the `for` property is not needed.
 */
@Component({
  tag: 'post-tooltip-trigger',
  styleUrl: 'post-tooltip-trigger.scss',
  shadow: true,
})
export class PostTooltipTrigger {
  @Element() host: HTMLPostTooltipTriggerElement;

  /**
   * ID of the tooltip element that this trigger is linked to.
   * Not needed if the `<post-tooltip>` is placed inside the `<post-tooltip-trigger>`.
   */
  @Prop({ reflect: true })
  @Type('string')
  for?: string;

  @Watch('for')
  onForChange() {
    if (this.isLoaded) this.refresh();
  }

  /**
   * Delay (in milliseconds) before the tooltip is shown.
   */
  @Prop() delay: number = 0;

  /**
   * Reference to the element inside the host that will act as the trigger.
   */
  private trigger: HTMLElement | null = null;

  /**
   * ID that was added to the `aria-describedby` attribute of the trigger,
   * kept so that exactly this ID can be removed again.
   */
  private describedById: string | null = null;

  /**
   * Tooltip on which the pointer listeners are currently registered.
   */
  private listenedTooltip: HTMLPostTooltipElement | null = null;

  /**
   * Whether the component has loaded, used to restore the trigger when the host is reconnected.
   */
  private isLoaded = false;

  /**
   * Timeout ID for the delay.
   */
  private delayTimeout: ReturnType<typeof globalThis.setTimeout> | null = null;

  /**
   * Bound event handlers for proper removal
   */
  private boundTriggerHandler: (event: Event) => void;
  private boundTooltipHandler: (event: PointerEvent) => void;

  constructor() {
    this.boundTriggerHandler = this.handleTriggerEvent.bind(this);
    this.boundTooltipHandler = this.handleTooltipEvent.bind(this);
  }

  /**
   * Tooltip placed directly inside the trigger, if any.
   */
  private get wrappedTooltip(): HTMLPostTooltipElement | null {
    // `children` instead of `:scope > post-tooltip`, which the SSR mock document does not support
    const wrapped = Array.from(this.host.children).find(el => el.localName === 'post-tooltip');
    return (wrapped as HTMLPostTooltipElement) ?? null;
  }

  /**
   * Tooltip linked to the trigger: a wrapped tooltip takes precedence over the `for` reference.
   */
  private get tooltip(): HTMLPostTooltipElement | null {
    if (Build.isServer) return null;

    const wrapped = this.wrappedTooltip;
    if (wrapped) return wrapped;

    if (!this.for) return null;

    const ref = document.getElementById(this.for);
    return ref?.localName === 'post-tooltip' ? (ref as HTMLPostTooltipElement) : null;
  }

  componentWillLoad() {
    if (Build.isBrowser) {
      // Load ally.js lazily; setupTrigger uses optional chaining to handle the
      // case where it hasn't loaded yet (falls back to adding tabindex="0").
      import('ally.js/is/focusable').then(m => {
        isFocusable ??= m.default;
      });
    }
  }

  connectedCallback() {
    // componentDidLoad only runs once: restore the trigger when the host is moved in the DOM
    if (this.isLoaded) {
      this.attachListeners();
      this.refresh();
    }
  }

  componentDidLoad() {
    this.isLoaded = true;
    this.attachListeners();
    this.refresh();

    if (!this.trigger) {
      console.warn(
        'No content found in the post-tooltip-trigger slot. Please insert a focusable element or content that can receive focus.',
      );
    } else if (!this.describedById) {
      console.error(
        'No tooltip linked to the <post-tooltip-trigger>. Either set its `for` property to the ID of a <post-tooltip>, or place the <post-tooltip> inside the <post-tooltip-trigger>.',
      );
    }
  }

  disconnectedCallback() {
    this.removeListeners();
    this.removeTooltipListeners();
    this.cleanupTrigger();

    if (this.delayTimeout) {
      clearTimeout(this.delayTimeout);
      this.delayTimeout = null;
    }
  }

  /**
   * Re-links the trigger and the tooltip, e.g. after the slotted content or the `for` property changed.
   */
  private refresh() {
    this.cleanupTrigger();
    this.setupTrigger();
    this.attachTooltipListeners();
  }

  private cleanupTrigger() {
    if (this.trigger) {
      if (this.describedById) {
        const newDescribedBy = (this.trigger.getAttribute('aria-describedby') || '')
          .split(/\s+/)
          .filter(id => id && id !== this.describedById)
          .join(' ');

        if (newDescribedBy) {
          this.trigger.setAttribute('aria-describedby', newDescribedBy);
        } else {
          this.trigger.removeAttribute('aria-describedby');
        }
      }

      this.trigger = null;
    }

    this.describedById = null;
  }

  private setupTrigger() {
    // The first slotted element that is not the wrapped tooltip acts as the trigger
    this.trigger =
      (Array.from(this.host.children).find(el => el.localName !== 'post-tooltip') as HTMLElement) ??
      null;

    if (!this.trigger) return;

    if (!isFocusable?.(this.trigger)) {
      this.trigger.setAttribute('tabindex', '0');
    }

    const tooltipId = this.getTooltipId();
    if (!tooltipId) return;

    const describedBy = this.trigger.getAttribute('aria-describedby') || '';
    if (!describedBy.split(/\s+/).includes(tooltipId)) {
      this.trigger.setAttribute('aria-describedby', `${describedBy} ${tooltipId}`.trim());
    }
    this.describedById = tooltipId;
  }

  /**
   * Returns the ID used to reference the tooltip from the trigger's `aria-describedby`.
   * A wrapped tooltip without an ID gets a generated one.
   */
  private getTooltipId(): string | null {
    const wrapped = this.wrappedTooltip;
    if (wrapped) {
      wrapped.id ||= `tooltip-${nanoid(6)}`;
      return wrapped.id;
    }

    return this.for || null;
  }

  private attachListeners() {
    TRIGGER_EVENTS.forEach(event => {
      this.host.addEventListener(event, this.boundTriggerHandler);
    });
  }

  private removeListeners() {
    TRIGGER_EVENTS.forEach(event => {
      this.host.removeEventListener(event, this.boundTriggerHandler);
    });
  }

  private attachTooltipListeners() {
    const tooltip = this.tooltip;
    if (tooltip === this.listenedTooltip) return;

    this.removeTooltipListeners();
    if (!tooltip) return;

    tooltip.addEventListener('pointerenter', this.boundTooltipHandler);
    tooltip.addEventListener('pointerleave', this.boundTooltipHandler);
    this.listenedTooltip = tooltip;
  }

  private removeTooltipListeners() {
    if (!this.listenedTooltip) return;

    this.listenedTooltip.removeEventListener('pointerenter', this.boundTooltipHandler);
    this.listenedTooltip.removeEventListener('pointerleave', this.boundTooltipHandler);
    this.listenedTooltip = null;
  }

  private handleTriggerEvent(event: Event) {
    switch (event.type) {
      case 'pointerenter':
      case 'focusin':
      case 'long-press':
        this.handleEnter();
        break;
      case 'pointerleave':
      case 'focusout':
        this.handleLeave(event as PointerEvent);
        break;
    }
  }

  private handleTooltipEvent(event: PointerEvent) {
    switch (event.type) {
      case 'pointerenter':
        this.handleEnter();
        break;
      case 'pointerleave':
        this.handleLeave(event);
        break;
    }
  }

  private handleEnter() {
    if (this.delayTimeout) {
      clearTimeout(this.delayTimeout);
      this.delayTimeout = null;
    }
    this.interestHandler();
  }

  private handleLeave(event: PointerEvent) {
    const newTarget = event.relatedTarget as HTMLElement | null;
    const tooltip = this.tooltip;

    // Keep the tooltip open while the pointer moves between the tooltip and the trigger
    // (including the trigger's child elements: with a wrapped tooltip, the host does not
    // receive a new `pointerenter` when the pointer comes back from the tooltip).
    if (
      newTarget &&
      ((tooltip && tooltip.contains(newTarget)) || this.trigger?.contains(newTarget))
    ) {
      return;
    }

    this.interestLostHandler();
  }

  private interestHandler() {
    if (this.trigger) {
      if (this.delay > 0) {
        this.delayTimeout = globalThis.setTimeout(() => {
          this.tooltip?.show(this.trigger);
          this.delayTimeout = null;
        }, this.delay);
      } else {
        this.tooltip?.show(this.trigger);
      }
    }
  }

  private interestLostHandler() {
    if (this.delayTimeout) {
      clearTimeout(this.delayTimeout);
      this.delayTimeout = null;
    }
    this.tooltip?.hide();
  }

  render() {
    return (
      <Host data-version={version}>
        <slot onSlotchange={() => this.refresh()}></slot>
      </Host>
    );
  }
}
