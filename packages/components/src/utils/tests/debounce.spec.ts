import type { MockedFunction } from 'vitest';
import { debounce } from '../debounce';

const timeout = 50;

describe('debounce', () => {
  let callback: MockedFunction<(...args: unknown[]) => void>;
  let debouncedCallback: (...args: unknown[]) => void;

  beforeEach(() => {
    vi.useFakeTimers();
    callback = vi.fn();
    debouncedCallback = debounce(callback, timeout);
  });

  afterEach(() => vi.useRealTimers());

  it('should wait until the provided timeout elapses before executing the callback function', () => {
    debouncedCallback();

    vi.advanceTimersByTime(timeout - 1);
    expect(callback).not.toHaveBeenCalled();

    vi.advanceTimersByTime(1);
    expect(callback).toHaveBeenCalled();
  });

  it('should only execute the callback function once after the last call', () => {
    debouncedCallback();
    vi.advanceTimersByTime(timeout - 1);
    debouncedCallback();

    vi.advanceTimersByTime(timeout - 1);
    expect(callback).not.toHaveBeenCalled();

    vi.advanceTimersByTime(1);
    expect(callback).toHaveBeenCalledTimes(1);
  });

  it('should pass all provided arguments to the callback function', () => {
    const args = [25, 'myArg', false];

    debouncedCallback(...args);

    vi.advanceTimersByTime(timeout);
    expect(callback).toHaveBeenCalledWith(...args);
  });
});
