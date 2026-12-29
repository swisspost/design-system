import fs from 'fs';
import path from 'path';
import { fetchSVGs } from '../fetch';

vi.mock('fs');
vi.mock('../fetch', () => ({ fetchSVGs: vi.fn() }));

describe('design-system-icons CLI', () => {
  const originalArgv = process.argv;

  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    process.argv = originalArgv;
    vi.restoreAllMocks();
  });

  async function runCli(args: string[]) {
    process.argv = ['node', 'cli', ...args];
    vi.resetModules();
    await vi.importActual('../cli');
  }

  it.each([[], ['unknown', '--out', 'icons']])(
    'rejects an invalid command: %j',
    async (...args) => {
      await expect(runCli(args)).rejects.toThrow('Expected the fetch command');
      expect(fetchSVGs).not.toHaveBeenCalled();
    },
  );

  it.each([['fetch'], ['fetch', '--out'], ['fetch', '--out', ''], ['fetch', '--out', '   ']])(
    'rejects a missing or empty output directory: %j',
    async (...args) => {
      await expect(runCli(args)).rejects.toThrow(
        'The --out option requires a non-empty output directory',
      );
      expect(fetchSVGs).not.toHaveBeenCalled();
    },
  );

  it('warns for non-empty output and preserves existing files', async () => {
    vi.spyOn(fs, 'existsSync').mockReturnValue(true);
    vi.spyOn(fs, 'readdirSync').mockReturnValue(['existing.svg'] as never);
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});

    await runCli(['fetch', '--out', 'icons']);

    expect(fs.readdirSync).toHaveBeenCalledWith(path.resolve('icons'));
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('not empty'));
    expect(fetchSVGs).toHaveBeenCalledWith(true);
  });

  it.each([false, true])('does not warn for an empty or new directory', async exists => {
    vi.spyOn(fs, 'existsSync').mockReturnValue(exists);
    vi.spyOn(fs, 'readdirSync').mockReturnValue([] as never);
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});

    await runCli(['fetch', '--out', 'icons']);

    expect(warn).not.toHaveBeenCalled();
    expect(fetchSVGs).toHaveBeenCalledWith(true);
  });
});
