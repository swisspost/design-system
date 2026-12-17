import { EventFrom, nanoid, OneOf, Pattern, Required, Type } from '@/utils';
import { version } from '@root/package.json';
import {
  Component,
  Element,
  EventEmitter,
  h,
  Host,
  Event,
  Listen,
  Prop,
  State,
  Watch,
} from '@stencil/core';
import { SWITCH_VARIANTS, SwitchVariant } from './switch-variants';

/**
 * @slot - Slot for placing `post-language-menu-item` elements.
 */
@Component({
  tag: 'post-language-menu',
  styleUrl: 'post-language-menu.scss',
  shadow: true,
})
export class PostLanguageMenu {
  private readonly menuId = `p${nanoid(11)}`;
  private readonly listSpanId = `list-span-${nanoid(11)}`;
  private menu: HTMLPostMenuElement;
  private get languageOptions(): HTMLPostLanguageMenuItemElement[] {
    return Array.from(
      this.host.querySelectorAll<HTMLPostLanguageMenuItemElement>('post-language-menu-item'),
    );
  }

  @Element() host: HTMLPostLanguageMenuElement;

  /**
   * An event emitted when the user selects a language. The payload is the ISO 639 code of the language.
   * Call `preventDefault()` to keep the active language unchanged and to prevent link navigation.
   */
  @Event({ cancelable: true }) postChange: EventEmitter<string>;

  /**
   * A title for the list of language options
   */
  @Prop({ reflect: true })
  @Required()
  @Type('string')
  textChangeLanguage!: string;

  /**
   * An accessible description text for the list of language options.
   * The `{name}` placeholder is dynamic and will be replaced with the active language name.
   */
  @Prop({ reflect: true })
  @Required()
  @Pattern(/(\{name\}|#name)/)
  textCurrentLanguage!: string;

  /**
   * Whether the component is rendered as a list or a menu
   */
  @Prop({ reflect: true })
  @OneOf(SWITCH_VARIANTS)
  variant: SwitchVariant = 'menu';

  @Watch('variant')
  handleVariantChange() {
    this.updateChildrenVariant();
  }

  /**
   * The active language code of the language menu
   */
  @State() activeLang: string;

  /* The complete accessible description */
  private get description(): string | undefined {
    const activeLanguage =
      this.activeLang && this.languageOptions.find(item => item.code === this.activeLang);

    if (!activeLanguage) return undefined;

    return this.textCurrentLanguage
      .replaceAll('{name}', activeLanguage.name)
      .replaceAll('#name', activeLanguage.name);
  }

  componentDidLoad() {
    // Initially set variants and active language
    // Handles cases where the language-menu is rendered after the language-menu-items have been rendered
    this.updateChildrenVariant();
  }

  /**
   * Listen for the postChange event and guard it to run only for events originating from a <post-language-menu-item> element.
   */
  @Listen('postChange')
  @EventFrom('post-language-menu-item')
  handlePostChange() {
    // Hides the dropdown when an option has been clicked
    if (this.variant === 'menu') {
      const menu = this.host.shadowRoot.querySelector<HTMLPostMenuElement>('post-menu');
      menu.hide();
    }
  }

  @Listen('postLanguageMenuItemSelected')
  @EventFrom('post-language-menu-item')
  handleItemSelected(event: CustomEvent<string>) {
    this.activeLang = event.detail;

    // Update the active state in the children post-language-menu-item components
    this.languageOptions.forEach(lang => {
      if (lang.code && lang.code === this.activeLang) {
        lang.setAttribute('active', '');
      } else {
        lang.removeAttribute('active');
      }
    });
  }

  @Listen('scroll', { target: 'document', capture: true })
  hideMenuOnScroll() {
    if (this.menu) this.menu.hide();
  }

  /**
   * Handles cases where the language menu is being rendered before options are available
   * @param event Initially emitted by <post-language-menu-item>
   */
  @Listen('postLanguageMenuItemInitiallyActive')
  handleInitiallyActive(event: CustomEvent<string>) {
    this.activeLang = event.detail;
  }

  // Update post-language-menu-item variant to have the correct style
  private updateChildrenVariant() {
    this.languageOptions.forEach(el => {
      el.setAttribute('variant', this.variant);
    });
  }

  private renderList() {
    return (
      <Host data-version={version}>
        <div
          class="post-language-menu-list"
          role="list"
          aria-label={this.textChangeLanguage}
          aria-describedby={this.listSpanId}
        >
          <span id={this.listSpanId} class="visually-hidden">
            {this.description}
          </span>
          <slot></slot>
        </div>
      </Host>
    );
  }

  private renderDropdown() {
    return (
      <Host data-version={version}>
        <post-menu-trigger for={this.menuId}>
          <button class="post-language-menu-trigger">
            {this.activeLang}
            <span class="visually-hidden">{this.textChangeLanguage}</span>
            <span class="visually-hidden">{this.description}</span>
            <post-icon aria-hidden="true" name="chevrondown"></post-icon>
          </button>
        </post-menu-trigger>
        <post-menu
          ref={el => (this.menu = el)}
          id={this.menuId}
          class="post-language-menu-dropdown-container"
          label={this.textChangeLanguage}
          placement="bottom-end"
        >
          <slot></slot>
        </post-menu>
      </Host>
    );
  }

  render() {
    return this.variant === 'list' ? this.renderList() : this.renderDropdown();
  }
}
