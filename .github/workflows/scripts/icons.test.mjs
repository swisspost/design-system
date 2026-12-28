import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { getIconChanges, writeChangesets } from './icons.mjs';

test('formats icon changes in the existing code-unit order', () => {
  const changes = getIconChanges({
    ADDED_FILES:
      'icons/post/z.svg icons/post/A.svg icons/post/a.svg icons/ui/Arrow_Solid_64.svg icons/ui/Arrow_Line_8.svg icons/ui/Arrow_Line_16.svg icons/not-post/rogue.svg icons/not-ui/rogue.svg',
    MODIFIED_FILES: '',
    RENAMED_FILES: '',
    COPIED_FILES: '',
    DELETED_FILES: '',
  });

  assert.equal(changes.minor.sections.post.icons, '`A`, `a` and `z`');
  assert.equal(changes.minor.sections.ui.icons, '\n- `arrow` (line & solid): 16, 64 and 8px');
  assert.equal(changes.major.sections.post.icons, '');

  const cwd = process.cwd();
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'icon-changes-'));
  try {
    fs.mkdirSync(path.join(tempDir, '.changeset'));
    process.chdir(tempDir);
    writeChangesets({ DATE: 'test', ICON_CHANGES: JSON.stringify(changes) });
    assert.equal(
      fs.readFileSync('.changeset/test-minor-post-icon-update.md', 'utf8'),
      "---\n'@swisspost/design-system-icons': minor\n---\n\nAdded icons:\n`A`, `a` and `z`",
    );
    assert.equal(
      fs.readFileSync('.changeset/test-minor-ui-icon-update.md', 'utf8'),
      "---\n'@swisspost/design-system-icons': minor\n---\n\nAdded icons:\n\n- `arrow` (line & solid): 16, 64 and 8px",
    );
  } finally {
    process.chdir(cwd);
    fs.rmSync(tempDir, { recursive: true, force: true });
  }
});
