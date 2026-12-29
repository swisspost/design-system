const assert = require('node:assert/strict');
const fs = require('node:fs');
const Module = require('node:module');
const os = require('node:os');
const path = require('node:path');
const { test } = require('node:test');
const gulp = require('gulp');

test('map-icons generates the same sorted map regardless of glob order', () => {
  const originalDir = process.cwd();
  const originalLoad = Module._load;
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'map-icons-'));
  const iconPaths = ['z.svg', 'a.svg'].map(name => path.join(tempDir, name));

  try {
    fs.mkdirSync(path.join(tempDir, 'src'));
    for (const iconPath of iconPaths)
      fs.writeFileSync(iconPath, `<svg id="${path.basename(iconPath)}"/>`);

    Module._load = function (request, ...args) {
      return request === 'glob'
        ? { globSync: () => [...iconPaths] }
        : originalLoad.call(this, request, ...args);
    };
    require('./gulpfile');
    Module._load = originalLoad;
    process.chdir(tempDir);

    const generate = () => {
      gulp.task('map-icons')(() => {});
      return fs.readFileSync(path.join(tempDir, 'src/_svg-icon-map.scss'), 'utf8');
    };

    const first = generate();
    iconPaths.reverse();
    assert.equal(generate(), first);
    assert.match(first, /  'a':[\s\S]*  'z':/);
  } finally {
    process.chdir(originalDir);
    Module._load = originalLoad;
    fs.rmSync(tempDir, { recursive: true, force: true });
  }
});
