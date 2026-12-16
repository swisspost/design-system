import { HEADING_LEVELS, HeadingLevel } from '@/types';
import { EventFrom, OneOf, Required } from '@/utils';
import { version } from '@root/package.json';
import { Component, Element, h, Host, Listen, Method, Prop } from '@stencil/core';
import { PostCollapsibleToggleEvent } from '@/components/post-collapsible/post-collapsible';

/**
 * @slot - Slot for placing post-accordion-item components.
 */
@Component({
  tag: 'post-accordion',
  styleUrl: 'post-accordion.scss',
  shadow: true,
})
export class PostAccordion {
  @Element() private host: HTMLPostAccordionElement;

  private accordionItems: HTMLPostAccordionItemElement[] = [];

  /**
   * The hierarchical level of the headings for the accordion items.
   */
  @Prop({ reflect: true })
  @Required()
  @OneOf(HEADING_LEVELS)
  readonly headingLevel!: HeadingLevel;

  /**
   * Whether multiple accordion items can be open at the same time.
   */
  @Prop({ reflect: true }) readonly multiple: boolean = false;

  componentWillLoad() {
    this.updateAccordionItems();
  }

  @Listen('postToggle')
  @EventFrom('post-accordion-item')
  async handleCollapsibleToggle(event: PostCollapsibleToggleEvent) {
    const willExpand = event.detail;
    if (this.multiple || !willExpand) return;

    // Collapse all accordion items except the one that was just toggled open.
    await Promise.all(
      this.accordionItems
        .filter(item => item !== event.target && !item.collapsed)
        .map(item => item.toggle(false)),
    );
  }

  /**
   * Toggles the accordion item with the given id from collapsed to expanded and vice versa.
   *
   * If `force` is specified, the accordion item is forced to be expanded if it is set to `true`, or
   * collapsed if it is set to `false`.
   *
   * @param id - The id of the accordion item to toggle.
   * @param force - The next state of the accordion item.
   * @returns The new state of the accordion item: `true` if it is expanded, `false` if it is
   * collapsed.
   * @throws Error - If no accordion item with the given id exists.
   */
  @Method()
  toggle(id: string, force?: boolean): Promise<boolean> {
    const accordionItem = this.accordionItems.find(item => item.id === id);
    if (!accordionItem) throw new Error(`No accordion item found with id #${id}.`);

    return accordionItem.toggle(force);
  }

  /**
   * Expands all accordion items.
   *
   * If `multiple` is `false`, keeps the currently expanded accordion item open, or expands the
   * first one if there is none.
   */
  @Method()
  async expandAll() {
    if (this.multiple) {
      await Promise.all(this.accordionItems.map(item => item.toggle(true)));
    } else if (this.accordionItems.every(item => item.collapsed)) {
      await this.accordionItems[0].toggle(true);
    }
  }

  /**
   * Collapses all accordion items.
   */
  @Method()
  async collapseAll() {
    await Promise.all(this.accordionItems.map(item => item.toggle(false)));
  }

  private updateAccordionItems() {
    if (!this.host) return;

    this.accordionItems = Array.from(this.host.querySelectorAll('post-accordion-item')).filter(
      item => item.closest('post-accordion') === this.host,
    );

    if (!this.multiple) {
      this.accordionItems
        .filter(item => !item.collapsed)
        .slice(1)
        .forEach(item => (item.collapsed = true));
    }
  }

  render() {
    return (
      <Host data-version={version}>
        <div class="accordion">
          <slot onSlotchange={() => this.updateAccordionItems()} />
        </div>
      </Host>
    );
  }
}
