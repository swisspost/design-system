# post-collapsible-trigger

<!-- Auto Generated Below -->


## Properties

| Property | Attribute | Description                                                                                                                           | Type     | Default     |
| -------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------- | -------- | ----------- |
| `for`    | `for`     | Link the trigger to a post-collapsible by its ID. If omitted, a post-collapsible nested directly inside this element is used instead. | `string` | `undefined` |


## Methods

### `update() => Promise<void>`

Update the "aria-controls" and "aria-expanded" attributes on the trigger button

#### Returns

Type: `Promise<void>`




## Slots

| Slot | Description                                                                        |
| ---- | ---------------------------------------------------------------------------------- |
|      | Slot for the focusable element that toggles the collapsible, usually a `<button>`. |


## Dependencies

### Used by

 - [post-accordion-item](../post-accordion-item)

### Graph
```mermaid
graph TD;
  post-accordion-item --> post-collapsible-trigger
  style post-collapsible-trigger fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
