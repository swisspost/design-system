import path from 'node:path';
import { vol, fs as memfs } from 'memfs';

// Mock the built-in 'fs' module so all fs calls inside prebuild use memfs
vi.mock('fs', () => ({
  ...memfs,
  default: memfs,
}));

// Mock prettier to avoid triggering dynamic import inside the test runner (Prettier v3 ESM)
vi.mock('prettier', () => ({
  format: (code: string) => code,
}));

import { createComponentNameOutput, componentNameOutputOptions } from './prebuild';

describe('prebuild', () => {
  beforeEach(() => {
    vol.reset();
    // Create directory structure; null values create directories in vol.fromJSON
    vol.fromJSON(
      {
        'folder_name_with_different_notation': '',
        'post-123-component': '',
        'post-accordion': '',
        'post-avatar': '',
        'post-back-to-tlop': '',
        'post-breadcrumbs': '',
        'post-breadcrumbs-item': '',
        'some-other-folder': '',
      },
      'src/components/',
    );
  });

  afterEach(() => {
    vol.reset();
  });

  it('should read out component folders', async () => {
    await createComponentNameOutput(componentNameOutputOptions);

    const componentNamesJson = memfs.readFileSync(
      path.resolve('src/_generated/component-names.json'),
      'utf8',
    );
    const componentNamesScss = memfs.readFileSync(
      path.resolve('src/_generated/component-names.scss'),
      'utf8',
    );

    expect(componentNamesJson).toMatchSnapshot();
    expect(componentNamesScss).toMatchSnapshot();
  });

  it('should skip excluded component folders', async () => {
    await createComponentNameOutput([{ excludedComponentNames: ['post-avatar'] }]);

    const componentNamesJson = memfs.readFileSync(
      path.resolve('src/_generated/component-names.json'),
      'utf8',
    );

    expect(componentNamesJson).not.toContain('post-avatar');
    expect(componentNamesJson).toContain('post-accordion');
  });
});
