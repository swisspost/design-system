import { configs, tsPlugin } from '../src';

const names = [
  'stencil-strict-props-initialization',
  'stencil-no-unreflected-required-props',
  'stencil-component-part-naming',
] as const;

test.each(names)('%s remains available and recommended, but is deprecated', name => {
  expect(tsPlugin.rules?.[name]).toMatchObject({ meta: { deprecated: true } });
  expect(configs.stencilRecommended.rules?.[`@swisspost/design-system-eslint/${name}`]).toBe(
    'error',
  );
});
