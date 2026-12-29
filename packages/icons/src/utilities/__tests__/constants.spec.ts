import path from 'path';

describe('constants output paths', () => {
  const originalArgv = process.argv;

  afterEach(() => {
    process.argv = originalArgv;
  });

  async function loadConstants(args: string[]) {
    process.argv = ['node', 'script', ...args];
    vi.resetModules();
    return vi.importActual<typeof import('../constants')>('../constants');
  }

  it('uses the package paths by default', async () => {
    const constants = await loadConstants([]);

    expect(constants.SOURCE_PATH).toBe('src/icons');
    expect(constants.OUTPUT_PATH).toBe('public');
    expect(constants.OUTPUT_PATH_ICONS).toBe('public/post-icons');
    expect(constants.OUTPUT_PATH_CSS).toBe('dist/custom-properties');
  });

  it('derives all paths from the --out argument', async () => {
    const out = path.resolve('custom-out');
    const constants = await loadConstants(['fetch', '--out', 'custom-out']);

    expect(constants.SOURCE_PATH).toBe(path.join(out, 'source'));
    expect(constants.OUTPUT_PATH).toBe(out);
    expect(constants.OUTPUT_PATH_ICONS).toBe(`${out}/post-icons`);
    expect(constants.OUTPUT_PATH_CSS).toBe(path.join(out, 'custom-properties'));
  });
});
