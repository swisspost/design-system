import { fade } from '@/animations';
import { AnimationOptions } from '@/animations/types';
import { SwitchVariant } from '@/components';
import { Required, Type } from '@/utils';
import { breakpoint, Device } from '@/utils/breakpoints';
import { EffectManager } from '@/utils/effect-manager';
import { EventFrom } from '@/utils/event-from';
import { getDeepFocusableChildren } from '@/utils/get-focusable-children';
import { version } from '@root/package.json';
import {
  Build,
  Component,
  Element,
  h,
  Host,
  Listen,
  Method,
  Prop,
  State,
  Watch,
} from '@stencil/core';

/**
 * @slot post-logo - Should be used together with the `<post-logo>` component.
 * @slot global-nav-primary - Holds search button in the global header.
 * @slot global-nav-secondary - Holds an `<ul>` with meta navigation links.
 * @slot language-menu - Should be used with the `<post-language-menu>` component.
 * @slot side-nav - Should be used with the `<post-side-navigation>` component.
 * @slot title - Holds the application title.
 * @slot main-nav - Has a default slot because it's only meant to be used in the `<post-header>`.
 * @slot audience - Holds the list of buttons to choose the audience.
 * @slot post-login - Holds the user menu or login button in the global header.
 * @slot local-nav - Holds controls specific to the current application.
 */

@Component({
  tag: 'post-header',
  shadow: true,
  styleUrl: './post-header.scss',
})
export class PostHeader {
  private firstFocusableEl: HTMLElement | null;
  private lastFocusableEl: HTMLElement | null;
  private burgerMenuButton: HTMLPostTogglebuttonElement | null;
  private burgerMenu: HTMLElement;
  private burgerMenuAnimation: Animation;
  private scrollParentResizeObserver: ResizeObserver;
  private localHeaderResizeObserver: ResizeObserver;
  private scrollMaxResizeObserver: ResizeObserver;
  private visibilityResizeObserver: ResizeObserver;
  private slottedContentObserver: MutationObserver;
  private globalHeader: HTMLElement;
  private localHeader: HTMLElement;
  private scrollEventTarget: typeof globalThis | HTMLElement;
  private scrollMaxElement: HTMLElement;
  private scrollMax = Infinity;
  private lastScrollTop: number;
  private scrollPosition = 0;

  private readonly effects = new EffectManager(this);
  private readonly throttledResize = this.effects.throttle(this.updateLocalHeaderHeight, 50);

  private get hasBurgerMenu(): boolean {
    return (
      this.device !== 'desktop' &&
      (this.hasMainNav || this.hasAudience || this.hasGlobalNavSecondary)
    );
  }

  private animationOptions: Partial<AnimationOptions> = {
    duration: 350,
    easing: 'headerEase',
  };

  get scrollParent(): HTMLElement {
    const frozenScrollParent: HTMLElement | null = document.querySelector(
      '[data-post-scroll-locked]',
    );

    if (frozenScrollParent) return frozenScrollParent;

    let element: HTMLElement | null = this.host.parentElement;

    while (element) {
      const overflow = getComputedStyle(element).overflowY;

      if (['auto', 'scroll'].includes(overflow)) {
        return element;
      }

      element = element.parentElement;
    }

    return document.body;
  }

  private get scrollEventTargetCandidate(): typeof globalThis | HTMLElement {
    const scrollParent = this.scrollParent;

    return scrollParent === document.body || scrollParent === document.documentElement
      ? globalThis
      : scrollParent;
  }

  @Element() host: HTMLPostHeaderElement;

  @State() device: Device = breakpoint.get('device');
  @State() hasTitle: boolean = true;
  @State() hasMainNav: boolean = true;
  @State() hasAudience: boolean = true;
  @State() hasGlobalNavSecondary: boolean = true;
  @State() hasLocalNav: boolean = true;
  @State() burgerMenuExtended: boolean = false;
  @State() megadropdownOpen: boolean = false;

