import { Build } from '@stencil/core';

export function prefersReducedMotion(): boolean {
  if (Build.isServer || typeof globalThis.matchMedia !== 'function') return true;

  return globalThis.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
