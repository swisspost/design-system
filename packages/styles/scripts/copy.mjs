import { cpSync, globSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, relative } from 'node:path';

cpSync('LICENSE', 'dist/LICENSE');
cpSync('README.md', 'dist/README.md');

for (const source of globSync('src/**/*.scss')) {
  const destination = `dist/${relative('src', source)}`;
  mkdirSync(dirname(destination), { recursive: true });
  cpSync(source, destination);
}

const packageJson = JSON.parse(readFileSync('package.json', 'utf8'));
delete packageJson.publishConfig.directory;
writeFileSync('dist/package.json', JSON.stringify(packageJson, null, 2));