  /**
   * Makes the header content span the full width on screens larger than 1440px.
   */
  @Prop({ reflect: true })
  @Required()
  @Type('boolean')
  fullWidth = false;

  /**
   * The label of the burger menu button.
   */
  @Prop({ reflect: true })
  @Required()
  @Type('string')
  textMenu!: string;

  @Watch('device')
  @Watch('burgerMenuExtended')
  lockBody(newValue: boolean | string, _oldValue: boolean | string, propName: string) {
    const scrollParent = this.scrollParent;
    const burgerMenuExtended =
      propName === 'burgerMenuExtended' ? newValue : this.burgerMenuExtended;

    if (this.device !== 'desktop' && burgerMenuExtended) {
      scrollParent.dataset.postScrollLocked = '';
      this.host.addEventListener('keydown', this.keyboardHandler);
    } else {
      delete scrollParent.dataset.postScrollLocked;
      this.host.removeEventListener('keydown', this.keyboardHandler);
    }
    this.updateScrollParentHeight();
  }

  constructor() {
    this.handleScrollEvent = this.handleScrollEvent.bind(this);
    this.updateScrollParentHeight = this.updateScrollParentHeight.bind(this);
    this.updateLocalHeaderHeight = this.updateLocalHeaderHeight.bind(this);
    this.updateScrollMax = this.updateScrollMax.bind(this);
    this.updateVisibility = this.updateVisibility.bind(this);
    this.keyboardHandler = this.keyboardHandler.bind(this);
    this.handleLinkClick = this.handleLinkClick.bind(this);
    this.checkSlottedContent = this.checkSlottedContent.bind(this);
    this.megadropdownStateHandler = this.megadropdownStateHandler.bind(this);
  }

  private readonly breakpointChange = (e: CustomEvent) => {
    const previousDevice = this.device;
    this.device = e.detail;
    this.switchLanguageSwitchMode();

    const wasDesktop = previousDevice === 'desktop';
    const isNowMobileOrTablet = this.device !== 'desktop';
    const isNowDesktop = this.device === 'desktop';

    if (wasDesktop && isNowMobileOrTablet && this.megadropdownOpen) {
      this.burgerMenuExtended = true;
    }

    if (isNowDesktop && this.burgerMenuExtended) {
      this.closeBurgerMenu();
    }
  };

  connectedCallback() {
    globalThis.addEventListener('resize', this.throttledResize, { passive: true });
    this.scrollEventTarget = this.scrollEventTargetCandidate;
    this.scrollEventTarget.addEventListener('scroll', this.onScroll, {
      passive: true,
    });
    document.addEventListener('postToggleMegadropdown', this.megadropdownStateHandler);
    globalThis.addEventListener('postBreakpoint:device', this.breakpointChange);

    this.handleVisibilityChange();
    this.handleScrollParentResize();
    this.handleScrollMaxResize();
    this.lockBody(false, this.burgerMenuExtended, 'burgerMenuExtended');
  }

  componentWillRender() {
    this.handleScrollEvent();
    this.handleSlottedContentChanges();
    this.switchLanguageSwitchMode();
  }

  componentDidRender() {
    this.getFocusableElements();
    this.handleLocalHeaderResize();
    this.handleScrollMaxResize();

    // When a megadropdown is open on desktop and the user resizes to mobile, we set
    // burgerMenuExtended = true but burgerMenuButton doesn't exist yet — it only renders
    // on mobile/tablet. Syncing here ensures it gets the correct toggled state on resize.
    if (this.burgerMenuButton && this.burgerMenuButton.toggled !== this.burgerMenuExtended) {
      this.burgerMenuButton.toggled = this.burgerMenuExtended;
    }
  }

  componentDidLoad() {
    this.updateLocalHeaderHeight();
    this.host.shadowRoot.addEventListener('click', this.handleLinkClick);
  }

