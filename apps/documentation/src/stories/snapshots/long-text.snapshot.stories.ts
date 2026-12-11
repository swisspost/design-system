import type { Args, Meta, StoryContext, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import banner from '../components/banner/banner.stories';
import blockquote from '../components/blockquote/blockquote.stories';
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
import { renderMainnavigation } from '../components/header/self-managed/renderers';
import inlineNotification from '../components/inline-notification/inline-notification.stories';
import input from '../components/input/input.stories';
import legend from '../components/legend/legend.stories';
import { renderListGroup } from '../components/list-interactive/list-interactive.stories';
import numberInput from '../components/number-input/number-input.stories';
import popover from '../components/popover/popover.stories';
import progressbar from '../components/progressbar/progressbar.stories';
import radio from '../components/radio/radio.stories';
import search from '../components/search/search.stories';
import select, { Default as selectDefault } from '../components/select/select.stories';
import selectionCard from '../components/selection-card/selection-card.stories';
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
        name: 'Banner',
        render: () => renderCase(banner, { innerHTML: `<p>${longText}</p>` }, context, 'Banner'),
      },
      {
        name: 'Blockquote',
        render: () => renderCase(blockquote, { text: longText }, context, 'Blockquote'),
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
