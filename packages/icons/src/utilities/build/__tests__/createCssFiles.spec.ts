import type { Mock } from 'vitest';
import { createCssFiles } from './../createCssFiles';
import fs from 'fs';
import path from 'node:path';
import prettier from 'prettier';

vi.mock('fs');
vi.mock('prettier', () => {
  const format = vi.fn(content => Promise.resolve(content));
  return { default: { format }, format };
});

describe('createCssFiles', () => {
  const mockIconOutputDirectory = '/test/icons';
  const mockCssOutputDirectory = '/test/css';

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('preserves stale CSS files when requested', async () => {
    vi.spyOn(fs, 'existsSync').mockReturnValue(true);
    (fs.readdirSync as Mock).mockImplementation(dir =>
      dir === mockCssOutputDirectory ? ['old.css'] : [],
    );
    vi.spyOn(fs, 'mkdirSync').mockImplementation(() => undefined);
    vi.spyOn(fs, 'unlinkSync').mockImplementation(() => {});

    await createCssFiles(mockIconOutputDirectory, mockCssOutputDirectory, true);

    expect(fs.unlinkSync).not.toHaveBeenCalled();
  });

  it('should create CSS output directory if it does not exist', async () => {
    vi.spyOn(fs, 'existsSync').mockReturnValue(false);
    vi.spyOn(fs, 'mkdirSync').mockImplementation(() => undefined);
    (fs.readdirSync as Mock).mockReturnValue([]);
    vi.spyOn(fs, 'writeFileSync').mockImplementation(() => {});

    await createCssFiles(mockIconOutputDirectory, mockCssOutputDirectory);

    expect(fs.mkdirSync).toHaveBeenCalledWith(mockCssOutputDirectory, { recursive: true });
  });

  it('should remove stale CSS files after creating new ones', async () => {
    const mockSvgFiles = ['old-icon.svg'];

    vi.spyOn(fs, 'existsSync').mockReturnValue(true);
    (fs.readdirSync as Mock).mockImplementation(dir => {
      if (dir === mockCssOutputDirectory) return ['old-icon.css', 'another-icon.css'];
      return mockSvgFiles;
    });
    vi.spyOn(fs, 'unlinkSync').mockImplementation(() => {});
    vi.spyOn(fs, 'mkdirSync').mockImplementation(() => undefined);
    vi.spyOn(fs, 'readFileSync').mockReturnValue('<svg><path d="M10 10"/></svg>');
    vi.spyOn(fs, 'writeFileSync').mockImplementation(() => {});

    await createCssFiles(mockIconOutputDirectory, mockCssOutputDirectory);

    expect(fs.unlinkSync).toHaveBeenCalledWith(
      path.join(mockCssOutputDirectory, 'another-icon.css'),
    );
    expect(fs.unlinkSync).not.toHaveBeenCalledWith(
      path.join(mockCssOutputDirectory, 'old-icon.css'),
    );
    expect((fs.writeFileSync as Mock).mock.invocationCallOrder[0]).toBeLessThan(
      (fs.unlinkSync as Mock).mock.invocationCallOrder[0],
    );
  });

  it('should create CSS files for each SVG icon', async () => {
    const mockSvgFiles = ['icon-1.svg', 'icon-2.svg'];

    vi.spyOn(fs, 'existsSync').mockReturnValue(true);
    vi.spyOn(fs, 'mkdirSync').mockImplementation(() => undefined);
    (fs.readdirSync as Mock).mockImplementation(dir => {
      if (dir === mockCssOutputDirectory) return [];
      return mockSvgFiles;
    });
    vi.spyOn(fs, 'readFileSync').mockReturnValue('<svg><path d="M10 10"/></svg>');
    vi.spyOn(fs, 'writeFileSync').mockImplementation(() => {});

    await createCssFiles(mockIconOutputDirectory, mockCssOutputDirectory);

    expect(fs.writeFileSync).toHaveBeenCalledWith(
      path.join(mockCssOutputDirectory, 'icon-1.css'),
      expect.any(String),
    );
    expect(fs.writeFileSync).toHaveBeenCalledWith(
      path.join(mockCssOutputDirectory, 'icon-2.css'),
      expect.any(String),
    );
  });

  it('should sanitize icon names for CSS variable names', async () => {
    const mockSvgFiles = ['icon@with#special$chars.svg'];

    vi.spyOn(fs, 'existsSync').mockReturnValue(true);
    vi.spyOn(fs, 'mkdirSync').mockImplementation(() => undefined);
    (fs.readdirSync as Mock).mockImplementation(dir => {
      if (dir === mockCssOutputDirectory) return [];
      return mockSvgFiles;
    });
    vi.spyOn(fs, 'readFileSync').mockReturnValue('<svg><path d="M10 10"/></svg>');
    vi.spyOn(fs, 'writeFileSync').mockImplementation(() => {});

    await createCssFiles(mockIconOutputDirectory, mockCssOutputDirectory);

    expect(fs.writeFileSync).toHaveBeenCalledWith(
      path.join(mockCssOutputDirectory, 'icon-with-special-chars.css'),
      expect.any(String),
    );
  });

  it.each([
    '<svg><path d="M10 10"/></svg>',
    '<svg xmlns="http://www.w3.org/2000/svg"><path fill="#fff" d="M0,0 L1,1"/></svg>',
    '<svg><text>\'"#%\\\r\n\t\u00e4\u6f22\ud83d\udce8 %23 %3C</text></svg>',
    '<svg><style>.icon { fill: red; transform: translate(1px, 2px); }</style></svg>',
  ])('should losslessly encode SVG content in a CSS data URL: %s', async mockSvgContent => {
    const mockSvgFiles = ['test-icon.svg'];

    vi.spyOn(fs, 'existsSync').mockReturnValue(true);
    vi.spyOn(fs, 'mkdirSync').mockImplementation(() => undefined);
    (fs.readdirSync as Mock).mockImplementation(dir => {
      if (dir === mockCssOutputDirectory) return [];
      return mockSvgFiles;
    });
    vi.spyOn(fs, 'readFileSync').mockReturnValue(mockSvgContent);
    vi.spyOn(fs, 'writeFileSync').mockImplementation(() => {});

    await createCssFiles(mockIconOutputDirectory, mockCssOutputDirectory);

    const cssContent = (fs.writeFileSync as Mock).mock.calls[0][1];
    expect(cssContent).toContain('data:image/svg+xml,%3Csvg');
    expect(cssContent).toContain('--post-icon-test-icon');
    const url = /url\("data:image\/svg\+xml,([^"]*)"\)/.exec(cssContent);
    if (!url) throw new Error('Expected a quoted SVG data URL');
    expect(url[1]).not.toMatch(/[<>"'#\\\r\n\t]/);
    expect(Buffer.from(decodeURIComponent(url[1]), 'utf8')).toEqual(
      Buffer.from(mockSvgContent, 'utf8'),
    );
  });

  it('should only process SVG files', async () => {
    const mockFiles = ['icon-1.svg', 'readme.md', 'icon-2.svg', 'package.json'];

    vi.spyOn(fs, 'existsSync').mockReturnValue(true);
    vi.spyOn(fs, 'mkdirSync').mockImplementation(() => undefined);
    (fs.readdirSync as Mock).mockImplementation(dir => {
      if (dir === mockCssOutputDirectory) return [];
      return mockFiles;
    });
    vi.spyOn(fs, 'readFileSync').mockReturnValue('<svg><path d="M10 10"/></svg>');
    vi.spyOn(fs, 'writeFileSync').mockImplementation(() => {});

    await createCssFiles(mockIconOutputDirectory, mockCssOutputDirectory);

    expect(fs.writeFileSync).toHaveBeenCalledTimes(2); // Only for the 2 SVG files
  });

  it('should handle empty icon directory', async () => {
    vi.spyOn(fs, 'existsSync').mockReturnValue(true);
    vi.spyOn(fs, 'mkdirSync').mockImplementation(() => undefined);
    (fs.readdirSync as Mock).mockImplementation(dir => {
      if (dir === mockCssOutputDirectory) return [];
      return [];
    });
    vi.spyOn(fs, 'writeFileSync').mockImplementation(() => {});

    await createCssFiles(mockIconOutputDirectory, mockCssOutputDirectory);

    expect(fs.writeFileSync).not.toHaveBeenCalled();
  });

  it('should format CSS content with prettier', async () => {
    const mockSvgFiles = ['test-icon.svg'];

    vi.spyOn(fs, 'existsSync').mockReturnValue(true);
    vi.spyOn(fs, 'mkdirSync').mockImplementation(() => undefined);
    (fs.readdirSync as Mock).mockImplementation(dir => {
      if (dir === mockCssOutputDirectory) return [];
      return mockSvgFiles;
    });
    vi.spyOn(fs, 'readFileSync').mockReturnValue('<svg><path d="M10 10"/></svg>');
    vi.spyOn(fs, 'writeFileSync').mockImplementation(() => {});

    await createCssFiles(mockIconOutputDirectory, mockCssOutputDirectory);

    expect(prettier.format).toHaveBeenCalledWith(expect.stringContaining('--post-icon-test-icon'), {
      parser: 'css',
    });
  });
});