  // Clean up possible side effects when post-header is disconnected
  disconnectedCallback() {
    this.effects.disconnect();

    globalThis.removeEventListener('postBreakpoint:device', this.breakpointChange);
    globalThis.removeEventListener('resize', this.throttledResize);
    this.scrollEventTarget?.removeEventListener('scroll', this.onScroll);
    this.scrollEventTarget = undefined;
    document.removeEventListener('postToggleMegadropdown', this.megadropdownStateHandler);
    this.host.removeEventListener('keydown', this.keyboardHandler);
    if (this.host.shadowRoot) {
      this.host.shadowRoot.removeEventListener('click', this.handleLinkClick);
    }

    if (this.scrollParentResizeObserver) {
      this.scrollParentResizeObserver.disconnect();
      this.scrollParentResizeObserver = null;
    }
    if (this.localHeaderResizeObserver) {
      this.localHeaderResizeObserver.disconnect();
      this.localHeaderResizeObserver = null;
    }
    if (this.scrollMaxResizeObserver) {
      this.scrollMaxResizeObserver.disconnect();
      this.scrollMaxResizeObserver = null;
    }
    if (this.visibilityResizeObserver) {
      this.visibilityResizeObserver.disconnect();
      this.visibilityResizeObserver = null;
    }
    this.lastScrollTop = undefined;
    if (this.slottedContentObserver) {
      this.slottedContentObserver.disconnect();
      this.slottedContentObserver = null;
    }

    this.burgerMenuExtended = false;
  }

  private async closeBurgerMenu() {
    this.burgerMenuAnimation?.finish();

    if (this.burgerMenuButton) this.burgerMenuButton.toggled = false;

    this.burgerMenuExtended = false;
  }

  /**
   * Toggles the burger navigation menu.
   */
  @Method()
  async toggleBurgerMenu(nextExtendedState = !this.burgerMenuExtended) {
    if (this.device === 'desktop') return;

    // If already in the desired state, do nothing (prevents double-toggle)
    if (nextExtendedState === this.burgerMenuExtended) {
      return;
    }

    this.burgerMenuAnimation = this.burgerMenuExtended
      ? fade(this.burgerMenu, 'out', this.animationOptions)
      : fade(this.burgerMenu, 'in', this.animationOptions);

    // Update the state of the toggle button
    if (this.burgerMenuButton && this.burgerMenuButton.toggled !== nextExtendedState) {
      this.burgerMenuButton.toggled = nextExtendedState;
    }

    if (this.burgerMenuExtended) {
      // Wait for the close animation to finish before hiding megadropdowns
      await this.burgerMenuAnimation.finished;
      this.burgerMenuExtended = nextExtendedState;

      if (this.burgerMenuExtended === false) {
        this.closeAllMegadropdowns();
        this.burgerMenu.scrollTop = 0;
      }
    } else {
      this.burgerMenuExtended = nextExtendedState;
      // If opening, close any open megadropdowns immediately
      if (this.megadropdownOpen) {
        this.closeAllMegadropdowns();
      }
    }
  }

  @EventFrom('post-megadropdown')
  private megadropdownStateHandler(event: CustomEvent) {
    this.megadropdownOpen = event.detail.isVisible;
  }

  // Get all the focusable elements in the post-header burger menu
  private getFocusableElements() {
    if (!this.burgerMenu) return;

    const focusableElements: HTMLElement[] = [this.burgerMenuButton];

    focusableElements.push(
      ...getDeepFocusableChildren(this.localHeader, el => !el.matches('post-megadropdown')),
      ...getDeepFocusableChildren(this.burgerMenu, el => !el.matches('post-megadropdown')),
    );

    this.firstFocusableEl = focusableElements[0];
    this.lastFocusableEl = focusableElements.at(-1);
  }

