import { EventFrom, Required, Type } from '@/utils';
import { version } from '@root/package.json';
import { Build, Component, Element, h, Host, Listen, Prop, State } from '@stencil/core';
import { EffectManager } from '@/utils/effect-manager';

/**
 * @slot - Slot for the focusable element that toggles the megadropdown, usually a `<button>`.
 */
@Component({
  tag: 'post-megadropdown-trigger',
  styleUrl: 'post-megadropdown-trigger.scss',
  shadow: true,
})
export class PostMegadropdownTrigger {
  @Element() host: HTMLPostMegadropdownTriggerElement;

  private readonly effects = new EffectManager(this);

  private readonly mutationObserver = this.effects.createMutationObserver(this.cloneSlottedButton);
  private interactiveButton: HTMLButtonElement;

  @State() private isMegadropdownExpanded: boolean = false;
  @State() private slottedContent: string = null;

  /**
   * Sets the trigger state to be active or inactive.
   */
  @Prop({ reflect: true }) active: boolean = false;

  /**
   * ID of the mega dropdown element that this trigger is linked to. Used to open and close the specified mega dropdown.
   */
  @Prop({ reflect: true })
  @Required()
  @Type('string')
  for!: string;

  connectedCallback() {
    if (!Build.isBrowser) return;

    this.mutationObserver.observe(this.host, {
      childList: true,
      subtree: true,
      characterData: true,
    });

    this.cloneSlottedButton();
  }

  componentWillLoad() {
    // Runs on the server, so that the bold sizing copy is part of the SSR markup
    this.cloneSlottedButton();
  }

  disconnectedCallback() {
    this.effects.disconnect();
  }

  @Listen('postToggleMegadropdown', { target: 'document' })
  @EventFrom('post-megadropdown', { ignoreNestedComponents: false })
  onMegadropdownToggled(event: CustomEvent<{ isVisible: boolean; focusParent: boolean }>) {
    if ((event.target as HTMLPostMegadropdownElement).id === this.for) {
      const wasMegadropdownExpanded = this.isMegadropdownExpanded;
      this.isMegadropdownExpanded = event.detail.isVisible;

      const haveBeenClosed = wasMegadropdownExpanded && !this.isMegadropdownExpanded;
      if (!haveBeenClosed || !event.detail.focusParent) return;

      // Focus on the trigger parent of the dropdown after it's closed if the close button had been clicked
      this.effects.setTimeout(() => {
        this.interactiveButton.focus();
      }, 100);
    }
  }

  private get megadropdown(): HTMLPostMegadropdownElement | null {
    const ref = document.getElementById(this.for);

    if (ref?.localName !== 'post-megadropdown') {
      console.warn(`No post-megadropdown found with ID: ${this.for}`);
      return null;
    }

    return ref as HTMLPostMegadropdownElement;
  }

  private cloneSlottedButton() {
    this.slottedContent = this.host.innerHTML;
  }

  private onClick() {
    this.megadropdown?.toggle();
  }

  private onKeyDown(event: KeyboardEvent) {
    if (event.key !== 'Enter' && event.key !== ' ') return;

    const megadropdown = this.megadropdown;
    if (!megadropdown) return;

    event.preventDefault();
    this.megadropdown.toggle();
  }

  render() {
    return (
      <Host data-version={version}>
        <button
          ref={el => (this.interactiveButton = el)}
          type="button"
          aria-haspopup="menu"
          aria-expanded={this.isMegadropdownExpanded.toString()}
          onClick={this.onClick.bind(this)}
          onKeyDown={this.onKeyDown.bind(this)}
          class={{ active: this.active }}
        >
          <span>
            <span>
              <slot></slot>
            </span>
            <span aria-hidden="true" innerHTML={this.slottedContent}></span>
          </span>
          <post-icon name="chevrondown"></post-icon>
        </button>
      </Host>
    );
  }
}
