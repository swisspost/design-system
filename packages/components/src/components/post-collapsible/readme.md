# post-collapsible

<!-- Auto Generated Below -->


## Properties

| Property    | Attribute   | Description                           | Type      | Default |
| ----------- | ----------- | ------------------------------------- | --------- | ------- |
| `collapsed` | `collapsed` | Whether the collapsible is collapsed. | `boolean` | `false` |


## Events

| Event        | Description                                                                                                                                                                                                                                                                                          | Type                   |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------- |
| `postToggle` | Emitted just before the collapsible's state changes, either through the `toggle()` method or when the `collapsed` property is changed programmatically.  The payload is a boolean, that is set to `true` when the collapsible is about to be expanded, and `false` when it is about to be collapsed. | `CustomEvent<boolean>` |


## Methods

### `toggle(force?: boolean) => Promise<boolean>`

Toggles the collapsible's state from collapsed to expanded and vice versa.

If `force` is specified, the collapsible is forced to be expanded if it is set to `true`, or
collapsed if it is set to `false`.

#### Parameters

| Name    | Type      | Description                        |
| ------- | --------- | ---------------------------------- |
| `force` | `boolean` | the next state of the collapsible. |

#### Returns

Type: `Promise<boolean>`

the new state of the collapsible: `true` if it is expanded, `false` if it is
collapsed.


## Slots

| Slot | Description                                              |
| ---- | -------------------------------------------------------- |
|      | Slot for placing content within the collapsible element. |


## Dependencies

### Used by

 - [post-accordion-item](../post-accordion-item)

### Graph
```mermaid
graph TD;
  post-accordion-item --> post-collapsible
  style post-collapsible fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
