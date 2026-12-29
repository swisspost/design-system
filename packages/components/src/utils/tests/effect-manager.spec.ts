import type { Mock, MockInstance } from 'vitest';
import './matchers/toHaveBeenLastCalledOn';

import { EffectManager } from '@/utils/effect-manager';
import { useBrowser, useServer } from '@/utils/tests/helpers/stencil-build';
import { mockAnimationFrame } from '@/utils/tests/mocks/animation-frame';
import { MockResizeObserver, mockResizeObserver } from '@/utils/tests/mocks/resize-observer';
import { MockMutationObserver, mockMutationObserver } from '@/utils/tests/mocks/mutation-observer';

type MockObserver = MockResizeObserver | MockMutationObserver;
type MockObserverRecord = ResizeObserverEntry & MutationRecord;
type MockObserverOptions = ResizeObserverOptions & MutationObserverInit;

class Context {}

const OBSERVERS = [
  {
    api: 'ResizeObserver',
    method: 'createResizeObserver',
    Mock: MockResizeObserver,
    mock: mockResizeObserver,
  },
  {
    api: 'MutationObserver',
    method: 'createMutationObserver',
    Mock: MockMutationObserver,
    mock: mockMutationObserver,
  },
] as const;

function throwError(): never {
  throw new Error('Callback failed.');
}

