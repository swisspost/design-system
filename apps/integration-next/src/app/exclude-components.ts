import { Children, cloneElement, isValidElement, type ReactNode } from 'react';
import * as ServerComponents from '@swisspost/design-system-components-react/server';

// `PostDatePicker` renders `post-date-picker`
const tagByComponent = new Map<unknown, string>(
  Object.entries(ServerComponents).map(([name, component]) => [
    component,
    name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase(),
  ]),
);

/**
 * Removes every element of the excluded components, including their children, from an element tree.
 * Used by the hydration tests to find out which components cause hydration errors, one by one.
 */
export function pruneComponents(node: ReactNode, excluded: readonly string[]): ReactNode {
  if (excluded.length === 0) return node;

  const excludedTags = new Set(excluded);
  return prune(node);

  function prune(current: ReactNode): ReactNode {
    if (Array.isArray(current)) return current.map(prune);
    if (!isValidElement<{ children?: ReactNode }>(current)) return current;
    if (excludedTags.has(tagByComponent.get(current.type) ?? '')) return null;

    const { children } = current.props;
    if (children === undefined) return current;

    // `toArray` gives every child a key, so spreading them does not cause key warnings.
    return cloneElement(current, undefined, ...Children.toArray(children).map(prune));
  }
}