  private keyboardHandler(e: KeyboardEvent) {
    if (e.key !== 'Tab' || !this.burgerMenuExtended) return;

    const activeElement = this.host.shadowRoot.activeElement || document.activeElement;

    if (e.shiftKey && activeElement === this.firstFocusableEl) {
      // If back tab (Tab + Shift) and first element is focused, focus goes to the last element of the megadropdown
      e.preventDefault();
      this.lastFocusableEl.focus();
    } else if (!e.shiftKey && activeElement === this.lastFocusableEl) {
      // If Tab and last element is focused, focus goes back to the first element of the megadropdown
      e.preventDefault();
      this.firstFocusableEl.focus();
    }
  }

  private closeAllMegadropdowns() {
    Array.from(this.host.querySelectorAll('post-megadropdown')).forEach(dropdown => {
      dropdown.hide(false, true);
    });
    this.megadropdownOpen = false;
  }

  private readonly onScroll = () => {
    this.handleScrollEvent();
    this.collapseIfNotKeyboardFocused();
  };

  // The header only stays expanded to keep keyboard focus visible
  // once focus is no longer keyboard focus (e.g. after a click), it can collapse on scroll
  private collapseIfNotKeyboardFocused() {
    if (!('expanded' in this.host.dataset)) return;
    if (this.getDeepActiveElement()?.matches(':focus-visible')) return;

    delete this.host.dataset.expanded;
  }

  private getScrollPosition(): number {
    const scrollParent = this.scrollParent;
    return scrollParent === document.body ? globalThis.scrollY : scrollParent.scrollTop;
  }

  // Focusing a control of the collapsed header scrolls it into view before the focus events are dispatched
  // the scroll event is not dispatched yet, so scrollPosition is still the position before the focus
  // Never skip the scroll when the position is unchanged: an instant scroll cancels a pending smooth scroll
  private restoreScrollPosition() {
    const scrollParent = this.scrollParent;
    const scrollContainer = scrollParent === document.body ? globalThis : scrollParent;
    scrollContainer.scrollTo({ top: this.scrollPosition, behavior: 'instant' });
  }

  private get isHidden(): boolean {
    return Object.hasOwn(this.host.dataset, 'hidden');
  }

  // A header that is not rendered (e.g. kept in the DOM with display: none) must neither
  // write the shared root custom properties nor be taken into account by the header styles
  private updateVisibility() {
    const wasHidden = this.isHidden;
    this.host.toggleAttribute('data-hidden', !this.host.checkVisibility());

    if (wasHidden && !this.isHidden) {
      this.updateLocalHeaderHeight();
      this.updateScrollMax();
    }
  }

  private handleVisibilityChange() {
    this.updateVisibility();
    if (this.visibilityResizeObserver) return;

    this.visibilityResizeObserver = new ResizeObserver(this.updateVisibility);
    this.visibilityResizeObserver.observe(this.host);
  }

  private handleScrollEvent() {
    this.scrollPosition = this.getScrollPosition();
    if (this.isHidden) return;

    // Once the header is fully reduced, writing a new value would only trigger
    // a style recalculation of the whole page without any visual change
    const value = Math.min(Math.max(this.scrollPosition, 0), this.scrollMax);
    if (value === this.lastScrollTop) return;

    this.lastScrollTop = value;
    document.documentElement.style.setProperty('--post-header-scroll-top', `${value}px`);
  }

  private updateScrollMax() {
    if (!this.scrollMaxElement || this.isHidden) return;

    // Never limit the scroll value when the header styles are not loaded
    const isScrollMaxDefined =
      getComputedStyle(this.host).getPropertyValue('--post-header-scroll-max').trim() !== '';

    this.scrollMax = isScrollMaxDefined
      ? Math.ceil(this.scrollMaxElement.getBoundingClientRect().width)
      : Infinity;

    this.handleScrollEvent();
  }

  private updateLocalHeaderHeight() {
    const localHeaderElement = this.host.shadowRoot.querySelector('.local-header');

    if (localHeaderElement && !this.isHidden) {
      document.documentElement.style.setProperty(
        '--post-local-header-expanded-height',
        `${localHeaderElement.clientHeight}px`,
      );
    }
  }

  private updateScrollParentHeight() {
    this.host.style.setProperty(
      '--post-header-scroll-parent-height',
      `${this.scrollParent.clientHeight}px`,
    );
  }

