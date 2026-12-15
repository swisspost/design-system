import type { Args, StoryObj, StoryFn, StoryContext } from '@storybook/web-components-vite';
import { html } from 'lit/static-html.js';
import { MetaExtended } from '@preview/authoring/types/storybook';
import { nothing } from 'lit';

const meta: MetaExtended = {
  id: 'ccf092c1-f0ab-49a1-a612-87e5be23adde',
  title: 'Utilities/Float',
  tags: ['keyword:Clearfix'],
  argTypes: {
    floatPosition: {
      name: 'float',
      description: 'Sets the float. ',
      control: {
        type: 'select',
      },
      options: ['start', 'end', 'none'],
      table: {
        category: 'Add float',
      },
    },
    floatBreakPoint: {
      name: 'breakpoint',
      description: 'Sets the float for a specific breakpoint. ',
      control: {
        type: 'select',
      },
      options: ['xs', 'sm', 'md', 'lg', 'xl'],
      table: {
        category: 'Add float',
      },
    },
  },
  args: {
    floatPosition: null,
    floatBreakPoint: null,
  },
  render: (args: Args) => {
    const classMembers = ['float', args.floatBreakPoint ?? 'xs', args.floatPosition].filter(m => m);
    const floatClass =
      classMembers.length === 3 ? classMembers.filter(m => m !== 'xs').join('-') : nothing;

    return html`
      <div class="${floatClass}">
        Content ${floatClass !== nothing ? '(' + String(floatClass) + ')' : ''}
      </div>
    `;
  },
  decorators: [
    (story: StoryFn, context: StoryContext) => {
      const storyTemplate = html`<div class="clearfix">${story(context.args, context)}</div>`;
      return storyTemplate;
    },
  ],
};

export default meta;

type Story = StoryObj;

export const Float: Story = {};

export const Clearfix: Story = {
  render: () => {
    return html`
      <div class="clearfix" style="background-color: #e1e0dc;">
        <button type="button" class="btn btn-primary float-start">Button 1</button>
        <button type="button" class="btn btn-primary float-end">Button 2</button>
      </div>
      <div style="background-color: #e1e0dc;">
        <button type="button" class="btn btn-primary float-start">Button 1</button>
        <button type="button" class="btn btn-primary float-end">Button 2</button>
      </div>
    `;
  },
};
