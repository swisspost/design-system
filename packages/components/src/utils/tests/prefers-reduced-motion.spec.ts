import { prefersReducedMotion } from '@/utils/prefers-reduced-motion';
import { useBrowser } from '@/utils/tests/helpers/stencil-build';

describe('prefersReducedMotion', () => {
  beforeEach(() => {
    useBrowser();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('queries prefers-reduced-motion and returns its result', () => {
    const matchSpy = vi.fn<typeof matchMedia>();
    vi.stubGlobal('matchMedia', matchSpy);

    for (const matches of [true, false]) {
      matchSpy.mockReturnValue({ matches } as MediaQueryList);

      expect(prefersReducedMotion()).toBe(matches);
      expect(matchSpy).toHaveBeenCalledWith('(prefers-reduced-motion: reduce)');
    }
  });

  it('defaults to true when `matchMedia` is unavailable', () => {
    vi.stubGlobal('matchMedia', void 0);

    expect(prefersReducedMotion()).toBe(true);
  });
});
