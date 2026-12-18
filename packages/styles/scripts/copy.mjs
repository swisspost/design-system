import { cpSync, globSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, relative } from 'node:path';
import autoprefixer from 'autoprefixer';
import postcss from 'postcss';
import scssSyntax from 'postcss-scss';

cpSync('LICENSE', 'dist/LICENSE');
cpSync('README.md', 'dist/README.md');

for (const source of globSync('src/**/*.scss')) {
  const destination = `dist/${relative('src', source)}`;
  mkdirSync(dirname(destination), { recursive: true });
  const contents = readFileSync(source, 'utf8');
  const result = await postcss([autoprefixer()]).process(contents, {
    from: source,
    to: destination,
    syntax: scssSyntax,
  });
  writeFileSync(destination, result.css);
}

const packageJson = JSON.parse(readFileSync('package.json', 'utf8'));
delete packageJson.publishConfig.directory;
writeFileSync('dist/package.json', JSON.stringify(packageJson, null, 2));
