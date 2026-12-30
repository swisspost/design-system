# Naming Convention - Shadow Parts

## Context

Discussion: <https://github.com/swisspost/design-system/discussions/6703>

Consumers are able to style the internals of web components through CSS Shadow Parts (`::part()`) where we specified the parts. Generic part names like `button`, `menu` or `content` are short and can target several components at once. However, global styles for another part with the same name, for example from a third-party library, can unintentionally override Design System components.

The team voted on the options in a [poll](https://github.com/swisspost/design-system/discussions/6705).

## Decision

All part names must use the `post-` prefix, followed by the name of the component and, if needed, the element the part represents (e.g. `post-menu`, `post-tabs-content`, `post-accordion-button`).

The prefix is enforced by the [`stencil-component-part-naming`](../../packages/eslint/docs/rules/stencil-component-part-naming.md) ESLint rule.

## Consequences

- Global `::part()` styles from other libraries are unlikely to affect Design System components.
- Part names are longer, and one selector can no longer target generic parts across different components.
- Renaming an existing part is a breaking change.

## Example

```css
/* Bad: matches any part named "button" */
::part(button) {
  font-size: 20px;
}

/* Good: only matches the accordion button */
::part(post-accordion-button) {
  font-size: 20px;
}
```
