import { copyFile, glob, mkdir, stat } from 'node:fs/promises';
import { basename, join } from 'node:path';

const args: string[] = process.argv.slice(2);
const destination = args.pop();

if (!destination || args.length === 0) {
  console.error('Usage: copy-files <source-pattern...> <destination>');
  process.exitCode = 1;
} else {
  for (const pattern of args) {
    for await (const source of glob(pattern)) {
      if (!(await stat(source)).isFile()) {
        continue;
      }

      await mkdir(destination, { recursive: true });
      await copyFile(source, join(destination, basename(source)));
    }
  }
}
