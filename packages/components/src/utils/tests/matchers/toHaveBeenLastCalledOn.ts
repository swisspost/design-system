import type { MatcherState, Mock } from 'vitest';

expect.extend({
  toHaveBeenLastCalledOn(this: MatcherState, received: Mock, context: unknown) {
    const wasCalled = received.mock.calls.length > 0;
    const lastContext = received.mock.contexts.at(-1);

    const pass = wasCalled && Object.is(lastContext, context);

    return {
      pass,
      message: () =>
        `expected the mock ${pass ? 'not ' : ''}to have been last called on ${this.utils.printExpected(context)}, ` +
        (wasCalled
          ? `but it was last called on ${this.utils.printReceived(lastContext)}`
          : 'but it was never called'),
    };
  },
});

declare module 'vitest' {
  // Vitest requires matching generic names for module augmentation.
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  interface Assertion<R extends void | Promise<void> = void, T = unknown> {
    toHaveBeenLastCalledOn(context: unknown): R;
  }
}

export {};
