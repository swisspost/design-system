import {
  Businessfield,
  Type,
  TypeFilter,
  VariantMIME,
} from '../../../models/censhare-result-page.model';
import fs from 'fs';
import path from 'path';
import { fetch, Response } from 'undici';
import { fetchFile } from './../fetchFile';

vi.mock('undici', async importOriginal => ({
  ...(await importOriginal<typeof import('undici')>()),
  fetch: vi.fn(),
}));

describe('fetchFile', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should download an svg icon', async () => {
    const outputPath = './icons';
    const writeFile = vi.spyOn(fs, 'writeFileSync').mockImplementation(() => {});

    vi.mocked(fetch).mockResolvedValueOnce(
      new Response('<svg><path d="M16 8.4l-12.533 12.4z"></path></svg>'),
    );

    const svg = await fetchFile(
      {
        uuid: '00000000-0000-0000-0000-000000000000',
        id: 0,
        type: Type.PicturePictogram,
        typeFilter: TypeFilter.Pictograms,
        meta: {
          downloadLink: '/test',
          businessfield: Businessfield.Kommunikation,
          keywords: ['Test', 'Test2'],
          year: '',
        },
        file: {
          mime: VariantMIME.ImageSVGXML,
          name: 'test.svg',
          basename: 'test',
          ext: '.svg',
          size: {
            width: 32,
            dpi: 72,
            height: 32,
          },
        },
        createdAt: new Date(),
        modifiedAt: new Date(),
      },
      outputPath,
    );

    expect(writeFile).toHaveBeenCalledTimes(1);
    expect(writeFile).toHaveBeenCalledWith(path.join(outputPath, 'test.svg'), svg);
    expect(svg).toMatchSnapshot();
  });
});
