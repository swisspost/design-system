# post-accordion-item

<!-- Auto Generated Below -->


## Properties

| Property    | Attribute   | Description                              | Type      | Default |
| ----------- | ----------- | ---------------------------------------- | --------- | ------- |
| `collapsed` | `collapsed` | Whether the accordion item is collapsed. | `boolean` | `false` |


## Methods

### `toggle(force?: boolean) => Promise<boolean>`

Toggles the accordion item's state from collapsed to expanded and vice versa.

If `force` is specified, the accordion item is forced to be expanded if it is set to `true`, or
collapsed if it is set to `false`.

#### Parameters

| Name    | Type      | Description                             |
| ------- | --------- | --------------------------------------- |
| `force` | `boolean` | - The next state of the accordion item. |

#### Returns

Type: `Promise<boolean>`

The new state of the accordion item: `true` if it is expanded, `false` if it is
collapsed.


## Slots

| Slot       | Description                                                                 |
| ---------- | --------------------------------------------------------------------------- |
|            | Slot for placing content within the accordion item's body.                  |
| `"header"` | Slot for placing custom content within the accordion item's header.         |
| `"logo"`   | Slot for placing a logo in the accordion item’s header, before the content. |


## Shadow Parts

| Part                      | Description                                                                      |
| ------------------------- | -------------------------------------------------------------------------------- |
| `"post-accordion-body"`   | The element that holds the accordion item's content.                             |
| `"post-accordion-button"` | The element that toggles the accordion item (header button).                     |
| `"post-accordion-icon"`   | The chevron icon indicating whether the accordion item is expanded or collapsed. |


## Dependencies

### Used by

 - [post-footer](../post-footer)

### Depends on

- [post-collapsible-trigger](../post-collapsible-trigger)
- [post-icon](../post-icon)
- [post-collapsible](../post-collapsible)

### Graph
```mermaid
graph TD;
  post-accordion-item --> post-collapsible-trigger
  post-accordion-item --> post-icon
  post-accordion-item --> post-collapsible
  post-footer --> post-accordion-item
  style post-accordion-item fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
