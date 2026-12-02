import { Args, StoryContext, StoryObj } from '@storybook/web-components-vite';
import { useArgs } from 'storybook/preview-api';
import { html, nothing, TemplateResult } from 'lit';
import { MetaComponent } from '@preview/authoring/types/storybook';
import { ifDefined } from 'lit/directives/if-defined.js';
import {
  getLabelText,
  getValidationMessages,
  VALIDATION_STATE_MAP,
} from '@preview/authoring/utils/form-elements';

const meta: MetaComponent = {
  id: '151242aa-a074-4a55-a81c-db597c83cdad',
  title: 'Components/Form Radio Button',
  tags: ['package:styles'],
  parameters: {
    badges: [],
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/JIT5AdGYqv6bDRpfBPV8XR/Foundations---Components-Next-Level?node-id=426-2188',
    },
  },
  args: {
    hiddenLegend: false,
    label: 'Label',
    hiddenLabel: false,
    checked: false,
    disabled: false,
    validation: 'null',
    requiredOptional: 'null',
    size: 'null',
  },
  argTypes: {
    hiddenLegend: {
      name: 'Hidden Legend',
      description: 'Render the group with or without a visible legend.',
      control: { type: 'boolean' },
      table: { category: 'General' },
    },
    label: {
      name: 'Label',
      description: 'Describes the content/topic of the component.',
      control: { type: 'text' },
      table: { category: 'General' },
    },
    hiddenLabel: {
      name: 'Hidden Label',
      description:
        'Renders the component with or without a visible label.<div class="inline-notification inline-notification-info"><p>There are accessibility concerns with hidden labels.<br/>Please read our <a href="/bookmark?page=13fb5dfe-6c96-4246-aa6a-6df9569f143f">form labels guidelines</a>.</p></div>',
      control: { type: 'boolean' },
      table: { category: 'General' },
    },
    size: {
      name: 'Size',
      description: 'Defines the size of the component.',
      control: {
        type: 'select',
        labels: { 'null': 'Default', 'form-check-sm': 'Small' },
      },
      options: ['null', 'form-check-sm'],
      table: { category: 'General' },
    },
    checked: {
      name: 'Checked',
      description: 'When set to `true`, places the component in the checked state.',
      control: { type: 'boolean' },
      table: { category: 'States' },
    },
    disabled: {
      name: 'Disabled',
      description:
        'When set to `true`, disables the component\'s functionality and places it in a disabled state.<div class="inline-notification inline-notification-info"><p>There are accessibility concerns with the disabled state.<br/>Please read our <a href="/bookmark?page=cb34361c-7d3f-4c21-bb9c-874c73e82578">disabled elements guidelines</a>.</p></div>',
      control: { type: 'boolean' },
      table: { category: 'States' },
    },
    validation: {
      name: 'Validation',
      description:
        'Defines the validation state of the radio button and controls the display of the corresponding return message. <div class="inline-notification inline-notification-info"><p>Please read our <a href="/bookmark?page=1aa900d9-aa65-4ae0-b8cd-e6cca6cc3472#radio-button">validation guidelines here</a>.</p></div> ',
      control: {
        type: 'radio',
        labels: { 'null': 'Default', 'is-valid': 'Valid', 'is-invalid': 'Invalid' },
      },
      options: ['null', 'is-valid', 'is-invalid'],
      table: { category: 'States' },
    },
    requiredOptional: {
      name: 'Required / Optional',
      description: 'Whether the field is required or optional.',
      control: {
        type: 'radio',
        labels: { null: 'Default', required: 'Required', optional: 'Optional' },
      },
      options: ['null', 'required', 'optional'],
      table: { category: 'States' },
    },
  },
  render: Render,
};

function Render(args: Args, context: StoryContext) {
  const [_, updateArgs] = useArgs();

  const radioClass = args.validation !== 'null' ? args.validation : undefined;
  const groupClasses = ['form-check', args.size].filter(c => c && c !== 'null').join(' ');
  const useAriaLabel = args.hiddenLabel;
  const label: TemplateResult | null = !useAriaLabel
    ? html` <label for="${context.id}">${getLabelText(args)}</label> `
    : null;
  const contextual: (TemplateResult | null)[] = getValidationMessages(args, context, false);

  const control = html`
    <input
      id="${context.id}"
      name="${context.id}"
      class="${ifDefined(radioClass)}"
      type="radio"
      ?checked="${args.checked}"
      .checked="${args.checked}"
      ?disabled="${args.disabled}"
      aria-label="${useAriaLabel ? args.label : nothing}"
      ?aria-invalid="${VALIDATION_STATE_MAP[args.validation]}"
      aria-describedby="${args.validation != 'null'
        ? `${args.validation}-id-${context.id}`
        : nothing}"
      @change="${(e: Event) => updateArgs({ checked: (e.target as HTMLInputElement).checked })}"
      ?required="${args.requiredOptional === 'required'}"
    />
  `;

  return html`
    <div class="${groupClasses}">${[control, label].filter(el => el !== null)}</div>
    ${contextual}
  `;
}

export default meta;

type Story = StoryObj;

export const Default: Story = {
  parameters: {
    controls: {
      exclude: ['Hidden Legend'],
    },
  },
};

export function RenderGroup(args: Args, context: Partial<StoryContext>) {
  const [_, updateArgs] = useArgs();

  function onChange(e: Event, value: number) {
    const changeTarget = e.target as HTMLElement;
    updateArgs({ checkedRadio: value });
    if (document.activeElement === changeTarget) {
      setTimeout(() => {
        const element: HTMLInputElement | null = document.getElementById(changeTarget.id);
        if (element) element.focus();
      }, 25);
    }
  }

  const formCheckClasses = ['form-check', args.size, args.inline ? 'form-check-inline' : '']
    .filter(c => c && c !== 'null')
    .join(' ');

  return html`
    <fieldset ?disabled="${args.disabled}">
      <legend class="${args.hiddenLegend ? 'visually-hidden' : nothing}">Legend</legend>
      ${Array.from({ length: 4 }, (_, i) => {
        return html`
          <div class="${formCheckClasses}">
            <input
              id="${context.id}${i + 1}"
              name="${context.id}"
              class="form-check-input"
              type="radio"
              ?checked="${args.checkedRadio === i + 1}"
              @change="${(e: Event) => onChange(e, i + 1)}"
            />
            <label for="${context.id}${i + 1}" class="form-check-label">${args.label}</label>
          </div>
        `;
      })}
    </fieldset>
  `;
}

export const Grouped: Story = {
  render: RenderGroup,
  parameters: {
    controls: {
      include: ['Size', 'Hidden Legend', 'Disabled'],
    },
  },
  args: {
    checkedRadio: null,
  },
  argTypes: {
    checkedRadio: {
      table: {
        disable: true,
      },
    },
  },
};

export const Inline: Story = {
  render: RenderGroup,
  parameters: {
    controls: {
      include: ['Size', 'Hidden Legend', 'Disabled'],
    },
  },
  args: {
    checkedRadio: null,
    inline: true,
  },
  argTypes: {
    checkedRadio: {
      table: {
        disable: true,
      },
    },
  },
};
