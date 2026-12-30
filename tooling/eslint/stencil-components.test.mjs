import assert from 'node:assert/strict';
import { describe, it, test } from 'node:test';
import { ESLint, RuleTester } from 'eslint';
import { parser } from 'typescript-eslint';
import stencil from './stencil.mjs';
import stencilComponents from './stencil-components.mjs';

RuleTester.describe = describe;
RuleTester.it = it;
RuleTester.itOnly = it.only;

const tester = new RuleTester({ languageOptions: { parser } });
const rules = stencilComponents[0].plugins['post-stencil'].rules;

tester.run('strict-props-initialization', rules['strict-props-initialization'], {
  valid: [
    'class C { @Prop() value?: string; }',
    'class C { @Prop() value!: string; }',
    "class C { @Prop() value = 'default'; }",
    'class C { @Other() value: string; }',
  ],
  invalid: [
    {
      code: 'class C { @Prop() value: string; }',
      errors: [{ messageId: 'propStrictInit', data: { propertyName: 'value' } }],
    },
  ],
});

tester.run('no-unreflected-required-props', rules['no-unreflected-required-props'], {
  valid: [
    'class C { @Prop({ reflect: true }) value!: string; }',
    "class C { @Required() @OneOf(['a', 'b']) @Prop({ reflect: true }) value!: string; }",
    'class C { @Prop() value?: string; }',
    'class C { @Other() value!: string; }',
  ],
  invalid: [
    {
      code: 'class C { @Prop() value!: string; }',
      errors: [{ messageId: 'stencilNoUnreflectedRequiredProps', data: { propertyName: 'value' } }],
    },
    {
      code: "class C { @Prop({ reflect: false }) 'value'!: string; }",
      errors: [{ messageId: 'stencilNoUnreflectedRequiredProps', data: { propertyName: 'value' } }],
    },
  ],
});

const jsxTester = new RuleTester({
  languageOptions: { parser, parserOptions: { ecmaFeatures: { jsx: true } } },
});
jsxTester.run('component-part-naming', rules['component-part-naming'], {
  valid: [
    '<div part="post-menu"></div>',
    '<div part="post-tabs-content"></div>',
    '<div part={name}></div>',
  ],
  invalid: [
    {
      code: '<div part="menu"></div>',
      errors: [{ messageId: 'stencilComponentPartNaming', data: { partName: 'menu' } }],
    },
  ],
});

test('maintainer rules are opt-in and do not change the shared Stencil configuration', async () => {
  const shared = new ESLint({ overrideConfigFile: true, overrideConfig: stencil });
  const components = new ESLint({
    overrideConfigFile: true,
    overrideConfig: [...stencil, ...stencilComponents],
  });
  const code = 'class C { @Prop() value: string; }';
  const filePath = 'src/components/example.ts';
  const [sharedResult] = await shared.lintText(code, { filePath });
  const [componentsResult] = await components.lintText(code, { filePath });

  assert.equal(
    sharedResult.messages.some(message => message.ruleId?.startsWith('post-stencil/')),
    false,
  );
  assert.equal(
    componentsResult.messages.filter(
      message => message.ruleId === 'post-stencil/strict-props-initialization',
    ).length,
    1,
  );
});
