#!/usr/bin/env node
import { copyFile, glob, mkdir, stat } from 'node:fs/promises';
import { basename, join } from 'node:path';

const args = process.argv.slice(2);

if (args.length < 2) {
  console.error('Usage: copy-files <source-pattern...> <destination>');
  process.exitCode = 1;
} else {
  const destination = args.at(-1);

  for (const pattern of args.slice(0, -1)) {
    for await (const source of glob(pattern)) {
      if (!(await stat(source)).isFile()) {
        continue;
      }

      await mkdir(destination, { recursive: true });
      await copyFile(source, join(destination, basename(source)));
    }
  }
}
