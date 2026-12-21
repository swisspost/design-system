const assert = require('node:assert/strict');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { test } = require('node:test');

const checker = path.join(__dirname, 'token-checker.cjs');
const runWithFailure = message => {
  const script = `
    require('node:fs').promises.readFile = async () => '';
    const log = console.log;
    console.log = (...args) => {
      if (args[0].includes(process.argv[2])) throw new Error('test failure');
      log(...args);
    };
    require(process.argv[1]);
  `;
  return spawnSync(process.execPath, ['--unhandled-rejections=warn', '-e', script, checker, message], {
    encoding: 'utf8',
  });
};

test('reports unexpected rejection before the main loop and exits unsuccessfully', () => {
  const result = runWithFailure('No specific maps');
  assert.equal(result.status, 1);
  assert.match(result.stderr, /An error occurred: Error: test failure/);
});

test('exits unsuccessfully when the main loop catches an error', () => {
  const result = runWithFailure('Overall Summary');
  assert.equal(result.status, 1);
  assert.match(result.stderr, /An error occurred: Error: test failure/);
});
