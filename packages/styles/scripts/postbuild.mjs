import { existsSync, globSync, readFileSync, writeFileSync } from 'node:fs';
import autoprefixer from 'autoprefixer';
import postcss from 'postcss';

for (const file of globSync('dist/**/*.css')) {
  const css = readFileSync(file, 'utf8');
  const mapFile = `${file}.map`;
  const result = await postcss([autoprefixer()]).process(css, {
    from: file,
    to: file,
    map: existsSync(mapFile) ? { inline: false, annotation: true } : false,
  });
  writeFileSync(file, result.css.endsWith('\n') ? result.css.slice(0, -1) : result.css);
  if (result.map) writeFileSync(mapFile, result.map.toString());
}
