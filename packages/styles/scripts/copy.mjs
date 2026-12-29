import { cpSync, globSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, relative } from 'node:path';
import autoprefixer from 'autoprefixer';
import postcss from 'postcss';
import scssSyntax from 'postcss-scss';

cpSync('README.md', 'dist/README.md');
cpSync('LICENSE', 'dist/LICENSE');

/**
 * Publishes the Sass sources alongside the compiled CSS.
 * Each file is autoprefixed with the SCSS syntax parser so consumers get the same
 * vendor prefixes as the compiled CSS, while the original `src` files stay untouched.
 */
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

cpSync('package.json', 'dist/package.json');
