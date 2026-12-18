import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';
import { watch } from 'node:fs';

const require = createRequire(import.meta.url);
const sassLibrary = require.resolve('sass-embedded');
const sassCli = resolve(dirname(sassLibrary), '../bin/sass.js');
const run = (command, args) => execFileSync(command, args, { stdio: 'inherit' });

function build() {
  try {
    run(process.execPath, ['scripts/copy.mjs']);
    run(process.execPath, [sassCli, '--load-path=node_modules', '--quiet-deps', 'src:dist']);
    run(process.execPath, ['scripts/postbuild.mjs']);
  } catch (error) {
    console.error('Styles rebuild failed. Fix the source and save again to retry.');
    console.error(error);
  }
}

let timeout;
// Keep dist current for workspace consumers; the Vite playground compiles src directly.
watch('src', { recursive: true }, () => {
  clearTimeout(timeout);
  timeout = setTimeout(build, 100);
});

build();
