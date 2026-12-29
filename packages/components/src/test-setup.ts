import { vi } from 'vitest';

vi.mock('@stencil/core', async importOriginal => {
  const actual = await importOriginal<typeof import('@stencil/core')>();
  const fallbackHosts = new WeakMap<object, HTMLElement>();

  return {
    ...actual,
    // Only use `host` when it is a plain value: a component's `@Element() host` is a getter that
    // calls `getElement` itself, which would recurse forever.
    getElement: (ref: object) => {
      const own = Object.getOwnPropertyDescriptor(ref, 'host');
      if (own && 'value' in own && own.value) return own.value as HTMLElement;

      if (!fallbackHosts.has(ref)) fallbackHosts.set(ref, document.createElement('post-test'));
      return fallbackHosts.get(ref);
    },
  };
});
