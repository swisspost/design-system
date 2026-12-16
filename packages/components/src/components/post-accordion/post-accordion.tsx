import { HEADING_LEVELS, HeadingLevel } from '@/types';
import { EventFrom, OneOf, Required } from '@/utils';
import { version } from '@root/package.json';
import { Component, Element, h, Host, Listen, Method, Prop, Watch } from '@stencil/core';

/**
 * @slot - Slot for placing post-accordion-item components.
 */

@Component({
  tag: 'post-accordion',
  styleUrl: 'post-accordion.scss',
  shadow: true,
})
export class PostAccordion {
  private accordionItems: HTMLPostAccordionItemElement[];

  @Element() host: HTMLPostAccordionElement;

  /**
   * Defines the hierarchical level of the `post-accordion-item` headers within the headings structure.
   */
  @Prop({ reflect: true })
  @Required()
  @OneOf(HEADING_LEVELS)
  readonly headingLevel!: HeadingLevel;

  @Watch('headingLevel')
  syncHeadingLevel() {
    this.accordionItems.forEach(item => {
      item.setAttribute('heading-level', String(this.headingLevel));
    });
  }

  /**
   * If `true`, multiple `post-accordion-item` can be open at the same time.
   */
  @Prop({ reflect: true }) readonly multiple: boolean = false;

  private get ownAccordionItems(): HTMLPostAccordionItemElement[] {
    return this.accordionItems.filter(item => item.closest('post-accordion') === this.host);
  }

  componentWillLoad() {
    this.registerAccordionItems();
  }

  componentDidLoad() {
    this.syncHeadingLevel();
  }

  @Listen('postToggle')
  @EventFrom('post-accordion-item')
  collapseToggleHandler(event: CustomEvent<boolean>) {
    const isExpanding = event.detail;
    if (this.multiple || !isExpanding) return;

    // Close other open accordion items to ensure only one is open at a time
    const toggledAccordionItem = event.target as HTMLPostAccordionItemElement;
    for (const item of this.ownAccordionItems) {
      if (item !== toggledAccordionItem && !item.collapsed) void item.toggle(false);
    }
  }

  /**
   * Toggles the `post-accordion-item` with the given id.
   */
  @Method()
  async toggle(id: string) {
    const itemToToggle = this.accordionItems.find(item => item.id === id);

    if (!itemToToggle) throw new Error(`No post-accordion-item found with id #${id}.`);

    await itemToToggle.toggle();
  }

  /**
   * Expands all `post-accordion-item`.
   *
   * If `multiple="true"` is not set and all items are closed, it will open the first one.
   * Otherwise, it will keep the opened one.
   */
  @Method()
  async expandAll() {
    if (this.multiple) {
      await Promise.all(this.accordionItems.map(item => item.toggle(true)));
    } else if (this.ownAccordionItems.every(item => item.collapsed)) {
      await this.accordionItems[0].toggle(true);
    }
  }

  /**
   * Collapses all `post-accordion-item`.
   */
  @Method()
  async collapseAll() {
    await Promise.all(this.accordionItems.map(item => item.toggle(false)));
  }

  private registerAccordionItems() {
    this.accordionItems = Array.from(this.host.querySelectorAll('post-accordion-item'));

    if (!this.multiple) {
      this.accordionItems
        .filter(item => !item.collapsed)
        .slice(1)
        .forEach(item => {
          // Setting the property instead of the attribute also applies on the server, where
          // attribute changes of already upgraded components are not propagated to their properties
          item.collapsed = true;
        });
    }
  }

  render() {
    return (
      <Host data-version={version}>
        <div class="accordion">
          <slot onSlotchange={() => this.registerAccordionItems()} />
        </div>
      </Host>
    );
  }
}