  private handleLinkClick(event: MouseEvent) {
    const target = event.target as HTMLElement;

    const isLinkInMainNav = target.closest('post-mainnavigation a');
    const isLinkInMegadropdown = target.closest('post-megadropdown a');

    if (!isLinkInMainNav && !isLinkInMegadropdown) {
      return;
    }

    if (this.burgerMenuExtended && (isLinkInMainNav || isLinkInMegadropdown)) {
      this.toggleBurgerMenu(false);
    }

    if (this.device === 'desktop' && isLinkInMegadropdown) {
      const megadropdownLink = target.closest('post-megadropdown a');
      if (megadropdownLink) {
        target.closest('post-megadropdown').hide(true);
      }
    }
  }

  private handleScrollParentResize() {
    if (this.scrollParent) {
      this.scrollParentResizeObserver = new ResizeObserver(this.updateScrollParentHeight);
      this.scrollParentResizeObserver.observe(this.scrollParent);
    }
  }

  private handleLocalHeaderResize() {
    const localHeader = this.host.shadowRoot.querySelector('.local-header');

    if (localHeader && !this.localHeaderResizeObserver) {
      this.localHeaderResizeObserver = new ResizeObserver(this.updateLocalHeaderHeight);
      this.localHeaderResizeObserver.observe(localHeader);
    }
  }

  private handleScrollMaxResize() {
    if (!this.scrollMaxElement || this.scrollMaxResizeObserver) return;

    // The ResizeObserver is not called for an initial size of 0px (e.g. on mobile)
    this.updateScrollMax();
    this.scrollMaxResizeObserver = new ResizeObserver(this.updateScrollMax);
    this.scrollMaxResizeObserver.observe(this.scrollMaxElement);
  }

