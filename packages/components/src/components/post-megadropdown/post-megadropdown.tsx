import { slide } from '@/animations';
import { fadeSlide, FadeSlideOptions } from '@/animations/fade-slide';
import { Required, Type } from '@/utils';
import { breakpoint, Device } from '@/utils/breakpoints';
import { getFocusableChildren } from '@/utils/get-focusable-children';
import { version } from '@root/package.json';
import {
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

/**
 * @slot - Slot for placing the content of the megadropdown.
 */
@Component({
  tag: 'post-megadropdown',
  styleUrl: 'post-megadropdown.scss',
  shadow: true,
})
export class PostMegadropdown {
  private firstFocusableEl: HTMLElement | null;
  private lastFocusableEl: HTMLElement | null;

  /** Tracks the currently active dropdown instance. */
  private static activeDropdown: PostMegadropdown | null = null;

  private defaultSlotObserver: MutationObserver;

  private currentAnimation: Animation | null = null;
  private animatedContainer: HTMLElement;
  private animationDirection: 'in' | 'out' | null = null;

  private fsAnimationOptions: Partial<FadeSlideOptions> = {
    translate: -10,
    duration: 350,
    easing: 'headerEase',
  };

  @Element() host: HTMLPostMegadropdownElement;

  /**
   * An accessible label for the close button visible on desktop
   */
  @Prop({ reflect: true })
  @Required()
  @Type('string')
  textClose!: string;

  /**
   * A label for the back button visible on tablet and mobile
   */
  @Prop({ reflect: true })
  @Required()
  @Type('string')
  textBack!: string;

  @State() device: Device = breakpoint.get('device');

  /**
   * Holds the current visibility state of the dropdown.
   * This state is internally managed to track whether the dropdown is open (`true`) or closed (`false`),
   * and updates automatically when the dropdown is toggled.
   */
  @State() isVisible: boolean = false;

  @State() trigger: boolean = false;

  @State() megadropdownTitle: string;

  /** Holds the current animation class. */
  @State() animationClass: string | null = null;

  private get megadropdownTrigger(): Element | null {
    const hostId = this.host.getAttribute('id');
    return hostId ? document.querySelector(`post-megadropdown-trigger[for="${hostId}"]`) : null;
  }

  /**
   * Emits when the dropdown is shown or hidden.
   * The event payload is an object.
   * `isVisible` is true when the dropdown gets opened and false when it gets closed
   * `focusParent` determines whether after the closing of the mega dropdown, the focus should go back to the trigger parent or naturally go to the next focusable element in the page
   **/
  @Event() postToggleMegadropdown: EventEmitter<{ isVisible: boolean; focusParent?: boolean }>;

  constructor() {
    this.keyboardHandler = this.keyboardHandler.bind(this);
    this.handleTabOutside = this.handleTabOutside.bind(this);
    this.handleClickOutside = this.handleClickOutside.bind(this);
  }

  connectedCallback() {
    globalThis.addEventListener('postBreakpoint:device', this.breakpointChange);
  }

  componentDidRender() {
    this.getFocusableElements();
  }

  componentDidLoad() {
    this.checkInitialAriaCurrent();
    this.setupObserver();
    this.handleAriaCurrentChange([]);
  }

  disconnectedCallback() {
    globalThis.removeEventListener('postBreakpoint:device', this.breakpointChange);

    if (PostMegadropdown.activeDropdown === this) PostMegadropdown.activeDropdown = null;
    this.removeListeners();

    if (this.defaultSlotObserver) {
      this.defaultSlotObserver.disconnect();
    }
  }

  /**
   * Toggles the dropdown visibility based on its current state.
   */
  @Method()
  async toggle() {
    if (this.animationDirection) {
      // If this is already animating towards a future state -> reverse intent
      return this.animationDirection === 'in' ? this.hide() : this.show();
    }

    return this.isVisible ? this.hide() : this.show();
  }

  /**
   * Displays the dropdown.
   */
  @Method()
  async show() {
    if (this.device !== 'desktop') {
      const trigger = this.megadropdownTrigger;
      if (trigger) this.megadropdownTitle = trigger.innerHTML;
    }

    let switching = false;
    if (PostMegadropdown.activeDropdown && PostMegadropdown.activeDropdown !== this) {
      // Close the previously active dropdown without animation
      PostMegadropdown.activeDropdown.forceClose();
      // We're switching from another megadropdown => do not run the entry animation
      switching = true;
    }

    this.cancelAnimation();

    // Set the megadropdown visible and mark it as the active dropdown
    this.isVisible = true;
    PostMegadropdown.activeDropdown = this;

    // Update trigger state
    this.postToggleMegadropdown.emit({ isVisible: true });

    if (switching) {
      // When switching between megadropdowns, skip entry animation
      this.focusFirst();
      this.addListeners();
    } else {
      try {
        await this.animate('in');
        this.focusFirst();
        // After the megadropdown has finished entry animation
        this.addListeners();
      } catch {
        // Open animation was cancelled - reset state
        this.removeListeners();
        this.isVisible = false;
        if (PostMegadropdown.activeDropdown === this) PostMegadropdown.activeDropdown = null;
        this.postToggleMegadropdown.emit({ isVisible: false, focusParent: true });
      }
    }
  }

  /**
   * Hides the dropdown with an animation.
   */
  @Method()
  async hide(focusParent = true, forceClose = false) {
    if (forceClose) {
      this.forceClose();
      return;
    }

    // Already closed or already closing
    if (!this.isVisible || this.animationDirection === 'out') return;

    // Update trigger state
    this.postToggleMegadropdown.emit({ isVisible: false, focusParent: focusParent });

    try {
      await this.animate('out');

      // After the closing animation finishes set the megadropdown as non visible
      this.isVisible = false;
      this.removeListeners();
      if (PostMegadropdown.activeDropdown === this) PostMegadropdown.activeDropdown = null;
    } catch {
      // Closing animation was cancelled - reset state
      PostMegadropdown.activeDropdown = this;
      this.addListeners();
      this.isVisible = true;
      this.postToggleMegadropdown.emit({ isVisible: true, focusParent: false });
    }
  }

  /**
   * Sets focus to the first focusable element within the component.
   */
  @Method()
  async focusFirst() {
    this.firstFocusableEl?.focus();
  }

  /**
   * Forces the dropdown to close without animation.
   */
  private forceClose() {
    this.removeListeners();
    this.postToggleMegadropdown.emit({ isVisible: false, focusParent: false });
    this.isVisible = false;
    if (PostMegadropdown.activeDropdown === this) PostMegadropdown.activeDropdown = null;
  }

  // Run the respective animation
  private createAnimation(direction: 'in' | 'out'): Animation {
    // Keep the last frame of the closing animation until the container is hidden,
    // otherwise it snaps back to full opacity for a frame before display: none is applied
    const fill: FillMode = direction === 'out' ? 'forwards' : 'none';

    if (this.device === 'desktop') {
      return fadeSlide(this.animatedContainer, direction, { ...this.fsAnimationOptions, fill });
    }

    return slide(this.animatedContainer, direction, {
      translate: 100,
      duration: 350,
      easing: direction === 'in' ? 'ease-in' : 'ease-out',
      fill,
    });
  }

  private async animate(direction: 'in' | 'out'): Promise<void> {
    this.cancelAnimation();
    this.currentAnimation = this.createAnimation(direction);

    // Used to avoid toggle() de-sync and double hide() calls
    this.animationDirection = direction;
    try {
      await this.currentAnimation.finished;
    } finally {
      if (this.animationDirection === direction) this.animationDirection = null;
    }

    // The closing animation is kept (fill: forwards) and cancelled by the next animate() call
    if (direction === 'in') this.currentAnimation = null;
  }

  private cancelAnimation() {
    this.currentAnimation?.cancel();
    this.currentAnimation = null;
  }

  private readonly breakpointChange = (e: CustomEvent) => {
    this.device = e.detail;
    this.cancelAnimation();
  };

  private readonly handleClickOutside = async (event: MouseEvent) => {
    if (this.device !== 'desktop') return;

    const target = event.target as Node;

    if (this.host.contains(target)) {
      return;
    }

    // Ignore clicks on the trigger or its contents to prevent running hide() twice
    if (this.megadropdownTrigger?.contains(target)) {
      return;
    }

    if (target instanceof HTMLElement) {
      const trigger = target.closest('post-megadropdown-trigger');

      if (trigger) {
        const targetDropdownId = trigger.getAttribute('for');

        if (targetDropdownId !== this.host.id) {
          return;
        }
      }
    }
    await this.hide(false);
  };

  private addListeners() {
    this.host.addEventListener('keydown', this.keyboardHandler);
    document.addEventListener('keyup', this.handleTabOutside);
    document.addEventListener('mousedown', this.handleClickOutside);
  }

  private removeListeners() {
    this.host.removeEventListener('keydown', this.keyboardHandler);
    document.removeEventListener('keyup', this.handleTabOutside);
    document.removeEventListener('mousedown', this.handleClickOutside);
  }

  private getFocusableElements() {
    const focusableElements = [
      ...getFocusableChildren(this.host),
      ...getFocusableChildren(this.host.shadowRoot),
    ];

    this.firstFocusableEl = focusableElements[0];
    this.lastFocusableEl = focusableElements.at(-1);
  }

  // Loop through the focusable children
  private keyboardHandler(e: KeyboardEvent) {
    if (e.key !== 'Tab' || this.device === 'desktop') return;

    const activeElement = this.host.shadowRoot.activeElement || document.activeElement;
    if (e.shiftKey && activeElement === this.firstFocusableEl) {
      // If back tab (TAB + Shift) and first element is focused, focus goes to the last element of the megadropdown
      e.preventDefault();
      this.lastFocusableEl.focus();
    } else if (!e.shiftKey && activeElement === this.lastFocusableEl) {
      // If TAB and last element is focused, focus goes back to the first element of the megadropdown
      e.preventDefault();
      this.firstFocusableEl.focus();
    }
  }

  private handleTabOutside(e: KeyboardEvent) {
    if (e.key !== 'Tab' || this.device !== 'desktop' || !this.isVisible) return;

    const target = e.target as Node;
    if (this.host.contains(target)) return;

    // Focus on the own trigger keeps it open, Enter / Space on the trigger closes it
    if (this.megadropdownTrigger?.contains(target)) return;

    this.hide(false);
  }

  /**
   * Sets up a MutationObserver on the host to watch for changes
   * in `aria-current` attributes.
   */
  private setupObserver() {
    const config: MutationObserverInit = {
      subtree: true,
      attributes: true,
      attributeFilter: ['aria-current'],
    };

    this.defaultSlotObserver = new MutationObserver(this.handleAriaCurrentChange.bind(this));
    this.defaultSlotObserver.observe(this.host, config);
  }

  /**
   * Adds or removes the 'active' class on the megadropdown trigger button
   * based on the active state.
   *
   * @param isActive - Whether the trigger should appear active
   */
  private setTriggerActive(isActive: boolean) {
    const trigger = this.megadropdownTrigger;
    if (trigger) trigger.setAttribute('active', isActive.toString());
  }

  /**
   * Updates the megadropdown trigger state when the megadropdown content changes.
   * Checks if any element inside the megadropdown has `aria-current="page"`
   * and sets the trigger as active accordingly.
   */
  private handleAriaCurrentChange(mutations: MutationRecord[]) {
    if (mutations.length === 0) return;
    const hasCurrentPage = mutations.some(
      m => m.target instanceof HTMLElement && m.target.getAttribute('aria-current') === 'page',
    );
    this.setTriggerActive(hasCurrentPage);
  }

  /**
   * Checks on initialization if any element inside the megadropdown
   * has `aria-current="page"` and sets the trigger as active if so.
   */
  private checkInitialAriaCurrent() {
    const hasCurrentPage = this.host.querySelector('[aria-current="page"]');
    if (hasCurrentPage) this.setTriggerActive(true);
  }

  render() {
    const containerStyle = this.isVisible ? {} : { display: 'none' };

    return (
      <Host version={version}>
        <div ref={el => (this.animatedContainer = el)} class="megadropdown" style={containerStyle}>
          <div class="section">
            {this.device !== 'desktop' && this.megadropdownTitle && (
              <p class="megadropdown-title">{this.megadropdownTitle}</p>
            )}

            <div class="megadropdown-content">
              <slot></slot>
            </div>

            {this.device === 'desktop' ? (
              <post-closebutton
                onClick={() => this.hide(true)}
                class="close-button"
                size="small"
                placement="manual"
              >
                {this.textClose}
              </post-closebutton>
            ) : (
              <button onClick={() => this.hide(true)} class="back-button">
                <post-icon name="arrowleft"></post-icon>
                {this.textBack}
              </button>
            )}
          </div>
        </div>
      </Host>
    );
  }
}
