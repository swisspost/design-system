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

const runWithScanFailure = location => {
  const script = `
    const fs = require('node:fs').promises;
    fs.readFile = async file => {
      if (String(file).includes('packages/tokens/dist/')) {
        return '$post-test: (token: value);';
      }
      throw new Error('scan failure');
    };
    fs.readdir = async () => {
      if (process.argv[2] === 'file') {
        return [{ name: 'test.scss', isDirectory: () => false, isFile: () => true }];
      }
      throw new Error('scan failure');
    };
    require(process.argv[1]);
  `;
  return spawnSync(process.execPath, ['-e', script, checker, location], {
    cwd: path.join(__dirname, '..'),
    encoding: 'utf8',
  });
};

const runWithMapFailure = () => {
  const script = `
    const fs = require('node:fs').promises;
    fs.readFile = async file => {
      if (String(file).endsWith('_components.scss')) {
        throw new Error('map read failure');
      }
      return '$post-test: (token: value);';
    };
    fs.readdir = async () => [];
    require(process.argv[1]);
  `;
  return spawnSync(process.execPath, ['-e', script, checker], {
    cwd: path.join(__dirname, '..'),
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

test('exits unsuccessfully when a stylesheet directory cannot be read', () => {
  const result = runWithScanFailure('directory');
  assert.equal(result.status, 1);
  assert.match(result.stderr, /Error searching directory/);
});

test('exits unsuccessfully when a stylesheet file cannot be read', () => {
  const result = runWithScanFailure('file');
  assert.equal(result.status, 1);
  assert.match(result.stderr, /Error reading file/);
});

test('exits unsuccessfully when a token map cannot be read and stylesheet scanning succeeds', () => {
  const result = runWithMapFailure();
  assert.equal(result.status, 1);
  assert.match(result.stderr, /Error reading file \.\/packages\/tokens\/dist\/_components\.scss/);
  assert.match(result.stdout, /Overall Summary/);
});
