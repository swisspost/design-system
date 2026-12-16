import { fade } from '@/animations';
import { OneOf } from '@/utils';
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
import { BANNER_TYPES, BannerType } from './banner-types';

type BannerRole = 'alert' | 'status';

/**
 * Default role for each banner type.
 * Only error banners interrupt screen reader users right away (`role="alert"`),
 * all other banners are announced politely, once the user is idle (`role="status"`).
 * A `role` set on the host by the user always takes precedence.
 */
const BANNER_ROLES: Record<BannerType, BannerRole> = {
  error: 'alert',
  warning: 'status',
  info: 'status',
  success: 'status',
  grief: 'status',
};

/**
 * @slot heading - Slot for placing custom content within the banner's heading.
 * @slot actions - Slot for placing custom actions (buttons, links, etc.) within the banner.
 * @slot close-button - Slot for placing a `post-closebutton` component to make the banner dismissible.
 * @slot - Slot for placing the main content/message of the banner.
 */

@Component({
  tag: 'post-banner',
  styleUrl: 'post-banner.scss',
  shadow: true,
})
export class PostBanner {
  private mutationObserver = new MutationObserver(this.checkContent.bind(this));

  @Element() host: HTMLPostBannerElement;

  @State() hasActions = false;

  /**
   * The type of the banner.
   */
  @Prop({ reflect: true })
  @OneOf(BANNER_TYPES)
  readonly type: BannerType = 'info';

  /**
   * User role override
   */
  @Prop()
  @OneOf(['status', 'alert'])
  readonly roleOverride?: BannerRole = null;

  /**
   * An event emitted when the banner element is dismissed, after the transition.
   * It has no payload and only relevant for dismissible banners.
   */
  @Event() postDismissed: EventEmitter<void>;

  connectedCallback() {
    this.mutationObserver.observe(this.host, { childList: true });
  }

  componentDidLoad() {
    this.checkContent();
  }

  disconnectedCallback() {
    this.mutationObserver.disconnect();
  }

  /**
   * Triggers banner dismissal programmatically (same as clicking on the close button (×)).
   */
  @Method()
  async dismiss() {
    const dismissal = fade(this.host, 'out');

    await dismissal.finished;

    this.postDismissed.emit();
    this.host.remove();
  }

  private checkContent() {
    this.hasActions = this.host.querySelectorAll('[slot="actions"]').length > 0;
  }

  render() {
    const role = this.roleOverride || BANNER_ROLES[this.type];

    return (
      <Host data-version={version} role={role}>
        <slot name="close-button" />

        <div class="post-banner-content">
          <slot name="heading" />

          <slot />

          {this.hasActions && (
            <div class="actions">
              <slot name="actions" />
            </div>
          )}
        </div>
      </Host>
    );
  }
}
