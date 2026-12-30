import { defineConfig } from 'eslint/config';
import { ASTUtils } from '@typescript-eslint/utils';
import { parser } from 'typescript-eslint';

const rules = {
  'strict-props-initialization': {
    meta: {
      type: 'suggestion',
      docs: {
        description:
          'Reports Stencil @Prop properties without an initial value, optional marker, or definite assignment.',
      },
      messages: {
        propStrictInit:
          "The '@Prop' property '{{propertyName}}' must have an initial value, or be explicitly marked as optional (?) or definitely assigned (!).",
      },
      schema: [],
    },
    create(context) {
      return {
        PropertyDefinition(node) {
          const isProp = node.decorators.some(
            decorator =>
              decorator.expression.type === 'CallExpression' &&
              decorator.expression.callee.type === 'Identifier' &&
              decorator.expression.callee.name === 'Prop',
          );
          if (isProp && !node.optional && !node.definite && node.value === null) {
            context.report({
              node,
              messageId: 'propStrictInit',
              data: { propertyName: node.key.type === 'Identifier' ? node.key.name : 'unknown' },
            });
          }
        },
      };
    },
  },
  'no-unreflected-required-props': {
    meta: {
      type: 'problem',
      docs: {
        description: 'Reports required Stencil properties that are not reflected on the host.',
      },
      messages: {
        stencilNoUnreflectedRequiredProps:
          "The required property '{{propertyName}}' must contain the option `{ reflect: true }` in its decorator.",
      },
      schema: [],
    },
    create(context) {
      return {
        PropertyDefinition(node) {
          if (node.definite !== true) return;

          node.decorators
            .filter(
              decorator =>
                decorator.expression.type === 'CallExpression' &&
                decorator.expression.callee.type === 'Identifier' &&
                decorator.expression.callee.name === 'Prop',
            )
            .filter(
              decorator =>
                !decorator.expression.arguments.some(
                  arg =>
                    arg.type === 'ObjectExpression' &&
                    arg.properties.some(
                      prop =>
                        prop.type === 'Property' &&
                        prop.key.type === 'Identifier' &&
                        prop.key.name === 'reflect' &&
                        prop.value.type === 'Literal' &&
                        prop.value.value === true,
                    ),
                ),
            )
            .forEach(() => {
              context.report({
                node,
                messageId: 'stencilNoUnreflectedRequiredProps',
                data: { propertyName: ASTUtils.getPropertyName(node) },
              });
            });
        },
      };
    },
  },
  'component-part-naming': {
    meta: {
      type: 'problem',
      docs: {
        description: 'Enforces the post- prefix for Stencil component part names.',
      },
      messages: {
        stencilComponentPartNaming:
          "The part name '{{partName}}' must start with 'post-' (e.g., 'post-menu', 'post-tabs-content', 'post-accordion-button').",
      },
      schema: [],
    },
    create(context) {
      return {
        JSXAttribute(node) {
          if (
            node.name.type === 'JSXIdentifier' &&
            node.name.name === 'part' &&
            node.value?.type === 'Literal' &&
            typeof node.value.value === 'string' &&
            !node.value.value.startsWith('post-')
          ) {
            context.report({
              node,
              messageId: 'stencilComponentPartNaming',
              data: { partName: node.value.value },
            });
          }
        },
      };
    },
  },
};

export default defineConfig({
  name: 'post/stencil-components',
  files: ['**/*.{ts,tsx}'],
  languageOptions: { parser },
  plugins: { 'post-stencil': { rules } },
  rules: {
    'post-stencil/strict-props-initialization': 'error',
    'post-stencil/no-unreflected-required-props': 'error',
    'post-stencil/component-part-naming': 'error',
  },
});
