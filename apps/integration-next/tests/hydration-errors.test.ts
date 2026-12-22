import { describe, expect, it } from 'vitest';
import { findHydrationOffenders } from '../playwright/support/hydration-errors';

const message = (diff: string) =>
  `Hydration failed because the server rendered HTML didn't match the client.

- Invalid HTML tag nesting.

https://react.dev/link/hydration-mismatch

${diff}`;

describe('findHydrationOffenders', () => {
  it('blames the closest post component around every mismatch', () => {
    const { components, hasUnattributedChanges } = findHydrationOffenders(
      message(`  ...
    <post-header suppressHydrationWarning={true} ...>
      <post-side-navigation-trigger suppressHydrationWarning={true} ...>
        <button
-         aria-expanded="false"
        >
      ...
      <post-language-menu-item suppressHydrationWarning={true} ...>
        <LinkComponent>
+         <a href="/csr">
-         <button lang="de">
      <post-menu>
`),
    );

    expect(components).toEqual(['post-side-navigation-trigger', 'post-language-menu-item']);
    expect(hasUnattributedChanges).toBe(false);
  });

  it('blames a post component that only exists on one side', () => {
    const { components } = findHydrationOffenders(
      message(`    <post-header>
-     <post-logo>
+     <post-banner>
`),
    );

    expect(components).toEqual(['post-logo', 'post-banner']);
  });

  it('reports changes outside of any post component', () => {
    const { components, hasUnattributedChanges } = findHydrationOffenders(
      message(`    <Home>
      <div>
-       <span>
`),
    );

    expect(components).toEqual([]);
    expect(hasUnattributedChanges).toBe(true);
  });

  it('does not blame anything without a diff', () => {
    const { components, hasUnattributedChanges } = findHydrationOffenders('Hydration failed');

    expect(components).toEqual([]);
    expect(hasUnattributedChanges).toBe(true);
  });
});
