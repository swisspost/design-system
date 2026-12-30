import { fadeSlide } from '@/animations/fade-slide';
import { Required, Type } from '@/utils';
import { version } from '@root/package.json';
import { Component, Element, h, Host, Prop, State, Watch } from '@stencil/core';

@Component({
  tag: 'post-back-to-top',
  styleUrl: 'post-back-to-top.scss',
  shadow: true,
})
export class PostBackToTop {
  @Element() host: HTMLPostBackToTopElement;

  /**
   * The label of the back-to-top button, intended solely for accessibility purposes.
   * This label is always hidden from view.
   **/
  @Prop({ reflect: true })
  @Required()
  @Type('string')
  textBackToTop!: string;

  @State() belowFold: boolean = false;

  private translateY: number;
  private currentAnimation?: Animation;

  private isBelowFold(): boolean {
    return window.scrollY > window.innerHeight;
  }

  private readonly handleScroll = () => {
    this.belowFold = this.isBelowFold();
  };

  /*Watch for changes in belowFold to show/hide the back to top button*/
  @Watch('belowFold')
  async watchBelowFold(newValue: boolean) {
    this.currentAnimation?.cancel();

    // host needs to be visible before we can animate, in or out
    // hidden state gets recalculated after the animation, based on belowFold
    this.host.hidden = false;

    this.currentAnimation = fadeSlide(this.host, newValue ? 'in' : 'out', {
      translate: this.translateY,
      fill: 'forwards',
    });

    try {
      await this.currentAnimation.finished;
    } catch {
      // A later scroll canceled this animation.
      return;
    }

    // only hide once the fade-out finished and we're still not below fold
    if (!this.belowFold) {
      if (this.host.shadowRoot.activeElement === this.host.shadowRoot.querySelector('button')) {
        this.focusMainContent();
      }
      this.host.hidden = true;
    }
  }

  /** Moves focus to the start of the content without changing the scroll position. */
  private focusMainContent() {
    const target =
      Array.from(
        document.querySelectorAll<HTMLElement>(
          ':where(main, [role="main"]):not([hidden], [inert])',
        ),
      ).find(
        main =>
          !main.closest('[hidden], [inert]') &&
          main.getClientRects().length > 0 &&
          getComputedStyle(main).visibility === 'visible',
      ) ?? document.body;

    if (!target.hasAttribute('tabindex')) {
      target.setAttribute('tabindex', '-1');
      target.addEventListener(
        'blur',
        () => {
          if (target.getAttribute('tabindex') === '-1') target.removeAttribute('tabindex');
        },
        { once: true },
      );
    }

    target.focus({ preventScroll: true });
  }

  /** Moves focus to the start of the content and scrolls to the top. */
  private readonly scrollToTop = () => {
    this.focusMainContent();
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  private getSecondPixelValue(parts: string[]) {
    for (const part of parts) {
      const pixelValues = part.match(/\b\d+px\b/g);

      if (pixelValues && pixelValues.length > 1) {
        return pixelValues[1];
      }
    }
  }

  private animateButton() {
    // Get the back-to-top button top postiion
    const positionTop = globalThis.getComputedStyle(this.host).getPropertyValue('top');

    const buttonElement = this.host.shadowRoot.querySelector('button');

    // Extract the elevation height from the back-to-top button elevation token
    const elevation = getComputedStyle(buttonElement).getPropertyValue(
      '--post-back-to-top-elevation',
    );
    const elevationParts = elevation.split(',');

    const elevationHeight = this.getSecondPixelValue(elevationParts);

    if (!positionTop || positionTop === 'auto' || !elevationHeight) return;

    // The translateY is calculated as => -100% (btt button height) - topPosition - elevationHeight
    this.translateY =
      (-1 * 100) / 100 -
      Number.parseFloat(positionTop.replace('px', '')) -
      Number.parseFloat(elevationHeight.replace('px', ''));

    if (this.belowFold) {
      fadeSlide(this.host, 'in', { translate: this.translateY, fill: 'forwards' });
    }

    if (!this.belowFold) {
      this.host.style.transform = `translateY(${this.translateY})`;
    }
  }

  // Set the initial state
  componentWillLoad() {
    this.belowFold = this.isBelowFold();
    this.host.hidden = !this.belowFold;
  }

  componentDidLoad() {
    window.addEventListener('scroll', this.handleScroll, { passive: true });

    this.animateButton();
  }

  disconnectedCallback() {
    window.removeEventListener('scroll', this.handleScroll);
  }

  render() {
    return (
      <Host data-version={version}>
        <button class="back-to-top" onClick={this.scrollToTop}>
          <post-icon aria-hidden="true" name="arrowup"></post-icon>
          <span class="visually-hidden">{this.textBackToTop}</span>
        </button>
      </Host>
    );
  }
}
