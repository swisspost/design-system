import { Build } from '@stencil/core';
import { prefersReducedMotion } from '@/utils/prefers-reduced-motion';

export const COLLAPSED_STYLES = { height: '0px', overflow: 'hidden' };

const options: KeyframeAnimationOptions = {
  duration: prefersReducedMotion() ? 0 : 350,
  easing: 'ease',
  fill: 'forwards',
};

function getHeight(element: HTMLElement): string {
  if (Build.isServer || typeof globalThis.getComputedStyle !== 'function')
    return `${element.scrollHeight}px`;

  return globalThis.getComputedStyle(element).height;
}

export function collapse(element: HTMLElement): Animation {
  const keyframes: Keyframe[] = [
    // Keep the overflow hidden as soon as the animation starts to prevent the
    // content from overflowing during the animation
    { height: getHeight(element), overflow: 'hidden' },
    COLLAPSED_STYLES,
  ];

  return element.animate(keyframes, options);
}

export function expand(element: HTMLElement): Animation {
  const keyframes: Keyframe[] = [
    { height: getHeight(element), overflow: 'hidden' },
    // Keep the overflow hidden until the final keyframe to prevent the content
    // from overflowing during the animation
    { height: `${element.scrollHeight}px`, overflow: 'hidden', offset: 1 },
    { height: 'auto', overflow: 'visible' },
  ];

  return element.animate(keyframes, options);
}
