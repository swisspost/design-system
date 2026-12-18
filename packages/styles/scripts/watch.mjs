import { execFileSync } from 'node:child_process';
import { watch } from 'node:fs';

const run = (command, args) => execFileSync(command, args, { stdio: 'inherit' });

function build() {
  run(process.execPath, ['scripts/copy.mjs']);
  run('sass', ['--load-path=node_modules', '--quiet-deps', 'src:dist']);
  run(process.execPath, ['scripts/postbuild.mjs']);
}

let timeout;
watch('src', { recursive: true }, () => {
  clearTimeout(timeout);
  timeout = setTimeout(build, 100);
});

build();
