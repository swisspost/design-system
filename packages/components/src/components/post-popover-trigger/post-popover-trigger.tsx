import { Type } from '@/utils';
import { version } from '@root/package.json';
import { Build, Component, Element, h, Host, Prop, State, Watch } from '@stencil/core';
import isFocusable from 'ally.js/is/focusable';

/**
 * @slot - Slot for the focusable element that toggles the popover, usually a `<button>`.
 */
@Component({
  tag: 'post-popover-trigger',
  styleUrl: 'post-popover-trigger.scss',
  shadow: true,
})
export class PostPopoverTrigger {
  @Element() host: HTMLPostPopoverTriggerElement;

  /**
   * ID of the popover element that this trigger is linked to. Used to open and close the popover.
   */
  @Prop({ reflect: true })
  @Type('string')
  for?: string;

  /**
   * Manages the accessibility attribute `aria-expanded` to indicate whether the associated popover is expanded or collapsed.
   */
  @State() ariaExpanded: boolean = false;

  /**
   * Holds the state of the popover toggle
   */
  @State() private popoverOpen: boolean = false;

  @Watch('popoverOpen')
  syncAriaExpanded(newValue: boolean) {
    this.ariaExpanded = newValue;
    if (this.trigger) {
      this.trigger.setAttribute('aria-expanded', String(newValue));
    }
  }

  /**
   * Watch for changes to the `for` property to validate its type and ensure it is a string.
   * @param forValue - The new value of the `for` property.
   */
  /**
   * Reference to the element inside the host that will act as the trigger.
   */
  private trigger: HTMLElement;

  private hasAriaControlsElements(
    el: HTMLElement,
  ): el is HTMLElement & { ariaControlsElements: HTMLElement[] } {
    return 'ariaControlsElements' in el;
  }

  private readonly boundHandleToggle: (event: Event) => void;
  private readonly boundHandleKeyDown: (event: Event) => void;
  private readonly boundHandlePostToggle: (event: CustomEvent<{ isOpen: boolean }>) => void;

  // Gets the associated to the trigger popover element
  private get popover(): HTMLPostPopoverElement | null {
    return this.findPopover(true);
  }

  private findPopover(logError: boolean): HTMLPostPopoverElement | null {
    const ref = this.host.querySelector('post-popover') ?? document.getElementById(this.for);

    if (!ref) {
      if (!logError) return null;

      const target = this.for ? `with ID: ${this.for}` : 'inside the <post-popover-trigger>';
      console.error(`No post-popover found ${target}.`);
      return null;
    }
    return ref?.localName === 'post-popover' ? (ref as HTMLPostPopoverElement) : null;
  }

  private setupTrigger() {
    const popover = this.popover;
    this.trigger = this.host.querySelector('*');

    if (!this.trigger) {
      console.error(
        'No content found in the post-popover-trigger slot. Please insert a focusable element or content that can receive focus.',
      );
      return;
    }

    // check if its not focusable and add aria role and tabindex (the focus check needs a browser)
    if (!Build.isServer && !isFocusable(this.trigger)) {
      this.trigger.setAttribute('tabindex', '0');
      this.trigger.setAttribute('role', 'button');
    }

    if (!popover) return;

    // Set aria attributes
    this.trigger.setAttribute('aria-expanded', this.ariaExpanded.toString());
    this.trigger.setAttribute('aria-haspopup', 'true');

    this.setAriaControls(this.trigger, popover);

    this.trigger?.addEventListener('click', this.boundHandleToggle);
    this.trigger?.addEventListener('keydown', this.boundHandleKeyDown);
  }

  // Sets aria-controls depending on the popover/trigger relationship
  private setAriaControls(trigger: HTMLElement, popover: HTMLPostPopoverElement) {
    if (this.for) {
      trigger.setAttribute('aria-controls', this.for);
      return;
    }

    if (this.hasAriaControlsElements(trigger)) {
      trigger.ariaControlsElements = [popover];
      return;
    }

    // a generated id would differ on every render, so it is only created in the browser
    if (!popover.id && !Build.isServer) {
      // eslint-disable-next-line no-restricted-syntax -- browser only
      popover.id = `popover-${crypto.randomUUID()}`;
    }
    if (popover.id) trigger.setAttribute('aria-controls', popover.id);
  }

  private handleToggle() {
    this.popover?.toggle(this.trigger);
    this.focusTrigger();
  }

  private focusTrigger() {
    // Restores focus to the trigger
    if (!this.popoverOpen && this.trigger) {
      this.trigger.focus({ preventScroll: true });
    }
  }

  private readonly handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      this.handleToggle();
    }
  };

  constructor() {
    this.boundHandleToggle = this.handleToggle.bind(this);
    this.boundHandleKeyDown = this.handleKeyDown.bind(this);
    this.boundHandlePostToggle = (event: CustomEvent<{ isOpen: boolean }>) => {
      this.popoverOpen = event.detail.isOpen;
      this.focusTrigger();
    };
  }

  componentDidLoad() {
    this.setupTrigger();
    this.popover?.addEventListener('postToggle', this.boundHandlePostToggle);
  }

  disconnectedCallback() {
    this.trigger?.removeEventListener('click', this.boundHandleToggle);
    this.trigger?.removeEventListener('keydown', this.boundHandleKeyDown);
    // The popover may already be removed when the trigger gets disconnected, so don't log an error
    this.findPopover(false)?.removeEventListener('postToggle', this.boundHandlePostToggle);
  }

  render() {
    return (
      <Host data-version={version}>
        <slot onSlotchange={() => this.setupTrigger()}></slot>
      </Host>
    );
  }
}
