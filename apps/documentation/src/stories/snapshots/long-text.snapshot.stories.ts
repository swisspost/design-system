import type { Args, Meta, StoryContext, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import accordion, { renderAccordion } from '../components/accordion/accordion.stories';
import listboxOption from '../components/autocomplete/listbox-option.stories';
import banner from '../components/banner/banner.stories';
import blockquote from '../components/blockquote/blockquote.stories';
import breadcrumb from '../components/breadcrumb/breadcrumbs.stories';
import button, { Default as buttonDefault } from '../components/button/button.stories';
import card from '../components/card/card.stories';
import checkbox from '../components/checkbox/checkbox.stories';
import chip from '../components/chip/chip.stories';
import collapsible from '../components/collapsible/collapsible.stories';
import datePicker from '../components/datepicker/date-picker.stories';
import dialog, { Default as dialogDefault } from '../components/dialog/dialog.stories';
import formFooter from '../components/form-footer/form-footer.stories';
import hint from '../components/forms/hint/hint.stories';
import header, { getHeaderRenderer } from '../components/header/self-managed/header.stories';
import languageMenu from '../components/header/sub-components/language-menu/language-menu.stories';
import languageMenuItem from '../components/header/sub-components/language-menu-item/language-menu-item.stories';
import { renderMainnavigation } from '../components/header/self-managed/renderers';
import inlineNotification from '../components/inline-notification/inline-notification.stories';
import input from '../components/input/input.stories';
import legend from '../components/legend/legend.stories';
import linkarea from '../components/linkarea/linkarea.stories';
import { renderListGroup } from '../components/list-interactive/list-interactive.stories';
import menu, { getMenuRenderer } from '../components/menu/menu.stories';
import numberInput from '../components/number-input/number-input.stories';
import pagination, { RenderPagination } from '../components/pagination/pagination.stories';
import popover from '../components/popover/popover.stories';
import progressbar from '../components/progressbar/progressbar.stories';
import radio from '../components/radio/radio.stories';
import search from '../components/search/search.stories';
import select, { Default as selectDefault } from '../components/select/select.stories';
import selectionCard from '../components/selection-card/selection-card.stories';
import skiplinks from '../components/skiplinks/skiplinks.stories';
import stepper from '../components/stepper/stepper.stories';
import switchMeta from '../components/switch/switch.stories';
import table from '../components/table/table.stories';
import tabs from '../components/tabs/tabs.stories';
import tag from '../components/tag/tag.stories';
import { renderTeaserCard } from '../components/teaser/teaser.stories';
import textarea from '../components/textarea/textarea.stories';
import timePicker from '../components/timepicker/timepicker.stories';
import toast from '../components/toast/toast.stories';
import toggleButton from '../components/togglebutton/togglebutton.stories';
import tooltip from '../components/tooltip/tooltip.stories';

export default {
  title: 'Snapshots',
};

const longText =
  'Thelongestwordinenglishhistoryeverwritten' +
  ' ' +
  'AnExtremelyLongUnbrokenWordThatShouldAlsoBeTestedForWrapping' +
  ' ' +
  'And a long label or message that should remain readable when the available space is limited. ';

const longFormText = {
  label: longText,
  hint: longText,
  validation: 'is-invalid',
  validationText: longText,
};

function renderCase<T extends Args>(
  meta: Meta<T>,
  overrides: Partial<T>,
  context: StoryContext,
  name: string,
) {
  if (!meta.render) throw new Error(`Missing renderer for ${name}`);

  const args = { ...meta.args, ...overrides } as T;
  const id = `long-text-${name.toLowerCase().replaceAll(' ', '-')}`;
  return meta.render(args, { ...context, args, id, name } as StoryContext<T>);
}

function renderFormVariants(meta: Meta, overrides: Args, context: StoryContext, name: string) {
  return html`
    <div class="d-flex flex-column gap-24">
      ${[
        { variant: 'Label', floatingLabel: false, validation: 'is-invalid' },
        { variant: 'Floating label', floatingLabel: true, validation: 'is-invalid' },
        { variant: 'Valid feedback', floatingLabel: false, validation: 'is-valid' },
      ].map(({ variant, floatingLabel, validation }) => {
        const args: Args = { ...overrides, floatingLabel, validation };
        if (typeof overrides.id === 'string') {
          args.id = `${overrides.id}-${variant.toLowerCase().replaceAll(' ', '-')}`;
        }
        return html`<div>
          <h3>${variant}</h3>
          ${renderCase(meta, args, context, `${name} ${variant}`)}
        </div>`;
      })}
    </div>
  `;
}

function renderValidationVariants(
  meta: Meta,
  overrides: Args,
  context: StoryContext,
  name: string,
) {
  return html`
    <div class="d-flex flex-column gap-24">
      ${[
        { variant: 'Invalid feedback', validation: 'is-invalid' },
        { variant: 'Valid feedback', validation: 'is-valid' },
      ].map(
        ({ variant, validation }) =>
          html`<div>
            <h3>${variant}</h3>
            ${renderCase(meta, { ...overrides, validation }, context, `${name} ${variant}`)}
          </div>`,
      )}
    </div>
  `;
}

export const LongText: StoryObj = {
  render: (_args: Args, context: StoryContext) => {
    const cases = [
      {
        name: 'Accordion',
        render: () =>
          renderCase(
            {
              ...accordion,
              render: renderAccordion(
                () =>
                  html`<post-accordion-item>
                    <span slot="header">${longText}</span>
                    <p>${longText}</p>
                  </post-accordion-item>`,
              ),
            },
            {},
            context,
            'Accordion',
          ),
      },
      {
        name: 'Banner',
        render: () => renderCase(banner, { innerHTML: `<p>${longText}</p>` }, context, 'Banner'),
      },
      {
        name: 'Blockquote',
        render: () => renderCase(blockquote, { text: longText }, context, 'Blockquote'),
      },
      {
        name: 'Autocomplete',
        render: () =>
          html`<post-autocomplete>
            <div class="form-floating">
              <input
                class="form-control"
                type="text"
                id="long-text-autocomplete"
                placeholder="Select"
              />
              <label class="form-label" for="long-text-autocomplete">${longText}</label>
            </div>
            <post-listbox>
              <post-listbox-option value="long">${longText}</post-listbox-option>
            </post-listbox>
          </post-autocomplete>`,
      },
      {
        name: 'Badge',
        render: () => html`<div class="badge">${longText}</div>`,
      },
      {
        name: 'Breadcrumb',
        render: () => renderCase(breadcrumb, { lastItemText: longText }, context, 'Breadcrumb'),
      },
      {
        name: 'Button',
        render: () =>
          renderCase(
            { ...button, render: buttonDefault.render },
            { text: longText },
            context,
            'Button',
          ),
      },
      {
        name: 'Button group',
        render: () =>
          html`<div class="btn-group" role="group" aria-label="Button group example">
            <button type="button"><post-icon name="letter"></post-icon> ${longText}</button>
            <button type="button">Parcel</button>
          </div>`,
      },
      {
        name: 'Button toggle',
        render: () =>
          renderCase(toggleButton, { contentWhenUntoggled: longText }, context, 'Button toggle'),
      },
      {
        name: 'Card',
        render: () => renderCase(card, { title: longText, body: longText }, context, 'Card'),
      },
      { name: 'Chip', render: () => renderCase(chip, { text: longText }, context, 'Chip') },
      {
        name: 'Collapsible',
        render: () =>
          renderCase(collapsible, { innerHTML: `<p>${longText}</p>` }, context, 'Collapsible'),
      },
      {
        name: 'Form checkbox',
        render: () => renderValidationVariants(checkbox, longFormText, context, 'Form checkbox'),
      },
      {
        name: 'Form date picker',
        render: () =>
          renderFormVariants(
            datePicker,
            { ...longFormText, id: 'long-text-date-picker' },
            context,
            'Form date picker',
          ),
      },
      {
        name: 'Form footer',
        render: () =>
          renderCase(
            formFooter,
            {
              primaryButtonText: longText,
              secondaryButtonText: longText,
              tertiaryButtonText: longText,
            },
            context,
            'Form footer',
          ),
      },
      {
        name: 'Footer',
        render: () => html`
          <post-footer text-footer="Footer">
            <div slot="prefooter">
              <h3 id="long-text-prefooter">${longText}</h3>
              <ul aria-labelledby="long-text-prefooter">
                <li><a href="#" class="btn btn-link">${longText}</a></li>
              </ul>
            </div>
            <span id="long-text-footer-title" slot="grid-1-title">${longText}</span>
            <ul slot="grid-1" aria-labelledby="long-text-footer-title">
              <li><a href="#">${longText}</a></li>
            </ul>
            <div slot="socialmedia">
              <h3 id="long-text-footer-social">${longText}</h3>
              <ul aria-labelledby="long-text-footer-social">
                <li><a href="#">${longText}</a></li>
              </ul>
            </div>
            <span slot="copyright">${longText}</span>
            <div slot="meta">
              <ul aria-label="Footer links">
                <li><a href="#">${longText}</a></li>
              </ul>
            </div>
          </post-footer>
        `,
      },
      {
        name: 'Form hint',
        render: () =>
          renderCase(
            hint,
            { label: longText, hint: longText, placeholder: longText },
            context,
            'Form hint',
          ),
      },
      {
        name: 'Form input',
        render: () => html`
          ${renderFormVariants(
            input,
            { ...longFormText, placeholder: longText },
            context,
            'Form input',
          )}
          <div>
            <h3>Text value</h3>
            ${renderCase(
              input,
              { ...longFormText, floatingLabel: false, value: longText },
              context,
              'Form input text value',
            )}
          </div>
        `,
      },
      {
        name: 'Form legend',
        render: () => renderCase(legend, { text: longText }, context, 'Form legend'),
      },
      {
        name: 'Form number input',
        render: () =>
          renderFormVariants(
            numberInput,
            { ...longFormText, placeholder: longText },
            context,
            'Form number input',
          ),
      },
      {
        name: 'Form radio',
        render: () => renderValidationVariants(radio, longFormText, context, 'Form radio'),
      },
      {
        name: 'Form search',
        render: () => html`
          <div>
            <h3>Placeholder</h3>
            ${renderCase(
              search,
              { label: longText, placeholder: longText },
              context,
              'Form search placeholder',
            )}
          </div>
          <div>
            <h3>Text value</h3>
            ${renderCase(
              search,
              { label: longText, placeholder: longText, value: longText },
              context,
              'Form search text value',
            )}
          </div>
        `,
      },
      {
        name: 'Form select',
        render: () =>
          renderFormVariants(
            { ...select, render: selectDefault.render },
            { ...longFormText, emptyOptionText: longText },
            context,
            'Form select',
          ),
      },
      {
        name: 'Form selection card',
        render: () =>
          renderValidationVariants(
            selectionCard,
            { ...longFormText, description: longText },
            context,
            'Form selection card',
          ),
      },
      {
        name: 'Form switch',
        render: () => renderValidationVariants(switchMeta, longFormText, context, 'Form switch'),
      },
      {
        name: 'Form textarea',
        render: () => html`
          ${renderFormVariants(
            textarea,
            { ...longFormText, placeholder: longText },
            context,
            'Form textarea',
          )}
          <div>
            <h3>Text value</h3>
            ${renderCase(
              textarea,
              { ...longFormText, floatingLabel: false, textInside: longText },
              context,
              'Form textarea text value',
            )}
          </div>
        `,
      },
      {
        name: 'Form time picker',
        render: () => renderFormVariants(timePicker, longFormText, context, 'Form time picker'),
      },
      {
        name: 'Inline notification',
        render: () =>
          renderCase(
            inlineNotification,
            { title: longText, message: longText },
            context,
            'Inline notification',
          ),
      },
      {
        name: 'Interactive list',
        render: () => html`
          ${renderListGroup({ listType: 'link', label: longText })}
          ${renderListGroup({ listType: 'document', label: longText })}
          ${renderListGroup({ listType: 'switch', label: longText })}
        `,
      },
      {
        name: 'Language menu',
        render: () =>
          renderCase(
            languageMenu,
            { textChangeLanguage: longText, textCurrentLanguage: longText },
            context,
            'Language menu',
          ),
      },
      {
        name: 'Language menu item',
        render: () =>
          renderCase(
            languageMenuItem,
            { innerHTML: longText, name: longText },
            context,
            'Language menu item',
          ),
      },
      {
        name: 'Link area',
        render: () =>
          renderCase(
            linkarea,
            { heading: longText, description: longText, linkText: longText },
            context,
            'Link area',
          ),
      },
      {
        name: 'List',
        render: () =>
          html`<ul class="list-bullet">
            <li>${longText}</li>
            <li>${longText}</li>
          </ul>`,
      },
      {
        name: 'Listbox',
        render: () => html`
          <post-autocomplete text-available-suggestions="{count} suggestions available">
            <label class="form-label" for="long-text-listbox-input">Choose an option</label>
            <input class="form-control" id="long-text-listbox-input" type="text" />
            <post-listbox>
              <post-listbox-option value="${longText}">${longText}</post-listbox-option>
              <post-listbox-option value="Another option">Another option</post-listbox-option>
            </post-listbox>
          </post-autocomplete>
        `,
      },
      {
        name: 'Listbox option',
        render: () =>
          renderCase(
            listboxOption,
            { label: longText, value: longText },
            context,
            'Listbox option',
          ),
      },
      {
        name: 'Menu',
        render: () =>
          renderCase(
            {
              ...menu,
              render: getMenuRenderer({
                triggerButtonText: longText,
                menuItems: html`<post-menu-item><a href="#">${longText}</a></post-menu-item>`,
              }),
            },
            { label: longText },
            context,
            'Menu',
          ),
      },
      {
        name: 'Pagination',
        render: () =>
          renderCase(
            { ...pagination, render: RenderPagination },
            {
              label: longText,
              textPrevious: longText,
              textNext: longText,
              textPage: longText,
              textFirst: longText,
              textLast: longText,
            },
            context,
            'Pagination',
          ),
      },
      {
        name: 'Progressbar',
        render: () =>
          renderCase(
            progressbar,
            { label: longText, helperMessage: longText, statusMessage: longText, state: 'warning' },
            context,
            'Progressbar',
          ),
      },
      {
        name: 'Table',
        render: () =>
          renderCase(
            table,
            {
              caption: longText,
              content: html`<tr>
                <th scope="row">1</th>
                <td>${longText}</td>
                <td>Example</td>
                <td>@example</td>
              </tr>`,
            },
            context,
            'Table',
          ),
      },
      {
        name: 'Tabs',
        render: () =>
          renderCase(
            tabs,
            {
              'slots-default': `<post-tab-item name="first">${longText}</post-tab-item><post-tab-panel for="first">${longText}</post-tab-panel>`,
            },
            context,
            'Tabs',
          ),
      },
      {
        name: 'Segmented button',
        render: () =>
          html`<div class="segmented-button-container">
            <fieldset class="segmented-button">
              <legend>Choose one of the options</legend>
              <label class="segmented-button-label">
                <input name="long-text-segment" type="radio" checked />
                <post-icon name="letter" aria-hidden="true"></post-icon>
                <span>${longText}</span>
              </label>
              <label class="segmented-button-label">
                <input name="long-text-segment" type="radio" />
                <span>Second option</span>
              </label>
            </fieldset>
          </div>`,
      },
      {
        name: 'Skiplinks',
        render: () =>
          renderCase(
            skiplinks,
            { navigationText: longText, mainText: longText },
            context,
            'Skiplinks',
          ),
      },
      {
        name: 'Stepper',
        render: () =>
          renderCase(
            stepper,
            {
              textCompletedStep: longText,
              textCurrentStep: longText,
              textStepNumber: `${longText} {number}`,
            },
            context,
            'Stepper',
          ),
      },
      { name: 'Tag', render: () => renderCase(tag, { markup: longText }, context, 'Tag') },
      {
        name: 'Teaser card',
        render: () =>
          renderTeaserCard({
            title: longText,
            content: longText,
            buttonLabel: longText,
            imageSrc: '/assets/images/about-header.jpg',
          }),
      },
      {
        name: 'Text highlighted',
        render: () => html`<p class="text-highlighted">${longText}</p>`,
      },
      {
        name: 'Toast',
        render: () => renderCase(toast, { title: longText, content: longText }, context, 'Toast'),
      },
    ];

    return html`
      <div class="d-flex flex-column gap-24">
        <nav aria-labelledby="long-text-separate-heading">
          <h2 id="long-text-separate-heading">Separate cases</h2>
          <ul>
            <li><a href="./?path=/story/snapshots--long-text-dialog" target="_top">Dialog</a></li>
            <li><a href="./?path=/story/snapshots--long-text-header" target="_top">Header</a></li>
            <li><a href="./?path=/story/snapshots--long-text-popover" target="_top">Popover</a></li>
            <li>
              <a href="./?path=/story/snapshots--long-text-side-navigation" target="_top"
                >Side navigation</a
              >
            </li>
            <li><a href="./?path=/story/snapshots--long-text-tooltip" target="_top">Tooltip</a></li>
          </ul>
        </nav>
        ${cases.map(
          ({ name, render }) =>
            html`<section>
              <h2>${name}</h2>
              ${render()}
            </section>`,
        )}
      </div>
    `;
  },
};

export const LongTextHeader: StoryObj = {
  parameters: { layout: 'fullscreen' },
  render: (_args: Args, context: StoryContext) =>
    renderCase(
      {
        ...header,
        render: getHeaderRenderer({
          renderMainnavigation: () =>
            renderMainnavigation({
              lettersText: longText,
              lettersDropdown: { overview: longText, heading: longText, link: longText },
            }),
        }),
      },
      { title: longText },
      context,
      'Header',
    ),
};

export const LongTextSideNavigation: StoryObj = {
  parameters: { layout: 'fullscreen' },
  render: () =>
    html`
      <post-header text-menu="Menu">
        <post-logo slot="post-logo" url="/">Homepage</post-logo>
        <post-side-navigation-trigger slot="side-nav" for="long-text-side-navigation">
          <button type="button">
            <post-icon aria-hidden="true" name="burger"></post-icon>
            Menu
          </button>
        </post-side-navigation-trigger>
        <p slot="title">Application title</p>
      </post-header>
      <post-side-navigation id="long-text-side-navigation" text-close="Close">
        <nav aria-label="Main navigation">
          <ul>
            <li><a href="#" class="post-side-navigation-item">${longText}</a></li>
          </ul>
        </nav>
      </post-side-navigation>
      <main class="main-container"><h1>Page content</h1></main>
    `,
};

export const LongTextDialog: StoryObj = {
  render: (_args: Args, context: StoryContext) =>
    renderCase(
      { ...dialog, render: dialogDefault.render },
      { title: longText, content: longText, open: true },
      context,
      'Dialog',
    ),
};

export const LongTextPopover: StoryObj = {
  render: (_args: Args, context: StoryContext) =>
    renderCase(popover, { innerHtml: longText }, context, 'Popover'),
};

export const LongTextTooltip: StoryObj = {
  args: { innerHTML: longText },
  render: (_args: Args, context: StoryContext) =>
    renderCase(tooltip, { innerHTML: longText }, context, 'Tooltip'),
};
