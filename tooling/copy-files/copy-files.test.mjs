import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { access, mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const packageJson = JSON.parse(await readFile(new URL('./package.json', import.meta.url), 'utf8'));
const scriptPath = fileURLToPath(new URL(packageJson.bin['copy-files'], import.meta.url));

test('copies globbed files flat, overwrites outputs, and silently ignores no matches', async t => {
  const cwd = await mkdtemp(join(tmpdir(), 'copy-files-'));
  t.after(() => rm(cwd, { force: true, recursive: true }));

  await mkdir(join(cwd, 'src', 'nested'), { recursive: true });
  await writeFile(join(cwd, 'src', 'theme.css'), 'root');
  await writeFile(join(cwd, 'src', 'nested', 'nested.css'), 'nested');

  const run = (...args) =>
    spawnSync(process.execPath, [scriptPath, ...args], { cwd, encoding: 'utf8' });

  let result = run('src/**/*.css', 'dist');
  assert.equal(result.status, 0, result.stderr);
  assert.equal(await readFile(join(cwd, 'dist', 'theme.css'), 'utf8'), 'root');
  assert.equal(await readFile(join(cwd, 'dist', 'nested.css'), 'utf8'), 'nested');

  await writeFile(join(cwd, 'src', 'theme.css'), 'updated');
  result = run('src/theme.css', 'dist');
  assert.equal(result.status, 0, result.stderr);
  assert.equal(await readFile(join(cwd, 'dist', 'theme.css'), 'utf8'), 'updated');

  result = run('src/**/*.missing', 'not-created');
  assert.equal(result.status, 0, result.stderr);
  await assert.rejects(access(join(cwd, 'not-created')), { code: 'ENOENT' });
});