describe('EffectManager', () => {
  let context: Context;
  let manager: EffectManager<Context>;
  let callback: Mock;

  beforeEach(() => {
    vi.useFakeTimers();

    context = new Context();
    manager = new EffectManager(context);
    callback = vi.fn();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
    useBrowser();
  });

  describe('browser environment', () => {
    beforeEach(() => {
      useBrowser();
    });

    describe('addEventListener', () => {
      let target: HTMLElement;

      beforeEach(() => {
        target = document.createElement('div');
      });

      it('should call the callback every time the event is dispatched', () => {
        manager.addEventListener(target, 'click', callback);

        for (let i = 1; i <= 3; i++) {
          const event = new Event('click');
          target.dispatchEvent(event);

          expect(callback).toHaveBeenCalledTimes(i);
          expect(callback).toHaveBeenLastCalledWith(event);
          expect(callback).toHaveBeenLastCalledOn(context);
          expect(manager.effectCount).toBe(1);
        }
      });

      it('should call the callback only once when the `once` option is set', () => {
        const event = new Event('click');

        manager.addEventListener(target, 'click', callback, { once: true });
        target.dispatchEvent(event);
        target.dispatchEvent(new Event('click'));

        expect(callback).toHaveBeenCalledTimes(1);
        expect(callback).toHaveBeenLastCalledWith(event);
        expect(manager.effectCount).toBe(0);
      });

      it.each([
        { given: 'nothing', options: undefined, expected: {} },
        { given: 'a boolean', options: true, expected: { capture: true } },
        {
          given: 'an object',
          options: { capture: true, passive: true, once: true },
          expected: { capture: true, passive: true },
        },
      ])('should forward the native options when given $given', ({ options, expected }) => {
        const addSpy = vi.spyOn(target, 'addEventListener');
        const removeSpy = vi.spyOn(target, 'removeEventListener');

        manager.addEventListener(target, 'click', callback, options).dispose();

        expect(addSpy).toHaveBeenLastCalledWith('click', expect.any(Function), expected);
        expect(removeSpy).toHaveBeenLastCalledWith('click', addSpy.mock.calls[0][1], expected);
      });

      it('should remove the listener when disposed', () => {
        manager.addEventListener(target, 'click', callback).dispose();
        target.dispatchEvent(new Event('click'));

        expect(callback).not.toHaveBeenCalled();
        expect(manager.effectCount).toBe(0);
      });

      it('should do nothing when disposed after completion', () => {
        const removeSpy = vi.spyOn(target, 'removeEventListener');
        const effect = manager.addEventListener(target, 'click', callback, { once: true });

        target.dispatchEvent(new Event('click'));
        effect.dispose();

        expect(removeSpy).toHaveBeenCalledTimes(1);
        expect(manager.effectCount).toBe(0);
      });

      it('should remove a `once` listener even when the callback throws', () => {
        callback.mockImplementation(throwError);
        // Like browsers, jsdom reports listener exceptions instead of throwing them from dispatch.
        const onError = vi.fn((event: ErrorEvent) => event.preventDefault());
        globalThis.addEventListener('error', onError);

        manager.addEventListener(target, 'click', callback, { once: true });
        target.dispatchEvent(new Event('click'));
        target.dispatchEvent(new Event('click'));
        globalThis.removeEventListener('error', onError);

        expect(callback).toHaveBeenCalledTimes(1);
        expect(onError).toHaveBeenCalledTimes(1);
        expect(manager.effectCount).toBe(0);
      });
    });

    describe('setTimeout', () => {
      it('should call the callback once after the delay', () => {
        manager.setTimeout(callback, 2);
        vi.advanceTimersByTime(1);

        expect(callback).not.toHaveBeenCalled();
        expect(manager.effectCount).toBe(1);

        vi.advanceTimersByTime(3);

        expect(callback).toHaveBeenCalledTimes(1);
        expect(callback).toHaveBeenLastCalledWith();
        expect(callback).toHaveBeenLastCalledOn(context);
        expect(manager.effectCount).toBe(0);
      });

      it('should clear the timeout when disposed', () => {
        manager.setTimeout(callback, 2).dispose();
        vi.advanceTimersByTime(2);

        expect(callback).not.toHaveBeenCalled();
        expect(manager.effectCount).toBe(0);
      });

      it('should do nothing when disposed after completion', () => {
        const clearSpy = vi.spyOn(globalThis, 'clearTimeout');
        const effect = manager.setTimeout(callback, 2);

        vi.advanceTimersByTime(2);
        effect.dispose();

        expect(clearSpy).not.toHaveBeenCalled();
        expect(manager.effectCount).toBe(0);
      });

      it('should stop tracking the timeout even when the callback throws', () => {
        callback.mockImplementation(throwError);

        manager.setTimeout(callback, 2);

        expect(() => vi.advanceTimersByTime(2)).toThrow('Callback failed.');
        expect(manager.effectCount).toBe(0);
      });
    });

    describe('setInterval', () => {
      it('should call the callback repeatedly at the interval', () => {
        manager.setInterval(callback, 2);

        for (let i = 1; i <= 3; i++) {
          vi.advanceTimersByTime(1);

          expect(callback).toHaveBeenCalledTimes(i - 1);

          vi.advanceTimersByTime(1);

          expect(callback).toHaveBeenCalledTimes(i);
          expect(callback).toHaveBeenLastCalledWith();
          expect(callback).toHaveBeenLastCalledOn(context);
          expect(manager.effectCount).toBe(1);
        }
      });

      it('should clear the interval when disposed', () => {
        const effect = manager.setInterval(callback, 2);

        vi.advanceTimersByTime(2);
        effect.dispose();
        vi.advanceTimersByTime(4);

        expect(callback).toHaveBeenCalledTimes(1);
        expect(manager.effectCount).toBe(0);
      });
    });

    describe('requestAnimationFrame', () => {
      beforeEach(() => {
        mockAnimationFrame();
      });

      it('should call the callback once on the next frame', () => {
        manager.requestAnimationFrame(callback);

        expect(callback).not.toHaveBeenCalled();
        expect(manager.effectCount).toBe(1);

        vi.runAllTimers();

        expect(callback).toHaveBeenCalledTimes(1);
        expect(callback).toHaveBeenLastCalledWith(expect.any(Number));
        expect(callback).toHaveBeenLastCalledOn(context);
        expect(manager.effectCount).toBe(0);
      });

      it('should cancel the frame request when disposed', () => {
        manager.requestAnimationFrame(callback).dispose();
        vi.runAllTimers();

        expect(callback).not.toHaveBeenCalled();
        expect(manager.effectCount).toBe(0);
      });

      it('should do nothing when disposed after completion', () => {
        const effect = manager.requestAnimationFrame(callback);

        vi.runAllTimers();
        effect.dispose();

        expect(globalThis.cancelAnimationFrame).not.toHaveBeenCalled();
        expect(manager.effectCount).toBe(0);
      });

      it('should stop tracking the frame request even when the callback throws', () => {
        callback.mockImplementation(throwError);

        manager.requestAnimationFrame(callback);

        expect(() => vi.runAllTimers()).toThrow('Callback failed.');
        expect(manager.effectCount).toBe(0);
      });
    });

    describe('debounce', () => {
      it('should call the callback once with the latest arguments after the delay since the last call', () => {
        const debounced = manager.debounce(callback, 2);

        for (let i = 1; i <= 3; i++) {
          debounced(i);
          vi.advanceTimersByTime(1);

          expect(callback).not.toHaveBeenCalled();
          expect(manager.effectCount).toBe(1);
        }

        vi.advanceTimersByTime(3);

        expect(callback).toHaveBeenCalledTimes(1);
        expect(callback).toHaveBeenLastCalledWith(3);
        expect(callback).toHaveBeenLastCalledOn(context);
        expect(manager.effectCount).toBe(0);
      });

      it('should call the callback again when called after the delay has elapsed', () => {
        const debounced = manager.debounce(callback, 2);

        debounced(1);
        vi.advanceTimersByTime(2);
        debounced(2);

        expect(manager.effectCount).toBe(1);

        vi.advanceTimersByTime(2);

        expect(callback).toHaveBeenCalledTimes(2);
        expect(callback).toHaveBeenLastCalledWith(2);
        expect(manager.effectCount).toBe(0);
      });

      it('should track a call made from within the callback', () => {
        const debounced = manager.debounce((n: number) => {
          callback(n);
          if (n === 1) debounced(2);
        }, 2);

        debounced(1);
        vi.advanceTimersByTime(2);

        expect(callback).toHaveBeenCalledTimes(1);
        expect(manager.effectCount).toBe(1);

        debounced.cancel();
        vi.advanceTimersByTime(2);

        expect(callback).toHaveBeenCalledTimes(1);
        expect(manager.effectCount).toBe(0);
      });

      it('should cancel the pending call when cancelled', () => {
        const debounced = manager.debounce(callback, 2);

        debounced(1);
        debounced.cancel();
        vi.advanceTimersByTime(2);

        expect(callback).not.toHaveBeenCalled();
        expect(manager.effectCount).toBe(0);
      });

      it('should do nothing when cancelled after completion', () => {
        const clearSpy = vi.spyOn(globalThis, 'clearTimeout');
        const debounced = manager.debounce(callback, 2);

        debounced(1);
        vi.advanceTimersByTime(2);
        debounced.cancel();

        expect(clearSpy).not.toHaveBeenCalled();
        expect(manager.effectCount).toBe(0);
      });

      it('should stop tracking the pending call even when the callback throws', () => {
        callback.mockImplementation(throwError);

        manager.debounce(callback, 2)(1);

        expect(() => vi.advanceTimersByTime(2)).toThrow('Callback failed.');
        expect(manager.effectCount).toBe(0);
      });
    });

    describe('throttle', () => {
      it('should call the callback immediately, then with the latest arguments at the end of the interval', () => {
        const throttled = manager.throttle(callback, 2);

        throttled(1);

        expect(callback).toHaveBeenCalledTimes(1);
        expect(callback).toHaveBeenLastCalledWith(1);
        expect(callback).toHaveBeenLastCalledOn(context);
        expect(manager.effectCount).toBe(1);

        throttled(2);
        vi.advanceTimersByTime(1);
        throttled(3);

        expect(callback).toHaveBeenCalledTimes(1);

        vi.advanceTimersByTime(1);

        expect(callback).toHaveBeenCalledTimes(2);
        expect(callback).toHaveBeenLastCalledWith(3);
        expect(callback).toHaveBeenLastCalledOn(context);

        // The trailing call starts a new interval, which ends without a call if not called again.
        expect(manager.effectCount).toBe(1);

        vi.advanceTimersByTime(2);

        expect(callback).toHaveBeenCalledTimes(2);
        expect(manager.effectCount).toBe(0);
      });

      it('should call the callback immediately again when called after the interval has elapsed', () => {
        const throttled = manager.throttle(callback, 2);

        throttled(1);
        vi.advanceTimersByTime(2);

        expect(manager.effectCount).toBe(0);

        throttled(2);

        expect(callback).toHaveBeenCalledTimes(2);
        expect(callback).toHaveBeenLastCalledWith(2);
        expect(manager.effectCount).toBe(1);
      });

      it('should only call the callback at the end of the interval when `leading` is disabled', () => {
        const throttled = manager.throttle(callback, 2, { leading: false });

        throttled(1);
        vi.advanceTimersByTime(1);
        throttled(2);

        expect(callback).not.toHaveBeenCalled();
        expect(manager.effectCount).toBe(1);

        vi.advanceTimersByTime(1);

        expect(callback).toHaveBeenCalledTimes(1);
        expect(callback).toHaveBeenLastCalledWith(2);
        expect(manager.effectCount).toBe(1);

        vi.advanceTimersByTime(2);

        expect(callback).toHaveBeenCalledTimes(1);
        expect(manager.effectCount).toBe(0);
      });

      it('should ignore calls during the interval when `trailing` is disabled', () => {
        const throttled = manager.throttle(callback, 2, { trailing: false });

        throttled(1);
        vi.advanceTimersByTime(1);
        throttled(2);
        vi.advanceTimersByTime(1);

        expect(callback).toHaveBeenCalledTimes(1);
        expect(callback).toHaveBeenLastCalledWith(1);
        expect(manager.effectCount).toBe(0);
      });

      it('should cancel the pending call and reset the interval when cancelled', () => {
        const throttled = manager.throttle(callback, 2);

        throttled(1);
        throttled(2);
        throttled.cancel();
        vi.advanceTimersByTime(2);

        expect(callback).toHaveBeenCalledTimes(1);
        expect(manager.effectCount).toBe(0);

        throttled(3);

        expect(callback).toHaveBeenCalledTimes(2);
        expect(callback).toHaveBeenLastCalledWith(3);
        expect(manager.effectCount).toBe(1);
      });

      it('should reset the interval when cancelled without a pending call', () => {
        const throttled = manager.throttle(callback, 2, { trailing: false });

        throttled(1);
        throttled.cancel();

        expect(manager.effectCount).toBe(0);

        throttled(2);

        expect(callback).toHaveBeenCalledTimes(2);
        expect(callback).toHaveBeenLastCalledWith(2);
        expect(manager.effectCount).toBe(1);
      });

      it('should do nothing when cancelled after completion', () => {
        const clearSpy = vi.spyOn(globalThis, 'clearTimeout');
        const throttled = manager.throttle(callback, 2);

        throttled(1);
        vi.advanceTimersByTime(2);
        throttled.cancel();

        expect(clearSpy).not.toHaveBeenCalled();
        expect(manager.effectCount).toBe(0);
      });
    });

    describe.each(OBSERVERS)('$method', ({ method, Mock, mock }) => {
      let observeSpy: MockInstance<MockObserver['observe']>;
      let disconnectSpy: MockInstance<MockObserver['disconnect']>;
      let observer: MockObserver;

      beforeEach(() => {
        mock();

        // Spy on the prototype, as the manager replaces the methods of the instance.
        observeSpy = vi.spyOn(Mock.prototype, 'observe');
        disconnectSpy = vi.spyOn(Mock.prototype, 'disconnect');
        observer = manager[method](callback) as MockObserver;
      });

      it('should call the callback with the native arguments when triggered', () => {
        const records = [{ target: document.body }] as unknown as MockObserverRecord[];

        observer.observe(document.body);
        observer.trigger(records);

        expect(callback).toHaveBeenCalledTimes(1);
        expect(callback).toHaveBeenLastCalledWith(records, observer);
        expect(callback).toHaveBeenLastCalledOn(context);
      });

      it('should start tracking the observer once it observes a target', () => {
        const options = { box: 'border-box', childList: true } as MockObserverOptions;

        expect(manager.effectCount).toBe(0);

        for (let i = 1; i <= 2; i++) {
          const target = document.createElement('div');
          observer.observe(target, options);

          expect(observeSpy).toHaveBeenCalledTimes(i);
          expect(observeSpy).toHaveBeenLastCalledWith(target, options);
          expect(manager.effectCount).toBe(1);
        }
      });

      it('should disconnect the native observer when disconnected', () => {
        observer.observe(document.body);
        observer.disconnect();

        expect(disconnectSpy).toHaveBeenCalledTimes(1);
        expect(manager.effectCount).toBe(0);
      });

      it('should disconnect the native observer when disconnected before observing', () => {
        observer.disconnect();

        expect(disconnectSpy).toHaveBeenCalledTimes(1);
        expect(manager.effectCount).toBe(0);
      });

      it('should track the observer again when observing after being disconnected', () => {
        observer.observe(document.body);
        observer.disconnect();
        observer.observe(document.body);

        expect(observeSpy).toHaveBeenCalledTimes(2);
        expect(manager.effectCount).toBe(1);
      });
    });

    describe('disconnect', () => {
      it('should tear down all tracked effects', () => {
        mockAnimationFrame();
        mockResizeObserver();
        mockMutationObserver();

        const target = document.createElement('div');
        const resizeDisconnectSpy = vi.spyOn(MockResizeObserver.prototype, 'disconnect');
        const mutationDisconnectSpy = vi.spyOn(MockMutationObserver.prototype, 'disconnect');

        manager.addEventListener(target, 'click', callback);
        manager.setTimeout(callback, 2);
        manager.setInterval(callback, 2);
        manager.requestAnimationFrame(callback);
        manager.debounce(callback, 2)();
        manager.throttle(callback, 2, { leading: false })();
        manager.createResizeObserver(callback).observe(target);
        manager.createMutationObserver(callback).observe(target);

        expect(manager.effectCount).toBe(8);

        manager.disconnect();
        target.dispatchEvent(new Event('click'));
        vi.runAllTimers();

        expect(callback).not.toHaveBeenCalled();
        expect(resizeDisconnectSpy).toHaveBeenCalledTimes(1);
        expect(mutationDisconnectSpy).toHaveBeenCalledTimes(1);
        expect(manager.effectCount).toBe(0);
      });

      it('should tear down all tracked effects and throw an aggregate error when teardowns fail', () => {
        const errors = [new Error('first'), new Error('second')];
        const target = document.createElement('div');

        for (const error of errors) {
          const failingTarget = document.createElement('div');

          vi.spyOn(failingTarget, 'removeEventListener').mockImplementation(() => {
            throw error;
          });
          manager.addEventListener(failingTarget, 'click', vi.fn());
        }

        manager.addEventListener(target, 'click', callback);

        expect(() => manager.disconnect()).toThrow(
          expect.objectContaining({ name: 'AggregateError', errors }),
        );

        target.dispatchEvent(new Event('click'));

        expect(callback).not.toHaveBeenCalled();
        expect(manager.effectCount).toBe(0);
      });

      it('should not tear down effects tracked during teardown', () => {
        const target = document.createElement('div');

        vi.spyOn(target, 'removeEventListener').mockImplementation(() => {
          manager.setTimeout(callback, 2);
        });

        manager.addEventListener(target, 'click', vi.fn());
        manager.disconnect();

        expect(manager.effectCount).toBe(1);

        vi.advanceTimersByTime(2);

        expect(callback).toHaveBeenCalledTimes(1);
        expect(manager.effectCount).toBe(0);
      });

      it('should keep the manager usable after being disconnected', () => {
        manager.setTimeout(vi.fn(), 2);
        manager.disconnect();
        manager.setTimeout(callback, 2);

        expect(manager.effectCount).toBe(1);

        vi.advanceTimersByTime(2);

        expect(callback).toHaveBeenCalledTimes(1);
        expect(manager.effectCount).toBe(0);
      });
    });

    describe('unavailable APIs', () => {
      it('should return an inert handle from requestAnimationFrame', () => {
        // Assign directly because the function may be undefined in this test environment.
        const nativeRequestAnimationFrame = globalThis.requestAnimationFrame;

        globalThis.requestAnimationFrame = undefined as never;

        try {
          const effect = manager.requestAnimationFrame(callback);

          expect(manager.effectCount).toBe(0);

          vi.runAllTimers();
          effect.dispose();

          expect(callback).not.toHaveBeenCalled();
        } finally {
          globalThis.requestAnimationFrame = nativeRequestAnimationFrame;
        }
      });

      it.each(OBSERVERS)('should return an inert observer from $method', ({ api, method }) => {
        vi.stubGlobal(api, void 0);

        const observer = manager[method](callback);

        observer.observe(document.body);

        expect(manager.effectCount).toBe(0);

        observer.disconnect();
      });
    });
  });

  describe('server environment', () => {
    beforeEach(() => {
      useServer();
    });

    it('should not add a native event listener with addEventListener', () => {
      const target = document.createElement('div');
      const addSpy = vi.spyOn(target, 'addEventListener');

      manager.addEventListener(target, 'click', callback).dispose();

      expect(addSpy).not.toHaveBeenCalled();
      expect(manager.effectCount).toBe(0);
    });

    it.each(['setTimeout', 'setInterval'] as const)(
      'should not schedule a native timer with %s',
      method => {
        const nativeSpy = vi.spyOn(globalThis, method);

        manager[method](callback, 2).dispose();

        expect(nativeSpy).not.toHaveBeenCalled();
        expect(manager.effectCount).toBe(0);
      },
    );

    it('should not request a native animation frame with requestAnimationFrame', () => {
      mockAnimationFrame();

      manager.requestAnimationFrame(callback).dispose();

      expect(globalThis.requestAnimationFrame).not.toHaveBeenCalled();
      expect(manager.effectCount).toBe(0);
    });

    it.each(['debounce', 'throttle'] as const)(
      'should not schedule a native timer with %s',
      method => {
        const nativeSpy = vi.spyOn(globalThis, 'setTimeout');
        const rateLimited = manager[method](callback, 2);

        rateLimited();
        rateLimited.cancel();

        expect(nativeSpy).not.toHaveBeenCalled();
        expect(callback).not.toHaveBeenCalled();
        expect(manager.effectCount).toBe(0);
      },
    );

    it.each(['debounce', 'throttle'] as const)(
      'should return a distinct inert function on every call with %s',
      method => {
        const first = manager[method](callback, 2);
        const second = manager[method](callback, 2);

        expect(first).not.toBe(second);
        expect(first.cancel).toBeInstanceOf(Function);
      },
    );

    it.each(OBSERVERS)('should not create a native $api with $method', ({ api, method, mock }) => {
      mock();

      const nativeSpy = vi.spyOn(globalThis, api);
      const observer = manager[method](callback);

      observer.observe(document.body);
      observer.disconnect();

      expect(nativeSpy).not.toHaveBeenCalled();
      expect(manager.effectCount).toBe(0);
    });
  });
});
