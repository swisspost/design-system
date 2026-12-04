import { OneOf, Required, Type, Url } from '@/utils';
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
  Watch,
  State,
} from '@stencil/core';
import { SWITCH_VARIANTS, SwitchVariant } from '../post-language-menu/switch-variants';

function opensLinkElsewhere(e: MouseEvent): boolean {
  return e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button > 0;
}

/**
 * @slot default - Slot for placing the content inside the anchor or button.
 */
@Component({
  tag: 'post-language-menu-item',
  styleUrl: 'post-language-menu-item.scss',
})
export class PostLanguageMenuItem {
  // Without shadow DOM `slotchange` never fires; subtree is needed as the menu variant moves the slotted nodes into post-menu-item
  private readonly mutationObserver = new MutationObserver(this.checkSlottedAnchor.bind(this));

  @Element() host: HTMLPostLanguageMenuItemElement;

  /**
   * Whether the consumer slotted their own <a>. When true, the component renders only the <slot>, leaving the slotted anchor untouched so the host app's router can handle clicks.
   */
  @State() hasSlottedAnchor = false;

  /**
   *  The ISO 639-1 language code, formatted according to [RFC 5646 (also known as BCP 47)](https://datatracker.ietf.org/doc/html/rfc5646). For example, "de".
   */
  @Prop({ reflect: true })
  @Required()
  @Type('string')
  code!: string;

  /**
   * If set to `true`, the language option is considered the current language for the page.
   */
  @Prop({ mutable: true, reflect: true }) active?: boolean;

  @Watch('active')
  handleActiveChange(isActive: boolean) {
    if (isActive) this.postLanguageMenuItemSelected.emit(this.code);
  }

  /**
   * To communicate the variant prop from the parent (post-language-menu) component to the child (post-language-menu-item) component. See parent docs for a description about the property itself.
   */
  @Prop()
  @OneOf(SWITCH_VARIANTS)
  variant?: SwitchVariant;

  /**
   * The full name of the language. For example, "Deutsch". Required when the language code alone is displayed, unless an anchor is slotted.
   */
  @Prop()
  @Type('string')
  name?: string;

  /**
   * A description for the language read by screen-readers for improved accessibility.
   */
  @Prop()
  @Type('string')
  description?: string;

  /**
   * The URL used for the href attribute of the internal anchor.
   * This field is optional; if not provided, a button will be used internally instead of an anchor.
   */
  @Prop()
  @Url()
  url?: string;

  connectedCallback() {
    this.checkSlottedAnchor();
    this.mutationObserver.observe(this.host, { childList: true, subtree: true });
  }

  disconnectedCallback() {
    this.mutationObserver.disconnect();
  }

  componentDidLoad() {
    if (!this.hasSlottedAnchor && !this.name && this.isNameRequired()) {
      throw new Error(
        'The "name" property of the post-language-menu-item component is required when the full language name is not displayed.',
      );
    }

    if (this.active) {
      this.postLanguageMenuItemInitiallyActive.emit(this.code);
    }
  }

  /**
   * An event emitted when the language option is clicked.
   * Call `preventDefault()` to keep the language menu's active language unchanged and prevent navigation.
   */
  @Event({ cancelable: true }) postChange: EventEmitter<string>;

  /**
   * An event emitted when the language option becomes active. Used internally by post-language-menu.
   */
  @Event() postLanguageMenuItemSelected: EventEmitter<string>;

  /**
   * An event emitted when the language option is initially active. The payload is the ISO 639 code of the language.
   */
  @Event() postLanguageMenuItemInitiallyActive: EventEmitter<string>;

  /**
   * Selects the language option programmatically. If postChange is canceled, the option is not activated.
   */
  @Method()
  async select() {
    this.emitChange();
  }

  /**
   * Returns `false` if `postChange` was canceled, so the caller can also cancel native navigation.
   */
  private emitChange(): boolean {
    if (this.postChange.emit(this.code).defaultPrevented) return false;
    this.active = true;
    return true;
  }

  private emitChangeOnLinkActivation(e: MouseEvent) {
    if (opensLinkElsewhere(e)) return;
    if (!this.emitChange()) e.preventDefault();
  }

  private isNameRequired(): boolean {
    return this.host.textContent.toLowerCase() === this.code.toLowerCase();
  }

  private checkSlottedAnchor() {
    // Without shadow DOM, slotted nodes get moved into the rendered markup (e.g. post-menu-item)
    this.hasSlottedAnchor = !!this.host.querySelector(
      'a:not([data-post-language-menu-item-internal])',
    );
  }

  private renderInteractiveElement() {
    const slot = <slot />;
    if (this.hasSlottedAnchor) return slot;

    const lang = this.code.toLowerCase();
    const emitOnKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        // Stops the native click that would follow and emit a second time
        e.preventDefault();
        this.emitChange();
      }
    };

    if (this.url) {
      return (
        <a
          data-post-language-menu-item-internal
          aria-current={this.active ? 'page' : undefined}
          aria-description={this.description}
          href={this.url}
          hreflang={lang}
          lang={lang}
          onClick={(e: MouseEvent) => this.emitChangeOnLinkActivation(e)}
        >
          {slot}
          <span class="visually-hidden">{this.name}</span>
        </a>
      );
    }

    return (
      <button
        aria-current={this.active ? 'true' : undefined}
        lang={lang}
        aria-description={this.description}
        onClick={() => this.emitChange()}
        onKeyDown={emitOnKeyDown}
      >
        {slot}
        <span class="visually-hidden">{this.name}</span>
      </button>
    );
  }

  render() {
    const interactiveElement = this.renderInteractiveElement();
    // Captured, so the click is handled before the slotted anchor (and any router listening on it)
    const onHostClickCapture = this.hasSlottedAnchor
      ? (e: MouseEvent) => {
          const anchor = (e.target as Element).closest('a');
          if (!anchor || !this.host.contains(anchor) || opensLinkElsewhere(e)) return;

          if (!this.emitChange()) {
            e.preventDefault();
            e.stopPropagation(); // Keeps the slotted anchor's router from navigating
          }
        }
      : undefined;

    return this.variant === 'list' ? (
      <Host data-version={version} role="listitem" onClickCapture={onHostClickCapture}>
        {interactiveElement}
      </Host>
    ) : (
      <Host data-version={version} onClickCapture={onHostClickCapture}>
        <post-menu-item>{interactiveElement}</post-menu-item>
      </Host>
    );
  }
}
