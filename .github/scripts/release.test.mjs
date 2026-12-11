import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { runInNewContext } from 'node:vm';

const workflow = readFileSync(new URL('../workflows/release.yaml', import.meta.url), 'utf8');
const step = name => {
  const block = workflow.split('\n      - name: ').find(block => block.startsWith(`${name}\n`));
  assert.ok(block, `Missing workflow step: ${name}`);
  return block;
};
const prepareScript = step('Prepare Release Data').split('script: |\n')[1];
const checkout = step('Checkout previous Major Version');
const checkoutRef = checkout.match(/ref: \$\{\{ (.+) \}\}/)[1];
const checkoutIf = checkout.match(/if: (.+)/)[1];
const styles = '@swisspost/design-system-styles';
const release = { name: styles, type: 'major', oldVersion: '10.10.0', newVersion: '11.0.0' };

function prepare(releases) {
  const files = {
    'changesets.json': { releases },
    'monorepo.json': [],
    './packages/styles/package.json': { name: styles, version: '10.10.0' },
  };
  return runInNewContext(`(function () { ${prepareScript} })()`, {
    require: () => ({
      readFileSync: path => {
        assert.ok(path in files, `Unexpected release input: ${path}`);
        return JSON.stringify(files[path]);
      },
      unlinkSync: () => {},
    }),
  });
}

function evaluate(expression, data, branchExists = 'false') {
  // These expressions use JS-compatible operators; bracket notation handles step IDs with dashes.
  return runInNewContext(expression.replace(/steps\.([\w-]+)/g, 'steps["$1"]'), {
    steps: {
      'release-data-pre': { outputs: { result: JSON.stringify(data) } },
      'release-branch-exists': { outputs: { exists: branchExists } },
      'previous-major-version': { outputs: { tagName: '' } },
    },
    // GitHub expressions treat a property of null as an empty value.
    fromJSON: value => JSON.parse(value) ?? {},
  });
}

for (const oldVersion of ['10.9.0', '10.10.0']) {
  test(`checks out the exact ${oldVersion} tag without local tags or a release branch`, () => {
    const data = prepare([{ ...release, oldVersion }]);
    assert.equal(evaluate(checkoutIf, data), true);
    assert.equal(evaluate(checkoutRef, data), `${styles}@${oldVersion}`);
  });
}

test('an existing release branch takes precedence over the tag', () => {
  const data = prepare([release]);
  assert.equal(evaluate(checkoutRef, data, 'true'), 'release/v10');
});

for (const [type, newVersion] of [
  ['minor', '10.11.0'],
  ['patch', '10.10.1'],
]) {
  test(`does not check out a previous major for a ${type} change`, () => {
    const data = prepare([{ ...release, type, newVersion }]);
    assert.equal(evaluate(checkoutIf, data), false);
  });
}

test('does not check out a previous major when styles is not being released', () => {
  const data = prepare([]);
  assert.equal(data, null);
  assert.equal(evaluate(checkoutIf, data), false);
});