  private handleSlottedContentChanges() {
    if (!this.slottedContentObserver) {
      this.checkSlottedContent();

      this.slottedContentObserver = new MutationObserver(this.checkSlottedContent);
      this.slottedContentObserver.observe(this.host, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['slot'],
      });
    }
  }

  private slotHasNavigationItems(slotName: string, selector: string): boolean {
    return Array.from(this.host.querySelectorAll(`:scope > [slot="${slotName}"]`)).some(
      element => element.matches(selector) || !!element.querySelector(selector),
    );
  }

  private checkSlottedContent() {
    if (Build.isServer) return;

    this.hasTitle = !!this.host.querySelector('[slot="title"]');
    this.hasMainNav = this.slotHasNavigationItems(
      'main-nav',
      'a:not(post-megadropdown *), post-megadropdown-trigger',
    );
    this.hasAudience = this.slotHasNavigationItems('audience', 'a, button');
    this.hasGlobalNavSecondary = this.slotHasNavigationItems('global-nav-secondary', 'a, button');
    this.hasLocalNav = !!this.host.querySelector('[slot="local-nav"]');

    // A language menu slotted after the initial render does not trigger a re-render of the header
    this.switchLanguageSwitchMode();
  }

  private switchLanguageSwitchMode() {
    const variant: SwitchVariant = this.hasBurgerMenu ? 'list' : 'menu';
    Array.from(this.host.querySelectorAll('post-language-menu')).forEach(languageSwitch => {
      languageSwitch?.setAttribute('variant', variant);
    });
  }

  @Listen('focusin')
  @Listen('focusout')
  onFocusChange(event: FocusEvent) {
    if (event.type === 'focusout') {
      // Ignore focus moving between elements of the header (e.g. into the language menu flyout)
      if (this.isWithinHeader(event.relatedTarget)) return;

      delete this.host.dataset.expanded;
      return;
    }

    // Mouse focus never changes the state
    // collapsing here would move the controls away from the pointer before the click completes
    const isFocusVisible = this.getDeepActiveElement()?.matches(':focus-visible');
    if (!isFocusVisible) return;

    // Keyboard focus: expanded only while focus is in the part that collapses on scroll
    const collapsiblePart = this.device === 'desktop' ? this.globalHeader : this.localHeader;
    const isInCollapsiblePart = event.composedPath().includes(collapsiblePart);

    this.host.toggleAttribute('data-expanded', isInCollapsiblePart);

    // The header is now expanded, so the focused control stays visible at the previous position
    if (isInCollapsiblePart) this.restoreScrollPosition();
  }

  private isWithinHeader(target: EventTarget | null): boolean {
    return target instanceof Node && (target === this.host || this.host.contains(target));
  }

  // document.activeElement stops at the outermost shadow host (e.g. post-language-menu)
  // when focus is nested inside its own shadow root, walk down to find the real target
  private getDeepActiveElement(): Element | null {
    let activeElement = document.activeElement;

    while (activeElement?.shadowRoot?.activeElement) {
      activeElement = activeElement.shadowRoot.activeElement;
    }

    return activeElement;
  }

  private renderBurgerMenu() {
    return (
      <div
        class={{
          'burger-menu': true,
          'extended': this.burgerMenuExtended,
          'second-level-open': this.megadropdownOpen,
        }}
        style={{ '--post-header-navigation-current-inset': `${this.burgerMenu?.scrollTop ?? 0}px` }}
        ref={el => (this.burgerMenu = el)}
      >
        {this.hasLocalNav && !this.hasTitle && (
          <div class="local-nav">
            <slot name="local-nav"></slot>
          </div>
        )}
        <div class="burger-menu-body">
          <slot name="audience"></slot>
          <slot name="main-nav"></slot>
        </div>
        <div class="burger-menu-footer">
          <slot name="global-nav-secondary"></slot>
          <slot name="language-menu"></slot>
        </div>
      </div>
    );
  }

  render() {
    const onDesktop = Build.isServer || this.device === 'desktop';

    return (
      <Host
        data-version={version}
        data-color-scheme="light"
        data-burger-menu={this.hasBurgerMenu}
        data-menu-extended={this.burgerMenuExtended}
      >
        <span class="scroll-max" aria-hidden="true" ref={el => (this.scrollMaxElement = el)}></span>
        <header>
          <div ref={el => (this.globalHeader = el)} class="global-header">
            <div class="section">
              <div class="logo">
                <slot name="post-logo"></slot>
              </div>
              <div class="sliding-controls">
                {onDesktop && (
                  <div class="audience">
                    <slot name="audience"></slot>
                  </div>
                )}
                <slot name="global-nav-primary"></slot>
                {(onDesktop || !this.hasBurgerMenu) && [
                  <slot key="global-nav-secondary" name="global-nav-secondary"></slot>,
                  <slot key="language-menu" name="language-menu"></slot>,
                ]}
                <slot name="post-login"></slot>
                {(Build.isServer || this.hasBurgerMenu) && (
                  <post-togglebutton
                    class="burger-button"
                    ref={el => (this.burgerMenuButton = el)}
                    onClick={() => this.toggleBurgerMenu()}
                  >
                    <span>{this.textMenu}</span>
                    <post-icon
                      aria-hidden="true"
                      name="burger"
                      data-showwhen="untoggled"
                    ></post-icon>
                    <post-icon aria-hidden="true" name="closex" data-showwhen="toggled"></post-icon>
                  </post-togglebutton>
                )}
              </div>
            </div>
          </div>
          <div
            ref={el => (this.localHeader = el)}
            class={{ 'local-header': true, 'megadropdown-open': this.megadropdownOpen }}
          >
            <div class="section">
              <slot name="side-nav"></slot>
              <slot name="title"></slot>
              {this.hasTitle && <slot name="local-nav"></slot>}
              {onDesktop && <slot name="main-nav"></slot>}
              {onDesktop && !this.hasTitle && <slot name="local-nav"></slot>}
            </div>
          </div>
          {this.hasBurgerMenu && this.renderBurgerMenu()}
        </header>
      </Host>
    );
  }
}
