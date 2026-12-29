import { EventFrom } from '@/utils';
import { version } from '@root/package.json';
import { Component, Element, Event, EventEmitter, h, Host, Listen, Method } from '@stencil/core';

/**
 * @slot - Slot for placing `post-listbox-option` elements.
 * @slot blank-slate - Slot for placing the content that is displayed when no option is visible, e.g. a "no results" message.
 */
@Component({
  tag: 'post-listbox',
  styleUrl: 'post-listbox.scss',
  shadow: true,
})
export class PostListbox {
  private highlightedIndex: number = -1;
  private visibleOptions: HTMLPostListboxOptionElement[] = [];
  private readonly diacriticPattern = /[\u0300-\u036F]/u;
  private popoverContainer?: HTMLPostPopovercontainerElement;
  @Element() host: HTMLPostListboxElement;

  /**
   *  Emitted option id for the active option
   */
  @Event() postOptionActive: EventEmitter<string | null>;

  private get options() {
    return Array.from(this.host.querySelectorAll('post-listbox-option'));
  }

  private get inputElement(): HTMLInputElement | null {
    let autocomplete = this.host.closest('post-autocomplete');
    if (!autocomplete) {
      autocomplete = document.querySelector(`post-autocomplete[listbox="${this.host.id}"]`);
    }
    return autocomplete?.querySelector('input');
  }

  componentWillLoad() {
    this.registerOptions();
  }

  componentDidLoad() {
    this.popoverContainer?.addEventListener('postShow', this.handlePopoverShow);
  }

  disconnectedCallback() {
    this.popoverContainer?.removeEventListener('postShow', this.handlePopoverShow);
  }

  private readonly registerOptions = () => {
    this.visibleOptions = this.options;
  };

  private readonly handlePopoverShow = () => {
    const activeOption = this.visibleOptions[this.highlightedIndex];
    activeOption?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  };

  private readonly updateSelection = (value?: string) => {
    this.options.forEach(option => {
      option.selected = option.value === value;
      option.highlighted = false;
    });
    this.highlightedIndex = -1;
    this.clearActive();
  };

  private readonly clearActive = () => {
    this.highlightedIndex = -1;
    this.postOptionActive.emit(null);
  };

  /** Opens the listbox */
  @Method()
  async show() {
    const input = this.inputElement;
    if (input) {
      this.popoverContainer?.show(input);
    }
  }

  /** Closes the listbox */
  @Method()
  async hide() {
    this.popoverContainer?.hide();
  }

  /** Uses the internal default filtering mode to filter the list of options.
   * An empty string resets the filter to it's original state. */
  @Method()
  async filter(query: string) {
    const normalizedQuery = this.normalizeText(query);
    if (normalizedQuery) {
      this.visibleOptions = this.options.filter(option => {
        const normalizedText = this.normalizeText(option.textContent);
        const normalizedValue = this.normalizeText(option.value);
        const isVisible =
          normalizedValue.includes(normalizedQuery) || normalizedText.includes(normalizedQuery);
        option.hidden = !isVisible;
        return isVisible;
      });
    } else {
      this.resetFilter();
    }
    this.clearActive();
  }

  private readonly normalizeText = (text: string) => {
    return text.trim().normalize('NFD').replace(this.diacriticPattern, '').toLocaleLowerCase();
  };

  private readonly resetFilter = () => {
    this.visibleOptions = this.options;
    this.options.forEach(option => {
      option.hidden = false;
      option.highlighted = false;
    });
  };

  /** Clears the currently selected option */
  @Method()
  async clearSelection() {
    this.updateSelection();
  }

  /** Navigates the listbox options in the specified direction and scrolls the active option into view.*/
  @Method()
  async navigate(direction: 'up' | 'down' | 'first' | 'last') {
    if (this.visibleOptions.length === 0) return;
    if (this.highlightedIndex >= 0) {
      this.visibleOptions[this.highlightedIndex].highlighted = false;
    }
    switch (direction) {
      case 'first':
        this.highlightedIndex = 0;
        break;
      case 'last':
        this.highlightedIndex = this.visibleOptions.length - 1;
        break;
      case 'up':
        this.highlightedIndex =
          this.highlightedIndex > 0 ? this.highlightedIndex - 1 : this.visibleOptions.length - 1;
        break;
      case 'down':
        this.highlightedIndex = (this.highlightedIndex + 1) % this.visibleOptions.length;
        break;
    }
    const activeOption = this.visibleOptions[this.highlightedIndex];
    activeOption.scrollIntoView({ behavior: 'smooth', block: 'end' });
    activeOption.highlighted = true;
    // aria-activedescendant needs an id to reference, generated on demand to keep the server output deterministic
    // eslint-disable-next-line no-restricted-syntax -- runs on user interaction only
    activeOption.id ||= `post-listbox-option-${crypto.randomUUID()}`;
    this.postOptionActive.emit(activeOption.id);
  }

  /**
   * Selects the currently highlighted option in the listbox and scrolls it into view.
   */
  @Method()
  async selectActive() {
    if (this.highlightedIndex >= 0) {
      const activeOption = this.visibleOptions[this.highlightedIndex];
      this.updateSelection(activeOption.value);
      this.host.dispatchEvent(
        new CustomEvent('postOptionSelected', { bubbles: true, detail: activeOption.value }),
      );
    }
  }

  @Listen('postOptionSelected')
  @EventFrom('post-listbox-option')
  optionClicked(event: CustomEvent<string>) {
    this.updateSelection(event.detail);
  }

  render() {
    return (
      <Host data-version={version} role="listbox">
        <post-popovercontainer
          placement="bottom-start"
          edgeGap={0}
          offset={8}
          autoResize
          ref={el => (this.popoverContainer = el)}
        >
          <slot name="blank-slate" />
          <slot />
        </post-popovercontainer>
      </Host>
    );
  }
}
