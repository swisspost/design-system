import { repeatOnLongPress } from '../repeat-on-long-press';

describe('repeatOnLongPress', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('calls the callback immediately', () => {
    const callback = vi.fn();

    repeatOnLongPress(callback);

    expect(callback).toHaveBeenCalledTimes(1);
  });

  it('starts repeating after the default delay, at the default interval', () => {
    const callback = vi.fn();

    repeatOnLongPress(callback);

    expect(callback).toHaveBeenCalledTimes(1);

    vi.advanceTimersByTime(299);
    expect(callback).toHaveBeenCalledTimes(1);

    vi.advanceTimersByTime(1);
    expect(callback).toHaveBeenCalledTimes(1);

    vi.advanceTimersByTime(100);
    expect(callback).toHaveBeenCalledTimes(2);

    vi.advanceTimersByTime(3 * 100);
    expect(callback).toHaveBeenCalledTimes(5);
  });

  it('uses custom delayMs and intervalMs when provided', () => {
    const callback = vi.fn();

    repeatOnLongPress(callback, { delayMs: 500, intervalMs: 200 });

    expect(callback).toHaveBeenCalledTimes(1);

    vi.advanceTimersByTime(499);
    expect(callback).toHaveBeenCalledTimes(1);

    vi.advanceTimersByTime(1);
    expect(callback).toHaveBeenCalledTimes(1);

    vi.advanceTimersByTime(200);
    expect(callback).toHaveBeenCalledTimes(2);

    vi.advanceTimersByTime(2 * 200);
    expect(callback).toHaveBeenCalledTimes(4);
  });

  it('stops repeating on pointerup', () => {
    const callback = vi.fn();

    repeatOnLongPress(callback, { delayMs: 300, intervalMs: 100 });

    expect(callback).toHaveBeenCalledTimes(1);

    vi.advanceTimersByTime(300 + 100);
    expect(callback).toHaveBeenCalledTimes(2);

    globalThis.dispatchEvent(new Event('pointerup'));

    vi.advanceTimersByTime(1000);
    expect(callback).toHaveBeenCalledTimes(2);
  });

  it('registers pointer event listeners on window', () => {
    const addEventListenerSpy = vi.spyOn(globalThis, 'addEventListener');

    const callback = vi.fn();
    repeatOnLongPress(callback);

    expect(addEventListenerSpy).toHaveBeenCalledWith('pointerup', expect.any(Function));
    expect(addEventListenerSpy).toHaveBeenCalledWith('pointercancel', expect.any(Function));
    expect(addEventListenerSpy).toHaveBeenCalledWith('pointerleave', expect.any(Function));
  });

  it('removes pointer listeners and stops repeating on pointerup', () => {
    const removeEventListenerSpy = vi.spyOn(globalThis, 'removeEventListener');

    const callback = vi.fn();

    repeatOnLongPress(callback, { delayMs: 200, intervalMs: 100 });

    expect(callback).toHaveBeenCalledTimes(1);

    vi.advanceTimersByTime(200 + 100);
    expect(callback).toHaveBeenCalledTimes(2);

    globalThis.dispatchEvent(new Event('pointerup'));

    vi.advanceTimersByTime(1000);
    expect(callback).toHaveBeenCalledTimes(2);

    expect(removeEventListenerSpy).toHaveBeenCalledWith('pointerup', expect.any(Function));
    expect(removeEventListenerSpy).toHaveBeenCalledWith('pointercancel', expect.any(Function));
    expect(removeEventListenerSpy).toHaveBeenCalledWith('pointerleave', expect.any(Function));
  });

  it('also stops repeating on pointercancel and pointerleave', () => {
    const callback = vi.fn();

    repeatOnLongPress(callback, { delayMs: 50, intervalMs: 50 });

    expect(callback).toHaveBeenCalledTimes(1);

    vi.advanceTimersByTime(50 + 50);
    expect(callback).toHaveBeenCalledTimes(2);

    globalThis.dispatchEvent(new Event('pointercancel'));

    vi.advanceTimersByTime(500);
    expect(callback).toHaveBeenCalledTimes(2);

    vi.clearAllTimers();
    const callback2 = vi.fn();
    repeatOnLongPress(callback2, { delayMs: 50, intervalMs: 50 });

    expect(callback2).toHaveBeenCalledTimes(1);
    vi.advanceTimersByTime(50 + 50);
    expect(callback2).toHaveBeenCalledTimes(2);

    globalThis.dispatchEvent(new Event('pointerleave'));
    vi.advanceTimersByTime(500);
    expect(callback2).toHaveBeenCalledTimes(2);
  });
});
