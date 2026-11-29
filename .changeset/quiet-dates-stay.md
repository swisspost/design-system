---
'@swisspost/design-system-components': patch
---

Fixed `post-date-picker` moving focus when its value is set on page load or from code. Focus no longer moves to the calendar toggle button or, in the inline date picker, into the calendar grid. Setting the value from code also no longer dispatches `input` and `change` events, matching native inputs.
