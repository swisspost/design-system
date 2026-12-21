import { globSync, readFileSync, writeFileSync } from 'node:fs';
import { basename } from 'node:path';

const iconVariables = globSync('node_modules/@swisspost/design-system-icons/src/icons/post/*.svg')
  .sort()
  .reverse()
  .reduce((entries, iconPath) => {
    const iconName = basename(iconPath, '.svg');
    const iconSvg = readFileSync(iconPath, 'utf8')
      .split(/\r?\n/)
      .map(line => line.trim())
      .join('')
      .replaceAll('"', "'")
      .replace(/ fill='(none|currentColor)'/g, '')
      .replaceAll('<', '%3C')
      .replaceAll('>', '%3E')
      .replaceAll('#', '%23')
      .replaceAll('(', '%28')
      .replaceAll(')', '%29');

    return entries + `  '${iconName}':\n    "data:image/svg+xml,${iconSvg}",\n`;
  }, '\n');

writeFileSync('src/_svg-icon-map.scss', `$svg-icon-map: (${iconVariables});\n`);
