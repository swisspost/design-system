import type { MockedFunction } from 'vitest';
import { debounce } from '../debounce';

const timeout = 50;

describe('debounce', () => {
  let callback: MockedFunction<(...args: unknown[]) => void>;
  let debouncedCallback: (...args: unknown[]) => void;

  beforeEach(() => {
    callback = vi.fn();
    debouncedCallback = debounce(callback, timeout);
  });

  it('should wait until the provided timeout elapses before executing the callback function', async () => {
    debouncedCallback();

    await new Promise(resolve => setTimeout(resolve, timeout / 2));
    expect(callback).not.toHaveBeenCalled();

    await new Promise(resolve => setTimeout(resolve, timeout * 1.5));
    expect(callback).toHaveBeenCalled();
  });

  it('should only execute the callback function once when the timeout elapses', async () => {
    debouncedCallback();
    debouncedCallback();
    debouncedCallback();

    await new Promise(resolve => setTimeout(resolve, timeout * 2));
    expect(callback).toHaveBeenCalledTimes(1);
  });

  it('should pass all provided arguments to the callback function', async () => {
    const args = [25, 'myArg', false];

    debouncedCallback(...args);

    await new Promise(resolve => setTimeout(resolve, timeout * 2));
    expect(callback).toHaveBeenCalledWith(...args);
  });
});
