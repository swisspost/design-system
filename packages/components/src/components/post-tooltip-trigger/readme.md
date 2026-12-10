# post-tooltip-trigger

<!-- Auto Generated Below -->


## Properties

| Property | Attribute | Description                                                                                                                                 | Type     | Default     |
| -------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------- | -------- | ----------- |
| `delay`  | `delay`   | Delay (in milliseconds) before the tooltip is shown.                                                                                        | `number` | `0`         |
| `for`    | `for`     | ID of the tooltip element that this trigger is linked to. Not needed if the `<post-tooltip>` is placed inside the `<post-tooltip-trigger>`. | `string` | `undefined` |


## Slots

| Slot        | Description                                                                                                                                                                                            |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `"default"` | Content to trigger the tooltip. Can contain any focusable element or will be made focusable automatically. A `<post-tooltip>` can also be placed here, in which case the `for` property is not needed. |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
