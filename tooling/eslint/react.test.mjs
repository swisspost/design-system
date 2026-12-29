import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ESLint } from 'eslint';
import react from './react.mjs';
import mdx from './mdx.mjs';
import next from './next.mjs';

test('React rules run with ESLint 10 alongside the Next configuration', async () => {
  const eslint = new ESLint({ overrideConfigFile: true, overrideConfig: [...react, ...next] });
  const [result] = await eslint.lintText('const items = [<span />];', {
    filePath: 'example.jsx',
  });

  assert.ok(result.messages.some(message => message.ruleId === 'react/jsx-key'));
});

test('React rules run on MDX with ESLint 10', async () => {
  const eslint = new ESLint({ overrideConfigFile: true, overrideConfig: mdx });
  const [result] = await eslint.lintText('# Heading\n\n<Component />', {
    filePath: 'example.mdx',
  });

  assert.deepEqual(
    result.messages.map(message => message.ruleId),
    ['react/jsx-no-undef'],
  );
});
