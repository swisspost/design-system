import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ESLint } from 'eslint';
import cypress from './cypress.mjs';

test('applies Cypress globals and recommended rules to Cypress tests only', async () => {
  const eslint = new ESLint({
    overrideConfigFile: true,
    overrideConfig: [...cypress, { rules: { 'no-undef': 'error' } }],
  });
  const [result] = await eslint.lintText('cy.wait(1000);', { filePath: 'example.cy.js' });
  const [unsafe] = await eslint.lintText("cy.get('input').clear().type('text');", {
    filePath: 'example.cy.js',
  });
  const [other] = await eslint.lintText('cy.wait(1000);', { filePath: 'example.js' });

  assert.deepEqual(
    result.messages.map(message => message.ruleId),
    ['cypress/no-unnecessary-waiting'],
  );
  assert.deepEqual(
    unsafe.messages.map(message => message.ruleId),
    ['cypress/unsafe-to-chain-command'],
  );
  assert.deepEqual(
    other.messages.map(message => message.ruleId),
    ['no-undef'],
  );
});
