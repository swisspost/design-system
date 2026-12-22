# post-accordion

<!-- Auto Generated Below -->


## Properties

| Property                    | Attribute       | Description                                                     | Type                         | Default     |
| --------------------------- | --------------- | --------------------------------------------------------------- | ---------------------------- | ----------- |
| `headingLevel` _(required)_ | `heading-level` | The hierarchical level of the headings for the accordion items. | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | `undefined` |
| `multiple`                  | `multiple`      | Whether multiple accordion items can be open at the same time.  | `boolean`                    | `false`     |


## Methods

### `collapseAll() => Promise<void>`

Collapses all accordion items.

#### Returns

Type: `Promise<void>`



### `expandAll() => Promise<void>`

Expands all accordion items.

If `multiple` is `false`, keeps the currently expanded accordion item open, or expands the
first one if there is none.

#### Returns

Type: `Promise<void>`



### `toggle(id: string, force?: boolean) => Promise<boolean>`

Toggles the accordion item with the given id from collapsed to expanded and vice versa.

If `force` is specified, the accordion item is forced to be expanded if it is set to `true`, or
collapsed if it is set to `false`.

#### Parameters

| Name    | Type      | Description                               |
| ------- | --------- | ----------------------------------------- |
| `id`    | `string`  | - The id of the accordion item to toggle. |
| `force` | `boolean` | - The next state of the accordion item.   |

#### Returns

Type: `Promise<boolean>`

The new state of the accordion item: `true` if it is expanded, `false` if it is
collapsed.


## Slots

| Slot | Description                                      |
| ---- | ------------------------------------------------ |
|      | Slot for placing post-accordion-item components. |


## Dependencies

### Used by

 - [post-footer](../post-footer)

### Graph
```mermaid
graph TD;
  post-footer --> post-accordion
  style post-accordion fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
