import { setup } from './../setup';
import fs from 'fs';
import path from 'path';

vi.mock('fs');

describe('build/setup', () => {
  const mockIconOutputDir = '/test/output/icons';
  const mockReportOutputDir = '/test/output/reports';

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('preserves existing icons and reports when requested', () => {
    vi.spyOn(fs, 'existsSync').mockReturnValue(true);
    vi.spyOn(fs, 'rmSync').mockImplementation(() => {});
    vi.spyOn(fs, 'unlinkSync').mockImplementation(() => {});

    setup(mockIconOutputDir, mockReportOutputDir, true);

    expect(fs.rmSync).not.toHaveBeenCalled();
    expect(fs.unlinkSync).not.toHaveBeenCalled();
  });

  it('should remove existing icon output directory if it exists', () => {
    vi.spyOn(fs, 'existsSync').mockReturnValue(true);
    vi.spyOn(fs, 'rmSync').mockImplementation(() => {});
    vi.spyOn(fs, 'mkdirSync').mockImplementation(() => {});
    vi.spyOn(fs, 'unlinkSync').mockImplementation(() => {});

    setup(mockIconOutputDir, mockReportOutputDir);

    expect(fs.existsSync).toHaveBeenCalledWith(mockIconOutputDir);
    expect(fs.rmSync).toHaveBeenCalledWith(mockIconOutputDir, { recursive: true });
  });

  it('should remove existing report files if they exist', () => {
    const reportPath = path.join(mockReportOutputDir, 'report.json');
    const minReportPath = path.join(mockReportOutputDir, 'report.min.json');

    vi.spyOn(fs, 'existsSync').mockImplementation(p => {
      return p === reportPath || p === minReportPath;
    });
    vi.spyOn(fs, 'unlinkSync').mockImplementation(() => {});
    vi.spyOn(fs, 'mkdirSync').mockImplementation(() => {});
    vi.spyOn(fs, 'rmSync').mockImplementation(() => {});

    setup(mockIconOutputDir, mockReportOutputDir);

    expect(fs.unlinkSync).toHaveBeenCalledWith(reportPath);
    expect(fs.unlinkSync).toHaveBeenCalledWith(minReportPath);
  });

  it('should create icon output directory if it does not exist', () => {
    vi.spyOn(fs, 'existsSync').mockReturnValue(false);
    vi.spyOn(fs, 'mkdirSync').mockImplementation(() => {});

    setup(mockIconOutputDir, mockReportOutputDir);

    expect(fs.mkdirSync).toHaveBeenCalledWith(mockIconOutputDir, { recursive: true });
  });

  it('should handle case when no existing files or directories exist', () => {
    vi.spyOn(fs, 'existsSync').mockReturnValue(false);
    vi.spyOn(fs, 'mkdirSync').mockImplementation(() => {});
    vi.spyOn(fs, 'rmSync').mockImplementation(() => {});
    vi.spyOn(fs, 'unlinkSync').mockImplementation(() => {});

    setup(mockIconOutputDir, mockReportOutputDir);

    expect(fs.rmSync).not.toHaveBeenCalled();
    expect(fs.unlinkSync).not.toHaveBeenCalled();
    expect(fs.mkdirSync).toHaveBeenCalledWith(mockIconOutputDir, { recursive: true });
  });
});
