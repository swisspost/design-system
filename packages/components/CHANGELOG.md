# @swisspost/design-system-components

## 10.13.0

### Minor Changes

- Added a `force` parameter to the `toggle()` method of the `post-accordion` to explicitly expand or collapse a specific `post-accordion-item`. The method now also resolves with the new state of the item: `true` if it is expanded, `false` if it is collapsed. (by [@yomonom](https://github.com/yomonom) and [@Copilot](https://github.com/Copilot) with [#9118](https://github.com/swisspost/design-system/pull/9118))

- Added the option to cancel the `postChange` event of the `post-language-menu-item`, on the item itself or on the `post-language-menu`, to prevent a language change and the link navigation. The language can now be updated by setting the `active` property on the relevant `post-language-menu-item`. (by [@myrtasakellariou](https://github.com/myrtasakellariou) and [@alionazherdetska](https://github.com/alionazherdetska) with [#8957](https://github.com/swisspost/design-system/pull/8957))

- Changed the `post-collapsible` to reflect its `collapsed` property as an attribute, so that the `collapsed` attribute always matches the current state of the collapsible. (by [@yomonom](https://github.com/yomonom) and [@Copilot](https://github.com/Copilot) with [#9118](https://github.com/swisspost/design-system/pull/9118))

### Patch Changes

- Fixed the `post-accordion-item` chevron icon not respecting the `prefers-reduced-motion` setting. When set, the chevron now rotates without animation. (by [@yomonom](https://github.com/yomonom) and [@Copilot](https://github.com/Copilot) with [#9118](https://github.com/swisspost/design-system/pull/9118))

- Fixed the `post-collapsible` not reliably showing or hiding its content, nor updating its triggers, when its `collapsed` property is changed programmatically. (by [@yomonom](https://github.com/yomonom) and [@Copilot](https://github.com/Copilot) with [#9118](https://github.com/swisspost/design-system/pull/9118))

- Fixed the `post-collapsible` clipping its overflowing content until it has been toggled for the first time. (by [@yomonom](https://github.com/yomonom) and [@Copilot](https://github.com/Copilot) with [#9118](https://github.com/swisspost/design-system/pull/9118))

- Fixed the `post-collapsible` not respecting the `prefers-reduced-motion` setting. When set, the collapsible now expands and collapses without animation. (by [@yomonom](https://github.com/yomonom) and [@Copilot](https://github.com/Copilot) with [#9118](https://github.com/swisspost/design-system/pull/9118))

- Fixed the `post-collapsible-trigger` only updating its `aria-expanded` attribute once the animation of its collapsible has finished, so assistive technologies now announce the new state as soon as the trigger is activated. (by [@yomonom](https://github.com/yomonom) and [@Copilot](https://github.com/Copilot) with [#9118](https://github.com/swisspost/design-system/pull/9118))

- Fixed the `post-collapsible` not hiding its content while collapsing in Firefox. (by [@yomonom](https://github.com/yomonom) and [@Copilot](https://github.com/Copilot) with [#9118](https://github.com/swisspost/design-system/pull/9118))

- Enabled screen readers to announce the step labels of the `post-stepper` component on mobile. (by [@myrtasakellariou](https://github.com/myrtasakellariou) with [#9084](https://github.com/swisspost/design-system/pull/9084))

- Fixed `post-pagination` not re-measuring its available space when `page`, `pageSize` or `collectionSize` changed, so a stale number of visible pages could be shown until the next user interaction. (by [@AndrinAAF](https://github.com/AndrinAAF) with [#9150](https://github.com/swisspost/design-system/pull/9150))

- Fixed the step buttons of the `post-number-input` ignoring changes to the `min`, `max` and `disabled` attributes after the component is moved in the DOM. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#9285](https://github.com/swisspost/design-system/pull/9285))

- Fixed the `post-accordion` affecting the items of nested accordions, such as when collapsing them on load or when calling `expandAll()` and `collapseAll()`. (by [@yomonom](https://github.com/yomonom) and [@Copilot](https://github.com/Copilot) with [#9118](https://github.com/swisspost/design-system/pull/9118))

- Fixed the `post-accordion` without `multiple` keeping several items expanded when they are expanded in quick succession or through their `collapsed` property. (by [@yomonom](https://github.com/yomonom) and [@Copilot](https://github.com/Copilot) with [#9118](https://github.com/swisspost/design-system/pull/9118))

- Fixed the collapsed items of a server-side rendered `post-accordion` without `multiple` remaining reachable by keyboard and screen readers until the components are hydrated in the browser. (by [@yomonom](https://github.com/yomonom) and [@Copilot](https://github.com/Copilot) with [#9118](https://github.com/swisspost/design-system/pull/9118))

- Fixed `post-accordion-item` rendering a random id on the server, which made the server-side rendered (SSR) HTML differ on every render. The internal id is now static. (by [@oliverschuerch](https://github.com/oliverschuerch) and [@Copilot](https://github.com/Copilot) with [#9083](https://github.com/swisspost/design-system/pull/9083))

- Fixed `post-autocomplete`, `post-listbox` and `post-listbox-option` rendering random ids on the server, which made the server-side rendered (SSR) HTML differ on every render.  
  `post-autocomplete` now derives the ids of the listbox and the label from the `id` of the input (e.g. `country-listbox`), or generates them in the browser if there is none. `post-listbox-option` no longer renders an id, `post-listbox` adds the id needed for `aria-activedescendant` when an option becomes active. (by [@oliverschuerch](https://github.com/oliverschuerch) and [@Copilot](https://github.com/Copilot) with [#9083](https://github.com/swisspost/design-system/pull/9083))

- Fixed `post-breadcrumbs` rendering a random id on the server, which made the server-side rendered (SSR) HTML differ on every render. The internal fallback id is now static. (by [@oliverschuerch](https://github.com/oliverschuerch) and [@Copilot](https://github.com/Copilot) with [#9083](https://github.com/swisspost/design-system/pull/9083))

- Fixed `post-collapsible-trigger` generating a random id for a nested `post-collapsible` on the server, which made the server-side rendered (SSR) HTML differ on every render. The id is now only generated in the browser. (by [@oliverschuerch](https://github.com/oliverschuerch) and [@Copilot](https://github.com/Copilot) with [#9083](https://github.com/swisspost/design-system/pull/9083))

- Fixed `post-date-picker` rendering a calendar based on the current date on the server, which made the server-side rendered (SSR) HTML differ on every render. The calendar is now only created in the browser. The inline variant renders a placeholder with the size of the calendar on the server and while it hydrates, so the layout does not shift or flash when the calendar appears. (by [@oliverschuerch](https://github.com/oliverschuerch) and [@Copilot](https://github.com/Copilot) with [#9083](https://github.com/swisspost/design-system/pull/9083))

- Fixed `post-language-menu` rendering random ids on the server, which made the server-side rendered (SSR) HTML differ on every render. The internal ids are now static. (by [@oliverschuerch](https://github.com/oliverschuerch) and [@Copilot](https://github.com/Copilot) with [#9083](https://github.com/swisspost/design-system/pull/9083))

- Fixed `post-pagination` rendering a random id on the server, which made the server-side rendered (SSR) HTML differ on every render. The unused id on the internal `nav` element was removed. (by [@oliverschuerch](https://github.com/oliverschuerch) and [@Copilot](https://github.com/Copilot) with [#9083](https://github.com/swisspost/design-system/pull/9083))

- Fixed `post-popover-trigger` generating a random id for a nested `post-popover` on the server, which made the server-side rendered (SSR) HTML differ on every render. The id is now only generated in the browser, so the server-side rendered HTML keeps the `aria-*` attributes of the trigger and uses the id of the popover if it has one. `role` and `tabindex` for triggers that are not focusable are set in the browser. (by [@oliverschuerch](https://github.com/oliverschuerch) and [@Copilot](https://github.com/Copilot) with [#9083](https://github.com/swisspost/design-system/pull/9083))

- Fixed `post-tabs`, `post-tab-item` and `post-tab-panel` rendering random ids and empty `aria-controls` / `aria-labelledby` values on the server, which made the server-side rendered (SSR) HTML differ on every render.  
  `post-tabs` now sets the ids and the ARIA links of its tabs and panels. Existing ids are kept, otherwise they are derived from the `id` of the `post-tabs` and the tab name (e.g. `my-tabs-tab-first`), or generated in the browser if there is none. `post-tab-item` and `post-tab-panel` no longer render an `id` themselves, so an `id` set by the consumer is no longer replaced.

  Behavior change: `post-tabs` now always sets `aria-controls` on the tabs and `aria-labelledby` on the panels. Values set by the consumer on these attributes are overwritten. (by [@oliverschuerch](https://github.com/oliverschuerch) and [@Copilot](https://github.com/Copilot) with [#9083](https://github.com/swisspost/design-system/pull/9083))

- Fixed the `post-collapsible` ending up in the wrong state when it is toggled again before its animation has finished. (by [@yomonom](https://github.com/yomonom) and [@Copilot](https://github.com/Copilot) with [#9118](https://github.com/swisspost/design-system/pull/9118))

- Limited rating star transitions to color changes. (by [@gfellerph](https://github.com/gfellerph) with [#9208](https://github.com/swisspost/design-system/pull/9208))
- Updated dependencies:
  - @swisspost/design-system-styles@10.13.0
  - @swisspost/design-system-icons@10.13.0

## 10.12.0

### Minor Changes

- Added the `post-klp-login-widget` component to simplify KLP session handling for applications. Existing `post-menu` implementations remain supported with 100% backwards compatibility. (by [@oliverschuerch](https://github.com/oliverschuerch) and [@Copilot](https://github.com/Copilot) with [#8801](https://github.com/swisspost/design-system/pull/8801))

### Patch Changes

- Fixed tree-shaking of the components in Angular applications. Apps that import single standalone components (e.g. `PostBanner`) no longer bundle every component of the design system. (by [@oliverschuerch](https://github.com/oliverschuerch) and [@Copilot](https://github.com/Copilot) with [#9085](https://github.com/swisspost/design-system/pull/9085))

- Fixed a bold text flash on header megadropdowns during server-side rendering. (by [@myrtasakellariou](https://github.com/myrtasakellariou) with [#9086](https://github.com/swisspost/design-system/pull/9086))

- Fixed `post-date-picker` moving focus when its value is set on page load or from code. Focus no longer moves to the calendar toggle button or, in the inline date picker, into the calendar grid. Setting the value from code also no longer dispatches `input` and `change` events, matching native inputs. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#8950](https://github.com/swisspost/design-system/pull/8950))

- Fixed the `post-popover-trigger` logging a "No post-popover found" console error when it is removed from the DOM after its linked popover. (by [@renovate](https://github.com/apps/renovate), [@oliverschuerch](https://github.com/oliverschuerch) and [@Copilot](https://github.com/Copilot) with [#9063](https://github.com/swisspost/design-system/pull/9063))

- Added styles to properly size and align the icon in the small date picker input, and adjusted the input’s end padding to prevent the date icon from overlapping the validation icon. (by [@myrtasakellariou](https://github.com/myrtasakellariou) and [@alionazherdetska](https://github.com/alionazherdetska) with [#8967](https://github.com/swisspost/design-system/pull/8967))

- Fixed the `post-breadcrumbs` overflow menu button being too small to tap on touch devices. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#9092](https://github.com/swisspost/design-system/pull/9092))
- Updated dependencies:
  - @swisspost/design-system-icons@10.12.0
  - @swisspost/design-system-styles@10.12.0

## 10.11.0

### Minor Changes

- Enabled client-side routing in the `post-logo` and `post-language-menu-item` components by allowing a routing-aware `<a>` (e.g. a Next.js `Link`) to be slotted inside instead of using the `url` property, so navigation no longer triggers a full page reload. (by [@leagrdv](https://github.com/leagrdv) with [#8565](https://github.com/swisspost/design-system/pull/8565))

- Added the `.post-tabs-container` wrapper class so page tabs size according to their nearest container. (by [@myrtasakellariou](https://github.com/myrtasakellariou) with [#8647](https://github.com/swisspost/design-system/pull/8647))

### Patch Changes

- Fixed `post-banner` always using `role="alert"`, which made screen readers interrupt the user for every banner. Only error banners now use `role="alert"`, all other types use `role="status"` and are announced politely. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#9050](https://github.com/swisspost/design-system/pull/9050))

- Collapsibles actually hide their content now when they are collapsed, fixing accessibility issues with hidden but active elements within accordions and collapsibles. (by [@gfellerph](https://github.com/gfellerph) and [@Copilot](https://github.com/Copilot) with [#9067](https://github.com/swisspost/design-system/pull/9067))

- Fixed `post-breadcrumbs` rendering a duplicated `id` for its overflow `post-menu`, caused by the off-screen measurement clone of the navigation.  
  Documented the `id` attribute for `post-breadcrumbs`, including how it determines the overflow menu's `id` and when to set a stable, unique value. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#8961](https://github.com/swisspost/design-system/pull/8961))
- Updated dependencies:
  - @swisspost/design-system-icons@10.11.0
  - @swisspost/design-system-styles@10.11.0

## 10.10.0

### Minor Changes

- Introduced the `form-grid` and `form-grid-control` classes to align complex forms in internal applications. (by [@leagrdv](https://github.com/leagrdv) with [#8720](https://github.com/swisspost/design-system/pull/8720))

- Added the `grief` type to the `post-banner` component, a dark banner variant with a candle icon to be used for messages of condolence. (by [@alionazherdetska](https://github.com/alionazherdetska), [@Copilot](https://github.com/Copilot) and [@oliverschuerch](https://github.com/oliverschuerch) with [#8718](https://github.com/swisspost/design-system/pull/8718))

### Patch Changes

- Fixed the `post-language-menu` being displayed as a dropdown instead of a list in the `post-header` burger menu on mobile and tablet when it is added after the initial render. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#8852](https://github.com/swisspost/design-system/pull/8852))

- Fixed `post-header` registering redundant `scroll` listeners on both its scroll parent and `window`. Now attaches to only the one that actually fires. (by [@AndrinAAF](https://github.com/AndrinAAF), [@Copilot](https://github.com/Copilot), [@alionazherdetska](https://github.com/alionazherdetska) and [@oliverschuerch](https://github.com/oliverschuerch) with [#8751](https://github.com/swisspost/design-system/pull/8751))

- Fixed an issue where the `post-header` logo and global header shrank on scroll when only global header slots were used. The header now stays expanded when no local header area is present. (by [@oliverschuerch](https://github.com/oliverschuerch) and [@Copilot](https://github.com/Copilot) with [#8902](https://github.com/swisspost/design-system/pull/8902))

- Fixed the collapsing animation of `post-side-navigation` items in Angular. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#8945](https://github.com/swisspost/design-system/pull/8945))
- Updated dependencies:
  - @swisspost/design-system-icons@10.10.0
  - @swisspost/design-system-styles@10.10.0

## 10.9.0

### Patch Changes

- Fixed `post-footer` sticking to the bottom of the viewport on short pages instead of leaving an empty space below it. (by [@AndrinAAF](https://github.com/AndrinAAF), [@alionazherdetska](https://github.com/alionazherdetska) and [@Copilot](https://github.com/Copilot) with [#8551](https://github.com/swisspost/design-system/pull/8551))

- Fixed a regression in the `post-autocomplete` component that displayed all options on a single line instead of stacking them vertically. (by [@leagrdv](https://github.com/leagrdv) with [#8744](https://github.com/swisspost/design-system/pull/8744))

- Improved the scroll performance of the `post-header`. The internal `--post-header-scroll-top` custom property now stops updating once the header is fully reduced, so it no longer reflects the page scroll position. (by [@alionazherdetska](https://github.com/alionazherdetska) and [@Copilot](https://github.com/Copilot) with [#8681](https://github.com/swisspost/design-system/pull/8681))

- Added hover feedback to the `post-mainnavigation` overflow scroll buttons. (by [@alionazherdetska](https://github.com/alionazherdetska) and [@Copilot](https://github.com/Copilot) with [#8819](https://github.com/swisspost/design-system/pull/8819))

- Fixed the `post-tabs` right scroll button staying visible and covering the last tab item after scrolling to the end. (by [@Ant1Braun](https://github.com/Ant1Braun) and [@myrtasakellariou](https://github.com/myrtasakellariou) with [#8504](https://github.com/swisspost/design-system/pull/8504))

- Fixed an issue where moving the keyboard focus into the `global-header` scrolled the page. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#8810](https://github.com/swisspost/design-system/pull/8810))

- Fixed a double outline appearing on the megadropdown trigger button when focused. (by [@leagrdv](https://github.com/leagrdv) and [@alionazherdetska](https://github.com/alionazherdetska) with [#8619](https://github.com/swisspost/design-system/pull/8619))

- Show the header burger menu on tablet and mobile when main navigation, audience, or secondary navigation contains items. (by [@myrtasakellariou](https://github.com/myrtasakellariou) with [#8821](https://github.com/swisspost/design-system/pull/8821))

- Fixed the alignment in the year view of the `post-date-picker`. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#8684](https://github.com/swisspost/design-system/pull/8684))
- Updated dependencies:
  - @swisspost/design-system-icons@10.9.0
  - @swisspost/design-system-styles@10.9.0

## 10.8.0

### Patch Changes

- Fixed the header background and weekday colors of the `post-date-picker` calendar popover in the dark color scheme. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#8629](https://github.com/swisspost/design-system/pull/8629))

- Updated `post-tooltip`, `post-popover`, and `post-menu` so they flip to the opposite side, or to a side on the other axis, when there isn't enough space for their preferred `placement`. (by [@yomonom](https://github.com/yomonom) with [#8495](https://github.com/swisspost/design-system/pull/8495))

- Reduced the size of the compiled CSS by outputting the colour scheme fallback variables only once. Also fixed the status tags, notification variants, selection card, and `post-popover` close button showing incorrect colours in browsers without `light-dark()` support. (by [@yomonom](https://github.com/yomonom) with [#8616](https://github.com/swisspost/design-system/pull/8616))

- Fixed `post-megadropdown` flickering on close. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#8569](https://github.com/swisspost/design-system/pull/8569))

- Improved `post-side-navigation` styling for section transition borders and first-level split collapsible trigger padding. (by [@leagrdv](https://github.com/leagrdv) with [#8424](https://github.com/swisspost/design-system/pull/8424))

- Fixed `post-date-picker` placing the cursor at the end of the input (after `mm/dd/yyyy`) when tabbing into it with the keyboard. Previously, users had to press the arrow keys to move back to the start before typing. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#8617](https://github.com/swisspost/design-system/pull/8617))

- Updated `post-menu` and `post-popover` to no longer extend past the edge of the screen.  
  They are now both limited to the available space in the viewport and will scroll internally if they no longer fit, ensuring their contents remain accessible.
  Menus also now automatically close once their trigger is scrolled out of view. (by [@yomonom](https://github.com/yomonom) with [#8495](https://github.com/swisspost/design-system/pull/8495))

- Fixed `post-avatar` to display slotted images hosted on a different origin, by relying on the image `load` and `error` events instead of fetching the image. (by [@leagrdv](https://github.com/leagrdv) with [#8498](https://github.com/swisspost/design-system/pull/8498))

- Fixed the focus ring of `post-banner` action buttons being cut off. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#8622](https://github.com/swisspost/design-system/pull/8622))

- Removed the scroll buttons of the `post-tabs` component from the keyboard tab sequence. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#8621](https://github.com/swisspost/design-system/pull/8621))

- Fixed a conflict between keyboard and mouse interaction in the `post-header` that caused the header to collapse and ignore clicks after it was expanded via keyboard navigation. (by [@alionazherdetska](https://github.com/alionazherdetska) and [@Copilot](https://github.com/Copilot) with [#8625](https://github.com/swisspost/design-system/pull/8625))

- Fixed a bug where `post-side-navigation` moved focus to the first navigation item when opened by mouse or touch on mobile, now focus only moves into the navigation on keyboard interaction as intended. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#8586](https://github.com/swisspost/design-system/pull/8586))

- Increased the font size of text inputs, text areas, selects and number inputs to `16px` on mobile to prevent iOS from automatically zooming in when a field is focused, which forced users to zoom back out to restore the page. (by [@leagrdv](https://github.com/leagrdv) with [#8613](https://github.com/swisspost/design-system/pull/8613))

- Fixed an inconsistency in the `post-megadropdown` keyboard navigation, it now closes on Enter or Space instead of on trigger focus. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#8569](https://github.com/swisspost/design-system/pull/8569))
- Updated dependencies:
  - @swisspost/design-system-icons@10.8.0
  - @swisspost/design-system-styles@10.8.0

## 10.7.0

### Patch Changes

- Fixed `post-date-picker` not trapping focus reliably inside the calendar popover. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#8543](https://github.com/swisspost/design-system/pull/8543))

- Added safe area insets to components that are anchored to the bottom edge of the viewport, ensuring their content clears the display cutout of devices such as the home indicator. This affects the footer base, the burger menu footer, the megadropdown on tablet and mobile, the side navigation, toasts and the bottom sheet variant of the dialog. (by [@yomonom](https://github.com/yomonom) with [#8534](https://github.com/swisspost/design-system/pull/8534))

- Fixed the `post-header` component collapsing and expanding inconsistently when navigating it with the keyboard on a scrolled page. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#8553](https://github.com/swisspost/design-system/pull/8553))
- Updated dependencies:
  - @swisspost/design-system-icons@10.7.0
  - @swisspost/design-system-styles@10.7.0

## 10.6.0

### Minor Changes

- Added a `home-text-only` property to `<post-breadcrumbs>` for segment specific breadcrumbs, displaying `text-home` as visible text instead of the home icon. The home item's own overflow menu is labelled via the new `text-expand-home` property. (by [@alionazherdetska](https://github.com/alionazherdetska), [@Copilot](https://github.com/Copilot) and [@myrtasakellariou](https://github.com/myrtasakellariou) with [#8427](https://github.com/swisspost/design-system/pull/8427))

- Enabled client-side routing in the `post-breadcrumbs` component by allowing a routing-aware `<a>` (e.g. a Next.js `Link`) to be slotted into `post-breadcrumb-item` and the home item, instead of relying on the `url`/`home-url` props, so navigation no longer triggers a full page reload. (by [@alionazherdetska](https://github.com/alionazherdetska), [@Copilot](https://github.com/Copilot) and [@myrtasakellariou](https://github.com/myrtasakellariou) with [#8427](https://github.com/swisspost/design-system/pull/8427))

### Patch Changes

- Fixed `post-tabs` component creating horizontal page overflow on desktop when used inside a wrapper with a `.container` class. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#8396](https://github.com/swisspost/design-system/pull/8396))

- Hid visible space between side navigation and header when scrolling. (by [@leagrdv](https://github.com/leagrdv) with [#8397](https://github.com/swisspost/design-system/pull/8397))
- Updated dependencies:
  - @swisspost/design-system-icons@10.6.0
  - @swisspost/design-system-styles@10.6.0

## 10.5.0

### Minor Changes

- The `<post-closebutton>` component now automatically detects and closes the nearest closable ancestor when clicked, with no explicit wiring required from the consumer.  
  It supports the following closable ancestors:
  - An element with a `popover` attribute
  - `<dialog>`
  - `<post-collapsible>`
  - `<post-accordion-item>`
  - `<post-popover>`
  - `<post-popovercontainer>`
  - `<post-banner>` (by [@hugomslv](https://github.com/hugomslv), [@Copilot](https://github.com/Copilot) and [@alizedebray](https://github.com/alizedebray) with [#8154](https://github.com/swisspost/design-system/pull/8154))

- Implemented tokens for the `post-side-navigation` component. (by [@leagrdv](https://github.com/leagrdv) with [#8376](https://github.com/swisspost/design-system/pull/8376))

### Patch Changes

- Updated the `post-popover` to automatically hide when it is outside of view. (by [@yomonom](https://github.com/yomonom) with [#8326](https://github.com/swisspost/design-system/pull/8326))

- Fixed a bug where `post-menu` items showed a focus ring when opened by mouse or touch, now the ring only appears on keyboard interaction as intended. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#8385](https://github.com/swisspost/design-system/pull/8385))

- Updated the `post-breadcrumbs` component so that breadcrumb items now dynamically collapse to fit the available space. (by [@yomonom](https://github.com/yomonom) with [#8363](https://github.com/swisspost/design-system/pull/8363))

- Fixed `post-header` intermittently missing the mobile menu button on mobile and tablet viewports. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#8357](https://github.com/swisspost/design-system/pull/8357))

- Fixed the `<post-back-to-top>` component staying interactive and overlaying other page content even when it should have been hidden. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#8347](https://github.com/swisspost/design-system/pull/8347))

- Updated the color scheme of the popover’s close button. (by [@alizedebray](https://github.com/alizedebray) with [#8328](https://github.com/swisspost/design-system/pull/8328))

- Fixed a visual glitch in the `post-side-navigation` component where the chevron icon briefly showed the wrong orientation on initial render in an SSR environment. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#8394](https://github.com/swisspost/design-system/pull/8394))
- Updated dependencies:
  - @swisspost/design-system-styles@10.5.0
  - @swisspost/design-system-icons@10.5.0

## 10.4.0

### Patch Changes

- Enabled word-break for the side navigation labels. (by [@myrta2302](https://github.com/myrta2302) with [#8362](https://github.com/swisspost/design-system/pull/8362))

- Fixed a type mismatch error when binding `(postChange)` on `post-language-menu`, where `$event` was typed as `Event` instead of `CustomEvent<string>`. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#8279](https://github.com/swisspost/design-system/pull/8279))

- Fixed the `post-side-navigation` dialog not closing automatically after clicking a navigation link on mobile/tablet. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#8275](https://github.com/swisspost/design-system/pull/8275))

- Updated the `post-datepicker` component and its documentation page to demonstrate floating label support. (by [@myrta2302](https://github.com/myrta2302) with [#8054](https://github.com/swisspost/design-system/pull/8054))

- Fixed a ResizeObserver loop error in `post-tooltip` when opened in constrained layouts. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#8324](https://github.com/swisspost/design-system/pull/8324))

- Updated Tabs component focus ring outline-offset. (by [@myrta2302](https://github.com/myrta2302) and [@swisspost-bot](https://github.com/swisspost-bot) with [#8191](https://github.com/swisspost/design-system/pull/8191))

- Updated `post-footer` to ensure consistent spacing regardless of its content. (by [@alizedebray](https://github.com/alizedebray) and [@alionazherdetska](https://github.com/alionazherdetska) with [#8306](https://github.com/swisspost/design-system/pull/8306))

- Implemented minor style update in the `post-breadcrumbs` component. (by [@leagrdv](https://github.com/leagrdv) with [#8349](https://github.com/swisspost/design-system/pull/8349))

- Fixed the `post-breadcrumbs` component to prevent the dropdown menu from displaying when there are no hidden items and it would therefore be empty. (by [@yomonom](https://github.com/yomonom) with [#8293](https://github.com/swisspost/design-system/pull/8293))
- Updated dependencies:
  - @swisspost/design-system-icons@10.4.0
  - @swisspost/design-system-styles@10.4.0

## 10.3.0

### Patch Changes

- Fixed `post-header` not expanding back to full height when `post-language-menu-trigger` receives focus. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#8263](https://github.com/swisspost/design-system/pull/8263))

- Updated the `post-pagination` component to always show, but dynamically disable the navigation control buttons. (by [@yomonom](https://github.com/yomonom) with [#8276](https://github.com/swisspost/design-system/pull/8276))

- Replaced deprecated `word-break: break-word` with `overflow-wrap: anywhere`, `hyphens: auto`, and `line-break: strict` for the `post-breadcrumb-item`, `post-stepper-item`, and html/css `teaser card` components. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#8165](https://github.com/swisspost/design-system/pull/8165))
- Updated dependencies:
  - @swisspost/design-system-icons@10.3.0
  - @swisspost/design-system-styles@10.3.0

## 10.2.0

### Patch Changes

- Aligned the style of the `post-tabs` content tab variant's scroll buttons to Figma design. (by [@leagrdv](https://github.com/leagrdv) with [#8209](https://github.com/swisspost/design-system/pull/8209))

- Cleaned up layout gap caused by empty sections in the `<post-footer>` component when their slots have no content. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#8206](https://github.com/swisspost/design-system/pull/8206))
- Updated dependencies:
  - @swisspost/design-system-icons@10.2.0
  - @swisspost/design-system-styles@10.2.0

## 10.1.0

### Patch Changes

- Increased gap between the `post-popover` and the edge of the screen to allow for its close button to be fully visible. (by [@leagrdv](https://github.com/leagrdv) and [@alionazherdetska](https://github.com/alionazherdetska) with [#7877](https://github.com/swisspost/design-system/pull/7877))

- Fixed an issue where the `post-side-navigation-trigger` state became out of sync when resizing between tablet and desktop breakpoints. (by [@leagrdv](https://github.com/leagrdv) and [@alizedebray](https://github.com/alizedebray) with [#8075](https://github.com/swisspost/design-system/pull/8075))

- Updated the `post-date-picker` component to hide years outside the currently visible decade. (by [@alizedebray](https://github.com/alizedebray) with [#8128](https://github.com/swisspost/design-system/pull/8128))

- Fixed selected step not appearing bold when `selected-index` is not set for `post-stepper` component. (by [@alionazherdetska](https://github.com/alionazherdetska) and [@alizedebray](https://github.com/alizedebray) with [#7839](https://github.com/swisspost/design-system/pull/7839))

- Updated the `post-linkarea` component to correctly delegate clicks from mouse buttons other than left-click, making it possible to middle-click links to open them in a new tab. (by [@alizedebray](https://github.com/alizedebray) with [#8109](https://github.com/swisspost/design-system/pull/8109))

- Fixed icon misalignment when the current step is the last step for `post-stepper` component. (by [@alionazherdetska](https://github.com/alionazherdetska) and [@alizedebray](https://github.com/alizedebray) with [#7839](https://github.com/swisspost/design-system/pull/7839))

- Fixed a server-side rendering crash (`HTMLInputElement is not defined`) that occurred when importing the components (for example through the `@swisspost/design-system-components-react` barrels) in a Node/SSR environment such as Next.js pre-rendering. The `post-date-picker` mask helper now resolves the native `HTMLInputElement` value descriptor lazily (only on runtime) instead of at module evaluation time. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#8187](https://github.com/swisspost/design-system/pull/8187))

- Fixed accessibility violations in the `<post-date-picker>` component. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#8111](https://github.com/swisspost/design-system/pull/8111))

- Fixed the available-width calculation in `post-pagination` to display as many pages as the available space allows. (by [@leagrdv](https://github.com/leagrdv) with [#8118](https://github.com/swisspost/design-system/pull/8118))

- Added a slide in animation on the mobile and tablet versions of the `post-side-navigation`. (by [@leagrdv](https://github.com/leagrdv) with [#8076](https://github.com/swisspost/design-system/pull/8076))

- Fixed the position of the scroll buttons in the `post-tabs` component. (by [@myrta2302](https://github.com/myrta2302) and [@alizedebray](https://github.com/alizedebray) with [#8135](https://github.com/swisspost/design-system/pull/8135))
- Updated dependencies:
  - @swisspost/design-system-icons@10.1.0
  - @swisspost/design-system-styles@10.1.0

## 10.0.1

### Patch Changes

- Increased gap between navigation items in the `post-header` to avoid focus ring to collide with active items. (by [@leagrdv](https://github.com/leagrdv) with [#8058](https://github.com/swisspost/design-system/pull/8058))

- Fixed `post-menu-item` buttons not spanning the full width of the item, causing their hover and focus styles to appear cut off. (by [@alionazherdetska](https://github.com/alionazherdetska) and [@Copilot](https://github.com/Copilot) with [#8035](https://github.com/swisspost/design-system/pull/8035))

- Aligned the height of the `post-language-menu` trigger to the other buttons of the `post-header`. (by [@leagrdv](https://github.com/leagrdv) with [#8045](https://github.com/swisspost/design-system/pull/8045))

- Added `inputmode="numeric"` to the date picker input on touch devices, so the correct keyboard is displayed. (by [@alizedebray](https://github.com/alizedebray) with [#8034](https://github.com/swisspost/design-system/pull/8034))
- Updated dependencies:
  - @swisspost/design-system-styles@10.0.1
  - @swisspost/design-system-icons@10.0.1

## 10.0.0

### Major Changes

- Made the `<post-rating>` label prop required. (by [@myrta2302](https://github.com/myrta2302) with [#6487](https://github.com/swisspost/design-system/pull/6487))

- Renamed `<post-tabs>` parts to avoid naming confusions with other components.
  - `::part(tabs)` is now `::part(post-tabs)`.
  - `::part(content)` is now `::part(post-tabs-content)`. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#6806](https://github.com/swisspost/design-system/pull/6806))

- Updated the `<post-accordion>` and `<post-accordion-item>` styles to fully align with the design specification. As part of this cleanup, the `accordion-item` part has been removed from `<post-accordion-item>`. The component’s styles can now be customized directly by targeting the host or by using the exposed parts for the trigger button and body elements (e.g., `::part(post-accordion-body) { ... }`). (by [@oliverschuerch](https://github.com/oliverschuerch) and [@alizedebray](https://github.com/alizedebray) with [#6676](https://github.com/swisspost/design-system/pull/6676))

- Removed the `dismissible` and `dismissLabel` properties from the `<post-banner>` component. Dismiss functionality now only requires assigning a `<post-closebutton>` to the new `close-button` slot. (by [@alizedebray](https://github.com/alizedebray) with [#6108](https://github.com/swisspost/design-system/pull/6108))

- Removed the deprecated `headingLevel` property from the `post-accordion-item`. Also removed the autogenerated id, allowing for a custom, manually set id instead. (by [@alizedebray](https://github.com/alizedebray) with [#7949](https://github.com/swisspost/design-system/pull/7949))

- Simplified the banner and toast components:
  - Removed the `icon` property; icons are no longer configurable
  - Removed the `neutral` variant; the default is now `info`
  - Renamed the `danger` variant to `error` (by [@alizedebray](https://github.com/alizedebray) with [#6063](https://github.com/swisspost/design-system/pull/6063))

- Removed the `<post-card-control>` web component. The component is now provided only as an HTML/CSS `Selection Card` implementation:
  - `.card-control` is now `.selection-card`
  - `.card-control--description` is now `.selection-card--description`
  - `.card-control--icon` is now `.selection-card--icon` (by [@oliverschuerch](https://github.com/oliverschuerch) with [#7026](https://github.com/swisspost/design-system/pull/7026))

- Introduced `<post-popover-trigger>` web component to replace the previous `data-popover-target` implementation. (by [@myrta2302](https://github.com/myrta2302), [@hugomslv](https://github.com/hugomslv) and [@alizedebray](https://github.com/alizedebray) with [#6209](https://github.com/swisspost/design-system/pull/6209))

- Updated the `post-date-picker` component:
  - An input is now needed for both inline and non-inline variants, allowing to set and read the value natively as well as accessing the native input and change event. The `selectedStartDate` and `selectedEndDate` have therefore been removed as well as the `postUpdateDates` event.
  - The `renderCellCallback` property has been renamed to `cellConfig` and the types it requires are now exported from our package.
  - The input mask behavior has also been improved to avoid incorrectly formatted dates. (by [@alizedebray](https://github.com/alizedebray) with [#7955](https://github.com/swisspost/design-system/pull/7955))

- Removed the `post-login-widget` component. The user menu can be built using the `post-menu` component by following the "Logged in" section in the header documentation. (by [@alizedebray](https://github.com/alizedebray) with [#7883](https://github.com/swisspost/design-system/pull/7883))

- Updated the following props to be `required`:
  - `<post-collapsible-trigger>`: `for` is now required.
  - `<post-tab-header>`: `panel` is now required.
  - `<post-tab-panel>`: `name` is now required. (by [@myrta2302](https://github.com/myrta2302) with [#5469](https://github.com/swisspost/design-system/pull/5469))

- Added the styles responsible for preventing fouc (flashes of unstyled content) for web-, angular- and react-components in the respective component packages:
  - `@swisspost/design-system-components/post-components/post-components.css`
  - `@swisspost/design-system-components-angular/post-components.css`
  - `@swisspost/design-system-components-react/post-components.css` (by [@oliverschuerch](https://github.com/oliverschuerch) with [#5165](https://github.com/swisspost/design-system/pull/5165))

- Removed the `<post-tag>` component. The `.tag` class can be used instead. (by [@schaertim](https://github.com/schaertim) with [#5764](https://github.com/swisspost/design-system/pull/5764))

- Removed the `alert-fixed-bottom` variant of the alert (now called `<post-banner>`). (by [@leagrdv](https://github.com/leagrdv) and [@gfellerph](https://github.com/gfellerph) with [#3862](https://github.com/swisspost/design-system/pull/3862))

- Changed web component `<post-alert>` to `<post-banner>`, and removed the HTML/CSS `.alert` version. Additionally, the classes `.{toast|alert}-primary`, `.{toast|alert}-gray` and `.toast-notification` have been removed.  
  BEFORE:

  ```html
  <div role="alert" class="alert alert-success">
    <p>Contentus momentus vero siteos et accusam iretea et justo.</p>
  </div>
  ```

  ```html
  <post-alert type="success">
    <p>Contentus momentus vero siteos et accusam iretea et justo.</p>
  </post-alert>
  ```

  AFTER:

  ````html
  <post-banner type="success">
    <p>This is the content of the banner. It helps to draw attention to critical messages.</p>
  </post-banner>
  ``` (by [@alizedebray](https://github.com/alizedebray) with
  [#6078](https://github.com/swisspost/design-system/pull/6078))
  ````

- Refactored `<post-tabs>` component:
  - Renamed `<post-tab-header>` component to `<post-tab-item>`
  - Renamed `panel` property to `name` in `<post-tab-item>` component
  - Renamed `name` property to `for` in `<post-tab-panel>` component
  - Renamed `activePanel` property to `activeTab` in `<post-tabs>` component

  BEFORE:

  ```html
  <post-tabs active-panel="first">
    <post-tab-header panel="first">First tab</post-tab-header>
    <post-tab-header panel="second">Second tab</post-tab-header>
    <post-tab-header panel="third">Third tab</post-tab-header>

    <post-tab-panel name="first"> This is the content of the first tab. </post-tab-panel>
    <post-tab-panel name="second"> This is the content of the second tab. </post-tab-panel>
    <post-tab-panel name="third"> This is the content of the third tab. </post-tab-panel>
  </post-tabs>
  ```

  AFTER:

  ````html
  <post-tabs active-tab="first">
    <post-tab-item name="first">First tab</post-tab-item>
    <post-tab-item name="second">Second tab</post-tab-item>
    <post-tab-item name="third">Third tab</post-tab-item>

    <post-tab-panel for="first"> This is the content of the first tab. </post-tab-panel>
    <post-tab-panel for="second"> This is the content of the second tab. </post-tab-panel>
    <post-tab-panel for="third"> This is the content of the third tab. </post-tab-panel>
  </post-tabs>
  ``` (by [@alionazherdetska](https://github.com/alionazherdetska) and
  [@alizedebray](https://github.com/alizedebray) with
  [#6350](https://github.com/swisspost/design-system/pull/6350))
  ````

- Made the `heading-level` property required for `<post-accordion>` and removed it from the `<post-accordion-item>` docs. (by [@schaertim](https://github.com/schaertim) and [@alizedebray](https://github.com/alizedebray) with [#3383](https://github.com/swisspost/design-system/pull/3383))

- Switched stencil hydrated flag from class (`hydrated`) to attribute (`data-hydrated`). This flag indicates when a component finished rendering on the page. If your tests relied on the class being present, please rewrite the selector to use the new attribute selector. (by [@oliverschuerch](https://github.com/oliverschuerch) and [@gfellerph](https://github.com/gfellerph) with [#3783](https://github.com/swisspost/design-system/pull/3783))

### Minor Changes

- Updated the `<post-collapsible-trigger>` component to support nesting without id references. A `<post-collapsible>` can now be placed directly inside `<post-collapsible-trigger>` instead of using the `for` attribute. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#7727](https://github.com/swisspost/design-system/pull/7727))

- Updated `<post-accordion>` component to support Server-Side Rendering. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#7328](https://github.com/swisspost/design-system/pull/7328))

- Added the `<post-language-menu-item>` component, a header component made to enable users to select their preferred language. (by [@alizedebray](https://github.com/alizedebray) with [#3802](https://github.com/swisspost/design-system/pull/3802))

- Added composable footer component. (by [@oliverschuerch](https://github.com/oliverschuerch) and [@gfellerph](https://github.com/gfellerph) with [#4190](https://github.com/swisspost/design-system/pull/4190))

- Published `<post-date-picker>` web component. (by [@myrta2302](https://github.com/myrta2302) and [@swisspost-bot](https://github.com/swisspost-bot) with [#7316](https://github.com/swisspost/design-system/pull/7316))

- Added the `<post-togglebutton>` component. (by [@veyaromain](https://github.com/veyaromain) with [#3889](https://github.com/swisspost/design-system/pull/3889))

- Added a new utility, to distinguish between server and client environment. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#5160](https://github.com/swisspost/design-system/pull/5160))

- Added a `full-width` property to the `<post-tabs>` component to allow the tabs container to span the full screen width. (by [@myrta2302](https://github.com/myrta2302) and [@alizedebray](https://github.com/alizedebray) with [#5736](https://github.com/swisspost/design-system/pull/5736))

- Adjusted the collapse animation to be compatible with server-side rendering (SSR). (by [@oliverschuerch](https://github.com/oliverschuerch) with [#5182](https://github.com/swisspost/design-system/pull/5182))

- Added standalone entry points for the components-react package, to provide fine grained import options. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#7559](https://github.com/swisspost/design-system/pull/7559))

- Implemented the `<post-back-to-top>` component. (by [@myrta2302](https://github.com/myrta2302) and [@alizedebray](https://github.com/alizedebray) with [#3991](https://github.com/swisspost/design-system/pull/3991))

- Increased browser coverage by adding `baseline widely available` query to the browserslistrc. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#7613](https://github.com/swisspost/design-system/pull/7613))

- Removed the HTML stepper component and replaced it with new `<post-stepper>` and `<post-stepper-item>` web components. (by [@leagrdv](https://github.com/leagrdv) with [#6502](https://github.com/swisspost/design-system/pull/6502))

- Enabled server-side rendering for the `<post-popover>` and the `<post-tooltip>` components, ensuring no hydration errors occur on the client side. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#5166](https://github.com/swisspost/design-system/pull/5166))

- Added the `<post-number-input>` web component. (by [@leagrdv](https://github.com/leagrdv) with [#7415](https://github.com/swisspost/design-system/pull/7415))

- Internalized `nanoid/non-secure` as a utility and removed the `nanoid` dependency, to get rid of `node:crypto` in the hydrate app. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#7660](https://github.com/swisspost/design-system/pull/7660))

- Added component `<post-avatar>` to show an avatar, based on different possible input data (gravatar by email, initials by first- and/or lastname, fallback). (by [@oliverschuerch](https://github.com/oliverschuerch), [@alizedebray](https://github.com/alizedebray) and [@gfellerph](https://github.com/gfellerph) with [#3352](https://github.com/swisspost/design-system/pull/3352))

- Added the `/components` entry point, which can be used to consume standalone, none lazy-loading components. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#6140](https://github.com/swisspost/design-system/pull/6140))

- Added the `<post-megadropdown>` component. (by [@leagrdv](https://github.com/leagrdv) and [@alizedebray](https://github.com/alizedebray) with [#4177](https://github.com/swisspost/design-system/pull/4177))

- Added the capability to use a slotted img, such as a logo, inside `<post-accordion-item>`. (by [@leagrdv](https://github.com/leagrdv) with [#4166](https://github.com/swisspost/design-system/pull/4166))

- Added the `<post-linkarea>` component. (by [@veyaromain](https://github.com/veyaromain) and [@alizedebray](https://github.com/alizedebray) with [#4030](https://github.com/swisspost/design-system/pull/4030))

- Added scroll buttons to `post-tabs` to allow navigating overflowing tab items. When the tabs container overflows horizontally, previous and next buttons appear to scroll through the available tabs. The buttons are labelled via the required `text-prev-tab-items` and `text-next-tab-items` props, which default to `"Previous tab items"` and `"Next tab items"` respectively. (by [@myrta2302](https://github.com/myrta2302) with [#7494](https://github.com/swisspost/design-system/pull/7494))

- Updated `post-tabs` to support Server-Side Rendering. (by [@myrta2302](https://github.com/myrta2302) with [#7494](https://github.com/swisspost/design-system/pull/7494))

- Added the parts `::part(post-accordion-button)` and `::part(post-accordion-body)` in the `<post-accordion-item>` component, so one can override styles from the outside. (by [@oliverschuerch](https://github.com/oliverschuerch) and [@gfellerph](https://github.com/gfellerph) with [#4190](https://github.com/swisspost/design-system/pull/4190))

- Added the `post-side-navigation` component. (by [@leagrdv](https://github.com/leagrdv) and [@gfellerph](https://github.com/gfellerph) with [#7972](https://github.com/swisspost/design-system/pull/7972))

- Updated the `<post-icon>` component to make it SSR conform. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#4697](https://github.com/swisspost/design-system/pull/4697))

- Added the `<post-header>` component. (by [@gfellerph](https://github.com/gfellerph) and [@alizedebray](https://github.com/alizedebray) with [#3837](https://github.com/swisspost/design-system/pull/3837))

- Added a new component-names.json file, which contains a list of all components the package is outputting. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#6199](https://github.com/swisspost/design-system/pull/6199))

- Added new Menu component (`<post-menu>`, `<post-menu-trigger>`, and `<post-menu-item>`) for creating accessible dropdown menus. (by [@alionazherdetska](https://github.com/alionazherdetska) and [@alizedebray](https://github.com/alizedebray) with [#3795](https://github.com/swisspost/design-system/pull/3795))

- Refactored `<post-icon>` component to use the `<use>` tag to load and show icons under the hood. This enables responsive icons, enables better caching and improves render performance slightly. There is no further action required. (by [@oliverschuerch](https://github.com/oliverschuerch) and [@gfellerph](https://github.com/gfellerph) with [#3969](https://github.com/swisspost/design-system/pull/3969))

- Added the `<post-breadcrumb>` component to provide a standalone breadcrumb navigation solution. (by [@alionazherdetska](https://github.com/alionazherdetska) and [@gfellerph](https://github.com/gfellerph) with [#4065](https://github.com/swisspost/design-system/pull/4065))

- Documented the `<post-pagination>` component and added design-token–based styles aligned with the design. (by [@leagrdv](https://github.com/leagrdv) and [@alizedebray](https://github.com/alizedebray) with [#7163](https://github.com/swisspost/design-system/pull/7163))

- Enabled the open animation for the `<post-tooltip>` component. (by [@myrta2302](https://github.com/myrta2302) and [@alizedebray](https://github.com/alizedebray) with [#6821](https://github.com/swisspost/design-system/pull/6821))

- Made `<post-collapsible-trigger>` a shadow component to avoid hydration errors when used in a server-side rendered environment. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#5168](https://github.com/swisspost/design-system/pull/5168))

- Added the `<post-closebutton>` web component. (by [@leagrdv](https://github.com/leagrdv) with [#3880](https://github.com/swisspost/design-system/pull/3880))

- Enabled server-side rendering for the `<post-icon>` component, ensuring no hydration errors occur on the client side. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#5170](https://github.com/swisspost/design-system/pull/5170))

- Added navigation variant to the `<post-tabs>` component, enabling anchor-based navigation. The component now automatically detects whether `<post-tab-item>` elements contain anchor links and switches between Content and Page variants accordingly. For Page Tabs variant, the `aria-current="page"` attribute must be manually added to the anchor element representing the current page to ensure proper styling and accessibility. (by [@alionazherdetska](https://github.com/alionazherdetska) and [@alizedebray](https://github.com/alizedebray) with [#6350](https://github.com/swisspost/design-system/pull/6350))

- Made utilities SSR conform. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#5166](https://github.com/swisspost/design-system/pull/5166))

- Added a progressbar component used to indicate that the user's request has been received and the application is making progress toward completing the requested action. (by [@alizedebray](https://github.com/alizedebray) with [#7657](https://github.com/swisspost/design-system/pull/7657))

- Implemented an event-guard utility to ensure our custom events are only handled when originating from the expected element. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#4574](https://github.com/swisspost/design-system/pull/4574))

- Added the autocomplete component. `<post-autocomplete>`, `<post-listbox>` and `<post-listbox-option>` are now experimentally ready to be used. A style refinement will follow. (by [@JoaoSequeira489](https://github.com/JoaoSequeira489) and [@gfellerph](https://github.com/gfellerph) with [#7287](https://github.com/swisspost/design-system/pull/7287))

- Added the `<post-language-menu>` component that enables users to change the language of a page. (by [@leagrdv](https://github.com/leagrdv) and [@gfellerph](https://github.com/gfellerph) with [#4044](https://github.com/swisspost/design-system/pull/4044))

### Patch Changes

- Positioned the `<post-collapsible>` host relative so every not static positioned element within uses it as its base render context and therefore gets clipped as it should. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#4478](https://github.com/swisspost/design-system/pull/4478))

- Fixed `<post-tooltip>` text overflow by implementing proper word wrapping and updating width constraints. Tooltips now break correctly within a maximum width of 280px, preventing text from bleeding outside container boundaries. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#5544](https://github.com/swisspost/design-system/pull/5544))

- Fixed a bug in nested accordions where closing a child item unintentionally closed all parent accordion elements. (by [@schaertim](https://github.com/schaertim) and [@alizedebray](https://github.com/alizedebray) with [#3427](https://github.com/swisspost/design-system/pull/3427))

- Added the CSS variable `--post-tooltip-max-width` that enables configuring the max-width of the `<post-tooltip>` component. (by [@leagrdv](https://github.com/leagrdv) with [#6632](https://github.com/swisspost/design-system/pull/6632))

- Updated `post-tabs` component to the new Post Design. The `full-width` property has been removed as it is now enforced by design. (by [@myrta2302](https://github.com/myrta2302) with [#7494](https://github.com/swisspost/design-system/pull/7494))

- Fixed 'Cannot read properties of undefined (reading 'removeEventListener')' error in `<post-popover>` component. (by [@myrta2302](https://github.com/myrta2302) and [@alionazherdetska](https://github.com/alionazherdetska) with [#7224](https://github.com/swisspost/design-system/pull/7224))

- Updated the styles for `<post-tooltip>` component to align with the new design specification. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#7544](https://github.com/swisspost/design-system/pull/7544))

- Fixed bug that showed delayed tooltip even after blur event. (by [@leagrdv](https://github.com/leagrdv) with [#4053](https://github.com/swisspost/design-system/pull/4053))

- Updated `<post-tooltip>` by moving the `role` attribute from the `<post-tooltip>` to the nested `<post-popovercontainer>` component to improve accessibility. (by [@myrta2302](https://github.com/myrta2302) with [#5551](https://github.com/swisspost/design-system/pull/5551))

- Fixed breakpoint utility, by normalizing the read custom-properties. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#4764](https://github.com/swisspost/design-system/pull/4764))

- Fixed update flow for `<post-collapsible>` and `<post-collapsible-trigger>` aria attributes. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#5168](https://github.com/swisspost/design-system/pull/5168))

- Replaced previously deleted CSS variables with SASS variables. (by [@leagrdv](https://github.com/leagrdv) with [#4446](https://github.com/swisspost/design-system/pull/4446))

- Added a check to prevent popup components such as `post-menu`, `post-popover`, and `post-tooltip` from being open without a target element being passed to the method. (by [@alizedebray](https://github.com/alizedebray) with [#7952](https://github.com/swisspost/design-system/pull/7952))

- Fixed expanding animation of collapsible/accordion to prevent content from overflowing during the opening phase. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#7526](https://github.com/swisspost/design-system/pull/7526))

- Updated validation error messages across the component library. (by [@myrta2302](https://github.com/myrta2302) and [@alizedebray](https://github.com/alizedebray) with [#5471](https://github.com/swisspost/design-system/pull/5471))

- Made the following components hidden until fully loaded to prevent flickering: `<post-avatar>`, `<post-banner>`, `<post-breadcrumb>`, `<post-breadcrumb-item>`, `<post-closebutton>`, `<post-collapsible-trigger>`, `<post-footer>`, `<post-header>`, `<post-language-menu-item>`, `<post-language-switch>`, `<post-mainnavigation>`, `<post-megadropdown>`, `<post-megadropdown-trigger>`, `<post-menu>`, `<post-menu-item>`, and `<post-menu-trigger>`. (by [@schaertim](https://github.com/schaertim) and [@alizedebray](https://github.com/alizedebray) with [#4544](https://github.com/swisspost/design-system/pull/4544))

- Removed conflicting long press event from tooltips. As of now, tooltips are only supported for pointers and focused elements. Alternatively, use an information button (i) that triggers a popover, which is accessible for all users. The tooltip concept will be improved in a future release and remains partially inaccessible for touch devices. (by [@gfellerph](https://github.com/gfellerph) with [#7930](https://github.com/swisspost/design-system/pull/7930))

- Fixed an issue where components were sometimes not correctly rendered on load because of an incorrect breakpoint found. (by [@alizedebray](https://github.com/alizedebray) with [#7483](https://github.com/swisspost/design-system/pull/7483))

- Fixed range selection styles for 1.25dpr screens. (by [@myrta2302](https://github.com/myrta2302) with [#7980](https://github.com/swisspost/design-system/pull/7980))

- Fixed the timing of the `postToggle` event in `<post-collapsible>` component, ensuring it is emitted before the transition. (by [@alizedebray](https://github.com/alizedebray) with [#7074](https://github.com/swisspost/design-system/pull/7074))

- Fixed components with missing required properties during hydration phase, when used nested in other components in a SSR environment. (by [@oliverschuerch](https://github.com/oliverschuerch) and [@gfellerph](https://github.com/gfellerph) with [#6635](https://github.com/swisspost/design-system/pull/6635))

- Replaced `Post Icons` with their corresponding `UI Icon` equivalents across the package to align icon usage with the current design guidelines. (by [@alionazherdetska](https://github.com/alionazherdetska) and [@alizedebray](https://github.com/alizedebray) with [#6217](https://github.com/swisspost/design-system/pull/6217))

- Updated the URL check on the `<post-logo>` component. It now also accepts relative URLs as valid props. (by [@gfellerph](https://github.com/gfellerph) with [#4616](https://github.com/swisspost/design-system/pull/4616))

- Fixed Header megadropdown bottom padding disappearing when scrolled. (by [@myrta2302](https://github.com/myrta2302) with [#7901](https://github.com/swisspost/design-system/pull/7901))

- Fix tab isolation in nested `<post-tabs>` components by scoping tab queries and interactions to the current instance. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#4211](https://github.com/swisspost/design-system/pull/4211))

- The `<post-accordion-item>` heading level is now inherited from the parent `<post-accordion>` component, falling back to `h2` by default. (by [@oliverschuerch](https://github.com/oliverschuerch) and [@gfellerph](https://github.com/gfellerph) with [#4190](https://github.com/swisspost/design-system/pull/4190))

- Updated the `textCurrentLanguage` of the `post-language-menu` to accept the `{name}` placeholder. The previous `#name` placeholder can still be used but it is deprecated and will be removed in a future version. (by [@alizedebray](https://github.com/alizedebray) and [@alionazherdetska](https://github.com/alionazherdetska) with [#7882](https://github.com/swisspost/design-system/pull/7882))

- Added focus styles for the `<post-logo>` component, which contains a link, to improve accessibility. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#4462](https://github.com/swisspost/design-system/pull/4462))

- Updated the `<post-popover-trigger>` component, to provide the ability to wrap it around the `<post-popover>` element, instead of using the `id` and `for` attribute references. (by [@myrta2302](https://github.com/myrta2302) with [#6626](https://github.com/swisspost/design-system/pull/6626))

- Fixed issue where step numbers in `<post-stepper>` component fail to increment on iOS. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#7893](https://github.com/swisspost/design-system/pull/7893))

- Reduced the length of random IDs generated in the components; they are now generated using the [nanoid library](https://github.com/ai/nanoid) instead of the [Web Crypto API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Crypto_API). (by [@leagrdv](https://github.com/leagrdv) and [@alizedebray](https://github.com/alizedebray) with [#4369](https://github.com/swisspost/design-system/pull/4369))

- Added the CSS variable `--post-popover-max-width` that enables configuring the max-width of the `<post-popover>` component. (by [@leagrdv](https://github.com/leagrdv) and [@gfellerph](https://github.com/gfellerph) with [#4898](https://github.com/swisspost/design-system/pull/4898))

- Fixed the fade-in behavior in the `<post-tabs>` component, so tab-panels are always correctly showing. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#7007](https://github.com/swisspost/design-system/pull/7007))

- Enabled server-side rendering for the `<post-popovercontainer>` component, ensuring no hydration errors occur on the client side. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#5161](https://github.com/swisspost/design-system/pull/5161))

- Fixed `<post-icon>` calculated base href. (by [@leagrdv](https://github.com/leagrdv) with [#4491](https://github.com/swisspost/design-system/pull/4491))

- Added documentation for the `design-system-components-react` package. (by [@leagrdv](https://github.com/leagrdv) and [@alizedebray](https://github.com/alizedebray) with [#4669](https://github.com/swisspost/design-system/pull/4669))

- Aligned prop validation throughout the component library. (by [@myrta2302](https://github.com/myrta2302) with [#4638](https://github.com/swisspost/design-system/pull/4638))

- Removed auto slotting from `<post-logo>` component to enable more flexible usage. (by [@schaertim](https://github.com/schaertim) with [#4345](https://github.com/swisspost/design-system/pull/4345))

- Fixed focus being applied to hidden items across multiple components. (by [@alizedebray](https://github.com/alizedebray) with [#7075](https://github.com/swisspost/design-system/pull/7075))

- Moved `@swisspost/design-system-eslint` from `dependencies` to `devDependencies`. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#5835](https://github.com/swisspost/design-system/pull/5835))

- Removed the usage of StencilJS [build conditionals](https://stenciljs.com/docs/guides/build-conditionals) in utility modules and updated the generated react icon components imports, to avoid unwanted side-effects in Next.js projects. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#7559](https://github.com/swisspost/design-system/pull/7559))

- Enhanced the `panel` property of the `<post-tab-header>` component and the `name` property of the `<post-tab-panel>` component, to ensure they stay synchronized in the DOM whenever they change, enabling compatibility with `querySelector` and similar methods. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#5158](https://github.com/swisspost/design-system/pull/5158))

- Updated `<post-tooltip-trigger>` and `<post-menu-trigger>` components to prevent errors when they do not contain an internal HTML element. (by [@myrta2302](https://github.com/myrta2302) with [#5591](https://github.com/swisspost/design-system/pull/5591))

- Added `sideEffects` field to the components and components-react package to improve tree-shaking. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#7660](https://github.com/swisspost/design-system/pull/7660))

- Set `<post-tooltip>` to `display: contents` to avoid affecting document layout. (by [@myrta2302](https://github.com/myrta2302) with [#5574](https://github.com/swisspost/design-system/pull/5574))

- Fixed inconsistent flyout flipping on window resize for `<post-popover>`, `<post-menu>`, and `<post-datepicker>` when using `*-end` / `*-start` placement at non-integer DPR (e.g. 1.25). (by [@myrta2302](https://github.com/myrta2302) with [#7438](https://github.com/swisspost/design-system/pull/7438))

- Fixed the way the icon url gets generated in the `<post-icon>` component. (by [@oliverschuerch](https://github.com/oliverschuerch) and [@gfellerph](https://github.com/gfellerph) with [#4351](https://github.com/swisspost/design-system/pull/4351))

- Updated the fallback CDN URL in the `<post-icon>` component to include the current package version, ensuring icon requests match the used component version. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#5091](https://github.com/swisspost/design-system/pull/5091))

- Updated the `post-number-input` to emit an input event when the value is changed via the plus and minus buttons. This fixes an issue in Angular where the changes were not detected by the form control assigned to the input element. (by [@alizedebray](https://github.com/alizedebray) with [#7946](https://github.com/swisspost/design-system/pull/7946))

- Made `<post-icon>` component use base tag href to define location of icons folder. (by [@leagrdv](https://github.com/leagrdv) with [#4166](https://github.com/swisspost/design-system/pull/4166))

- Fixed import-time side effects in `<post-tooltip-trigger>` by lazy-loading `ally.js`. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#7660](https://github.com/swisspost/design-system/pull/7660))

- Replaced thrown errors with console.errors for all property checker functions. (by [@myrta2302](https://github.com/myrta2302) and [@alizedebray](https://github.com/alizedebray) with [#5471](https://github.com/swisspost/design-system/pull/5471))

- Updated the arrow placement of the `<post-tooltip>` to fix the layout issue. (by [@leagrdv](https://github.com/leagrdv) with [#6157](https://github.com/swisspost/design-system/pull/6157))

- Added High Contrast border around the arrow element used in tooltip and popover components. (by [@myrta2302](https://github.com/myrta2302) with [#6623](https://github.com/swisspost/design-system/pull/6623))

- Improved URL handling in `<post-icon>` component:
  - Enhanced URL construction to properly handle both absolute and relative URLs
  - Fixed slug detection to correctly identify root paths ("/") as valid slugs
  - Maintained priority order for URL sources: base property > base tag > data-post-icon-base meta attribute (by [@schaertim](https://github.com/schaertim) with [#5109](https://github.com/swisspost/design-system/pull/5109))

- Added a `side-nav` slot to the `<post-header>` component, enabling support for side navigation in the Application header. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#7958](https://github.com/swisspost/design-system/pull/7958))

- Refactored icon path to improve readability and maintain correct handling of multiple sources. (by [@myrta2302](https://github.com/myrta2302) with [#6220](https://github.com/swisspost/design-system/pull/6220))

- Updated global styles to prevent web components from being visible until they are fully loaded, avoiding unstyled flashes. (by [@alizedebray](https://github.com/alizedebray) with [#7179](https://github.com/swisspost/design-system/pull/7179))

- Adjusted `<post-tooltip>` and `<post-popover>` positioning by adding a top margin to ensure they do not overlap the `<post-header>` upon opening. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#4589](https://github.com/swisspost/design-system/pull/4589))

- Fixed an issue with dependency management around `@stencil/core`. This package no longer has to be installed as a dependency by projects using the Design System Components or Components Angular packages as it's now declared a dependency of the components package (was a devDependency before). (by [@gfellerph](https://github.com/gfellerph) with [#6554](https://github.com/swisspost/design-system/pull/6554))

- Updated the following props to be `optional`:
  - `<post-logo>`: `url`
  - `<post-tabs>`: `activePanel` (by [@myrta2302](https://github.com/myrta2302) with [#5469](https://github.com/swisspost/design-system/pull/5469))

- Improved the consistency of styles for buttons and links in HCM. (by [@leagrdv](https://github.com/leagrdv) with [#4864](https://github.com/swisspost/design-system/pull/4864))

- Fixed an issue with property validation where some checks were run before the framework had the chance to add computed properties (for example Angular bindings like `[for]="$id"`). The checks are now delayed to work around this issue. (by [@gfellerph](https://github.com/gfellerph) with [#3775](https://github.com/swisspost/design-system/pull/3775))

- Fixed missing header border in High Contrast Mode. (by [@myrta2302](https://github.com/myrta2302) with [#7866](https://github.com/swisspost/design-system/pull/7866))

- Added guards in `<post-header>` and `<post-collapsible>`, to prevent JS animation functions from being executed on server side. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#6696](https://github.com/swisspost/design-system/pull/6696))

- Removed focus from collapsible when in collapsed state. (by [@myrta2302](https://github.com/myrta2302) with [#4309](https://github.com/swisspost/design-system/pull/4309))

- Added cypress eslint plugin to enable linting for all cypress folders and files. (by [@schaertim](https://github.com/schaertim) with [#5102](https://github.com/swisspost/design-system/pull/5102))

- Updated `<post-popovercontainer>` to fix a tooltip desynchronization issue when hovering quickly in and out. (by [@myrta2302](https://github.com/myrta2302) with [#6607](https://github.com/swisspost/design-system/pull/6607))
- Updated dependencies:
  - @swisspost/design-system-icons@10.0.0
  - @swisspost/design-system-styles@10.0.0

## 10.0.0-next.76

### Major Changes

- Removed the deprecated `headingLevel` property from the `post-accordion-item`. Also removed the autogenerated id, allowing for a custom, manually set id instead. (by [@alizedebray](https://github.com/alizedebray) with [#7949](https://github.com/swisspost/design-system/pull/7949))

- Updated the `post-date-picker` component:
  - An input is now needed for both inline and non-inline variants, allowing to set and read the value natively as well as accessing the native input and change event. The `selectedStartDate` and `selectedEndDate` have therefore been removed as well as the `postUpdateDates` event.
  - The `renderCellCallback` property has been renamed to `cellConfig` and the types it requires are now exported from our package.
  - The input mask behavior has also been improved to avoid incorrectly formatted dates. (by [@alizedebray](https://github.com/alizedebray) with [#7955](https://github.com/swisspost/design-system/pull/7955))

- Removed the `post-login-widget` component. The user menu can be built using the `post-menu` component by following the "Logged in" section in the header documentation. (by [@alizedebray](https://github.com/alizedebray) with [#7883](https://github.com/swisspost/design-system/pull/7883))

### Minor Changes

- Added scroll buttons to `post-tabs` to allow navigating overflowing tab items. When the tabs container overflows horizontally, previous and next buttons appear to scroll through the available tabs. The buttons are labelled via the required `text-prev-tab-items` and `text-next-tab-items` props, which default to `"Previous tab items"` and `"Next tab items"` respectively. (by [@myrta2302](https://github.com/myrta2302) with [#7494](https://github.com/swisspost/design-system/pull/7494))

- Updated `post-tabs` to support Server-Side Rendering. (by [@myrta2302](https://github.com/myrta2302) with [#7494](https://github.com/swisspost/design-system/pull/7494))

- Added the `post-side-navigation` component. (by [@leagrdv](https://github.com/leagrdv) and [@gfellerph](https://github.com/gfellerph) with [#7972](https://github.com/swisspost/design-system/pull/7972))

### Patch Changes

- Updated `post-tabs` component to the new Post Design. The `full-width` property has been removed as it is now enforced by design. (by [@myrta2302](https://github.com/myrta2302) with [#7494](https://github.com/swisspost/design-system/pull/7494))

- Added a check to prevent popup components such as `post-menu`, `post-popover`, and `post-tooltip` from being open without a target element being passed to the method. (by [@alizedebray](https://github.com/alizedebray) with [#7952](https://github.com/swisspost/design-system/pull/7952))

- Removed conflicting long press event from tooltips. As of now, tooltips are only supported for pointers and focused elements. Alternatively, use an information button (i) that triggers a popover, which is accessible for all users. The tooltip concept will be improved in a future release and remains partially inaccessible for touch devices. (by [@gfellerph](https://github.com/gfellerph) with [#7930](https://github.com/swisspost/design-system/pull/7930))

- Fixed range selection styles for 1.25dpr screens. (by [@myrta2302](https://github.com/myrta2302) with [#7980](https://github.com/swisspost/design-system/pull/7980))

- Fixed Header megadropdown bottom padding disappearing when scrolled. (by [@myrta2302](https://github.com/myrta2302) with [#7901](https://github.com/swisspost/design-system/pull/7901))

- Updated the `textCurrentLanguage` of the `post-language-menu` to accept the `{name}` placeholder. The previous `#name` placeholder can still be used but it is deprecated and will be removed in a future version. (by [@alizedebray](https://github.com/alizedebray) and [@alionazherdetska](https://github.com/alionazherdetska) with [#7882](https://github.com/swisspost/design-system/pull/7882))

- Updated the `post-number-input` to emit an input event when the value is changed via the plus and minus buttons. This fixes an issue in Angular where the changes were not detected by the form control assigned to the input element. (by [@alizedebray](https://github.com/alizedebray) with [#7946](https://github.com/swisspost/design-system/pull/7946))

- Added a `side-nav` slot to the `<post-header>` component, enabling support for side navigation in the Application header. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#7958](https://github.com/swisspost/design-system/pull/7958))
- Updated dependencies:
  - @swisspost/design-system-icons@10.0.0-next.76
  - @swisspost/design-system-styles@10.0.0-next.76

## 10.0.0-next.75

### Minor Changes

- Updated `post-closebutton` component to be SSR compatible. (by [@myrta2302](https://github.com/myrta2302) with [#7674](https://github.com/swisspost/design-system/pull/7674))

- Added Header variant for Internal Applications. (by [@myrta2302](https://github.com/myrta2302) and [@alizedebray](https://github.com/alizedebray) with [#7758](https://github.com/swisspost/design-system/pull/7758))

### Patch Changes

- Fixed issue where step numbers in `<post-stepper>` component fail to increment on iOS. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#7893](https://github.com/swisspost/design-system/pull/7893))

- Updated `post-pagination` component to support Server Side Rendering. (by [@myrta2302](https://github.com/myrta2302) with [#7682](https://github.com/swisspost/design-system/pull/7682))

- Fixed missing header border in High Contrast Mode. (by [@myrta2302](https://github.com/myrta2302) with [#7866](https://github.com/swisspost/design-system/pull/7866))

- Fixed current day text becoming invisible when hovering over it in range mode of the `post-date-picker` component. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#7927](https://github.com/swisspost/design-system/pull/7927))
- Updated dependencies:
  - @swisspost/design-system-icons@10.0.0-next.75
  - @swisspost/design-system-styles@10.0.0-next.75

## 10.0.0-next.74

### Patch Changes

- Fixed a regression where the `post-header` no longer remained expanded when a hidden control received focus. (by [@alizedebray](https://github.com/alizedebray) with [#7787](https://github.com/swisspost/design-system/pull/7787))

- Fixed `<post-stepper>` completed step connectors displaying with incorrect coloring. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#7831](https://github.com/swisspost/design-system/pull/7831))

- Fixed an issue in Firefox and Safari where the `post-breadcrumbs` items were always showing a menu even when the available space could fit all items inline. (by [@alizedebray](https://github.com/alizedebray) with [#7785](https://github.com/swisspost/design-system/pull/7785))

- Added a background color to the `post-menu` for it to always be white, even when used on a dark color-schemed palette. (by [@alizedebray](https://github.com/alizedebray) with [#7834](https://github.com/swisspost/design-system/pull/7834))

- Fixed `post-datepicker` input button color on dark mode. (by [@leagrdv](https://github.com/leagrdv) with [#7783](https://github.com/swisspost/design-system/pull/7783))
- Updated dependencies:
  - @swisspost/design-system-icons@10.0.0-next.74
  - @swisspost/design-system-styles@10.0.0-next.74

## 10.0.0-next.73

### Patch Changes

- Added horizontal scroll support to `post-banner` to prevent content from overflowing the banner's width. (by [@myrta2302](https://github.com/myrta2302) with [#7680](https://github.com/swisspost/design-system/pull/7680))

- Added a slight horizontal offset to the header logo as it shrinks on scroll, ensuring consistent alignment with the rest of the header content. (by [@alizedebray](https://github.com/alizedebray) with [#7756](https://github.com/swisspost/design-system/pull/7756))
- Updated dependencies:
  - @swisspost/design-system-styles@10.0.0-next.73
  - @swisspost/design-system-icons@10.0.0-next.73

## 10.0.0-next.72

### Minor Changes

- Updated the `<post-collapsible-trigger>` component to support nesting without id references. A `<post-collapsible>` can now be placed directly inside `<post-collapsible-trigger>` instead of using the `for` attribute. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#7727](https://github.com/swisspost/design-system/pull/7727))

- Added a progressbar component used to indicate that the user's request has been received and the application is making progress toward completing the requested action. (by [@alizedebray](https://github.com/alizedebray) with [#7657](https://github.com/swisspost/design-system/pull/7657))

### Patch Changes

- Fixed missing `role` and `aria-labelledby` attributes on `post-autocomplete`. (by [@myrta2302](https://github.com/myrta2302) with [#7672](https://github.com/swisspost/design-system/pull/7672))
- Updated dependencies:
  - @swisspost/design-system-styles@10.0.0-next.72
  - @swisspost/design-system-icons@10.0.0-next.72

## 10.0.0-next.71

### Major Changes

- Updated the `post-login-widget`:
  - The slot `unauthenticated` has been renamed to `login-link`.
  - The slot `authenticated` has been renamed to `user-links` and should now only contain the links to show in the user menu (list of `post-menu-item`) when the user is authenticated. The trigger of the user menu with the avatar and user name is now handled internally by the component and should not be implemented by the consumer anymore.
  - Added three required props for labels: `textUserMenu`, `textUserMenuTrigger` and `textCurrentUser`. (by [@leagrdv](https://github.com/leagrdv) with [#7602](https://github.com/swisspost/design-system/pull/7602))

- Removed the `userId` property from the `post-avatar` component as it is no longer working. (by [@leagrdv](https://github.com/leagrdv) with [#7626](https://github.com/swisspost/design-system/pull/7626))

### Minor Changes

- Added a bottom-sheet variant for the dialog component. (by [@JoaoSequeira489](https://github.com/JoaoSequeira489) with [#7546](https://github.com/swisspost/design-system/pull/7546))

- Increased browser coverage by adding `baseline widely available` query to the browserslistrc. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#7613](https://github.com/swisspost/design-system/pull/7613))

- Internalized `nanoid/non-secure` as a utility and removed the `nanoid` dependency, to get rid of `node:crypto` in the hydrate app. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#7660](https://github.com/swisspost/design-system/pull/7660))

- Updated the `post-datepicker` to be SSR compatible. (by [@myrta2302](https://github.com/myrta2302) with [#7434](https://github.com/swisspost/design-system/pull/7434))

### Patch Changes

- Removed the `language-tags` dependency used in the date-picker component to improve bundle size. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#7660](https://github.com/swisspost/design-system/pull/7660))

- Updated `post-popover`, `post-tooltip`, `post-menu`, `post-language-menu` and `post-autocomplete` components to constrain their height and enable vertical scrolling when the available viewport height is limited. (by [@myrta2302](https://github.com/myrta2302) with [#7679](https://github.com/swisspost/design-system/pull/7679))

- Added `sideEffects` field to the components and components-react package to improve tree-shaking. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#7660](https://github.com/swisspost/design-system/pull/7660))

- Updated `post-breadcrumbs` to wrap when the last item's content overflows. (by [@myrta2302](https://github.com/myrta2302) with [#7670](https://github.com/swisspost/design-system/pull/7670))

- Added missing RTL support for the inline datepicker. (by [@myrta2302](https://github.com/myrta2302) with [#7676](https://github.com/swisspost/design-system/pull/7676))

- Fixed import-time side effects in `post-tooltip-trigger` by lazy-loading `ally.js` and `long-press-event`. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#7660](https://github.com/swisspost/design-system/pull/7660))

- Updated the `post-breadcrumb-item` component to use the provided `url` directly as the `href`. Fixes an issue with incomplete URLs and aligns behavior with standard browser `href` handling. (by [@alizedebray](https://github.com/alizedebray) with [#7501](https://github.com/swisspost/design-system/pull/7501))

- Removed the hydrate app from Next.js client bundle, without loosing the capability to render declarative shadow DOM during SSR, by importing our server components into Next.js client components. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#7660](https://github.com/swisspost/design-system/pull/7660))
- Updated dependencies:
  - @swisspost/design-system-icons@10.0.0-next.71
  - @swisspost/design-system-styles@10.0.0-next.71

## 10.0.0-next.70

### Major Changes

- Updated `post-header` megadropdown to use a responsive grid layout, ensuring columns take up the available space regardless of their count across breakpoints.  
  The `<div class="row row-cols-1 row-cols-sm-2">` column wrapper switches to `<div class="post-megadropdown-grid">`, and the `col` class is dropped from each column div.

  BEFORE:

  ```html
  <post-megadropdown id="letters" text-close="Close" text-back="Back">
    <a class="post-megadropdown-overview" href="/letters">Overview Letters</a>
    <div class="row row-cols-1 row-cols-sm-2">
      <div class="col"></div>
      <div class="col"></div>
    </div>
  </post-megadropdown>
  ```

  AFTER:

  ```html
  <post-megadropdown id="letters" text-close="Close" text-back="Back">
    <a class="post-megadropdown-overview" href="/letters">Overview Letters</a>
    <div class="post-megadropdown-grid">
      <div></div>
      <div></div>
    </div>
  </post-megadropdown>
  ```

  (by [@myrta2302](https://github.com/myrta2302) with
  [#7479](https://github.com/swisspost/design-system/pull/7479))

### Minor Changes

- Added an optional prefooter section to the `post-footer` component. (by [@leagrdv](https://github.com/leagrdv) with [#7630](https://github.com/swisspost/design-system/pull/7630))

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-styles@10.0.0-next.70
  - @swisspost/design-system-icons@10.0.0-next.70

## 10.0.0-next.69

### Major Changes

- Changed the `post-stepper` component's **text-step-number** prop format from `Step #number:` to `Step {number}:`. (by [@leagrdv](https://github.com/leagrdv) with [#7581](https://github.com/swisspost/design-system/pull/7581))

- Removed palette class support from `post-tooltip`. The tooltip now always uses the accent palette and no longer requires or accepts a palette class. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#7544](https://github.com/swisspost/design-system/pull/7544))

### Minor Changes

- Added internationalization (i18n) to the date-picker component. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#7447](https://github.com/swisspost/design-system/pull/7447))

### Patch Changes

- Updated the styles for `post-tooltip` component to align with the new design specification. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#7544](https://github.com/swisspost/design-system/pull/7544))

- Fixed a scroll-triggered flickering issue in the `post-header` component when used in Angular applications. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#7599](https://github.com/swisspost/design-system/pull/7599))

- Prevented unintended page scroll when pressing `Home` key while navigating the `post-menu` component dropdown with keyboard. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#7624](https://github.com/swisspost/design-system/pull/7624))

- Fixed an issue where using the language menu would stop the header from collapsing when scrolling. (by [@alizedebray](https://github.com/alizedebray) with [#7445](https://github.com/swisspost/design-system/pull/7445))
- Updated dependencies:
  - @swisspost/design-system-icons@10.0.0-next.69
  - @swisspost/design-system-styles@10.0.0-next.69

## 10.0.0-next.68

### Minor Changes

- Added two props to the `post-breadcrumb-item`:
  - `label`: ARIA label, screen readers will use this instead of the breadcrumb item content.
  - `description`: ARIA description for additional context, read after the breadcrumb item content or `label`. (by [@leagrdv](https://github.com/leagrdv) with [#7271](https://github.com/swisspost/design-system/pull/7271))

- Added standalone entry points for the components-react package, to provide fine grained import options. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#7559](https://github.com/swisspost/design-system/pull/7559))

- Added a `description` property to enable aria-description on the `post-language-menu-item` component. (by [@alizedebray](https://github.com/alizedebray) with [#7470](https://github.com/swisspost/design-system/pull/7470))

- Added the `post-login-widget` component, which conditionally renders its authenticated or unauthenticated slot based on the KLP session API response. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#7580](https://github.com/swisspost/design-system/pull/7580))

### Patch Changes

- Visually separated active page state from open megadropdown state for `post-header` on desktop. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#7283](https://github.com/swisspost/design-system/pull/7283))

- Fixed expanding animation of collapsible/accordion to prevent content from overflowing during the opening phase. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#7526](https://github.com/swisspost/design-system/pull/7526))

- Added `reflect: true` to the `post-breadcrumb-item` props to ensure they are being correctly applied. (by [@leagrdv](https://github.com/leagrdv) with [#7271](https://github.com/swisspost/design-system/pull/7271))

- Removed the usage of StencilJS [build conditionals](https://stenciljs.com/docs/guides/build-conditionals) in utility modules and updated the generated react icon components imports, to avoid unwanted side-effects in Next.js projects. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#7559](https://github.com/swisspost/design-system/pull/7559))
- Updated dependencies:
  - @swisspost/design-system-icons@10.0.0-next.68
  - @swisspost/design-system-styles@10.0.0-next.68

## 10.0.0-next.67

### Minor Changes

- Added the `post-number-input` web component. (by [@leagrdv](https://github.com/leagrdv) with [#7415](https://github.com/swisspost/design-system/pull/7415))

- Added the autocomplete component. `<post-autocomplete>`, `<post-listbox>` and `<post-listbox-option>` are now experimentally ready to be used. A style refinement will follow. (by [@JoaoSequeira489](https://github.com/JoaoSequeira489) with [#7287](https://github.com/swisspost/design-system/pull/7287))

### Patch Changes

- Fixed the calendar toggle button icon appearing blue on Safari/iOS in the `post-date-picker`. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#7486](https://github.com/swisspost/design-system/pull/7486))

- Fix an issue where components were sometimes not correctly rendered on load because of an incorrect breakpoint found. (by [@alizedebray](https://github.com/alizedebray) with [#7483](https://github.com/swisspost/design-system/pull/7483))

- Fixed inconsistent flyout flipping on window resize for `post-popover`, `post-menu`, and `post-datepicker` when using `*-end` / `*-start` placement at non-integer DPR (e.g. 1.25). (by [@myrta2302](https://github.com/myrta2302) with [#7438](https://github.com/swisspost/design-system/pull/7438))

- Cleaned up layout gap caused by empty `grid-{1|2|3|4}` slots in the `<post-footer>` component on initial load in SSR environment. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#7507](https://github.com/swisspost/design-system/pull/7507))
- Updated dependencies:
  - @swisspost/design-system-icons@10.0.0-next.67
  - @swisspost/design-system-styles@10.0.0-next.67

## 10.0.0-next.66

### Minor Changes

- Updated `post-accordion` component to support Server-Side Rendering. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#7328](https://github.com/swisspost/design-system/pull/7328))

- Published `post-date-picker` web component. (by [@myrta2302](https://github.com/myrta2302) with [#7316](https://github.com/swisspost/design-system/pull/7316))

- Added an optional `selected-index` prop to the `post-stepper` to indicate the user's currently selected step. (by [@leagrdv](https://github.com/leagrdv) with [#7266](https://github.com/swisspost/design-system/pull/7266))

### Patch Changes

- Fixed a cumulative layout shift (CLS) when server-side rendering a one-pager header without a title and a local header part. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#7416](https://github.com/swisspost/design-system/pull/7416))
- Updated dependencies:
  - @swisspost/design-system-icons@10.0.0-next.66
  - @swisspost/design-system-styles@10.0.0-next.66

## 10.0.0-next.65

### Major Changes

- Removes the `post-card-control` web component. The component is now provided only as an HTML/CSS `.card-control` implementation. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#7026](https://github.com/swisspost/design-system/pull/7026))

### Patch Changes

- Patched the `post-linkarea` web component, so it can not only be used for click event delegation on interactive cards, but also for the newly implemented `.card-control` HTML/CSS component. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#7026](https://github.com/swisspost/design-system/pull/7026))

- Fixed a console warning for the `post-banner` component that appeared when dismissing it. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#7363](https://github.com/swisspost/design-system/pull/7363))

- Fixed the calculation of `post-breadcrumbs` item widths used to determine when concatenation is applied. (by [@leagrdv](https://github.com/leagrdv) with [#7275](https://github.com/swisspost/design-system/pull/7275))
- Updated dependencies:
  - @swisspost/design-system-icons@10.0.0-next.65
  - @swisspost/design-system-styles@10.0.0-next.65

## 10.0.0-next.64

### Minor Changes

- Updated `post-menu` component to support Server-Side Rendering. Fixed 'Cannot read properties of undefined (reading 'removeEventListener')' error in `post-popover` component. (by [@myrta2302](https://github.com/myrta2302) with [#7224](https://github.com/swisspost/design-system/pull/7224))

- Updated `post-stepper` component to support Server-Side Rendering. (by [@myrta2302](https://github.com/myrta2302) with [#7252](https://github.com/swisspost/design-system/pull/7252))

### Patch Changes

- Fixed the `post-back-to-top` button being overlaid by the `post-stepper` component. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#7321](https://github.com/swisspost/design-system/pull/7321))
- Updated dependencies:
  - @swisspost/design-system-icons@10.0.0-next.64
  - @swisspost/design-system-styles@10.0.0-next.64

## 10.0.0-next.63

### Patch Changes

- Fixed inconsistent resize behavior of the post-megadropdown component by preserving its open state when resizing between breakpoints. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#7001](https://github.com/swisspost/design-system/pull/7001))

- Fixed animation behavior when switching between open megadropdowns. The entry animation is now skipped if another megadropdown is already open. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#7001](https://github.com/swisspost/design-system/pull/7001))
- Updated dependencies:
  - @swisspost/design-system-icons@10.0.0-next.63
  - @swisspost/design-system-styles@10.0.0-next.63

## 10.0.0-next.62

### Minor Changes

- Updated `post-header` and its sub-components to support Server-Side Rendering. (by [@alizedebray](https://github.com/alizedebray) with [#7208](https://github.com/swisspost/design-system/pull/7208))

- Documented the `post-pagination` component and added design-token–based styles aligned with the design. (by [@leagrdv](https://github.com/leagrdv) with [#7163](https://github.com/swisspost/design-system/pull/7163))

### Patch Changes

- Added null guard in `post-back-to-top` component to prevent errors during SSR hydration. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#7213](https://github.com/swisspost/design-system/pull/7213))

- Refactored the `post-banner` styles to reduce the final compiled output size. (by [@alizedebray](https://github.com/alizedebray) with [#7204](https://github.com/swisspost/design-system/pull/7204))

- Fixed an accessibility violation in the `post-header` component on mobile where icon-only interactive elements were missing text alternatives. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#7241](https://github.com/swisspost/design-system/pull/7241))

- Updated global styles to prevent web components from being visible until they are fully loaded, avoiding unstyled flashes. (by [@alizedebray](https://github.com/alizedebray) with [#7179](https://github.com/swisspost/design-system/pull/7179))
- Updated dependencies:
  - @swisspost/design-system-icons@10.0.0-next.62
  - @swisspost/design-system-styles@10.0.0-next.62

## 10.0.0-next.61

### Patch Changes

- Added null guard when reading step label during initial render. (by [@leagrdv](https://github.com/leagrdv) with [#7097](https://github.com/swisspost/design-system/pull/7097))

- Fixed focus being applied to hidden items across multiple components. (by [@alizedebray](https://github.com/alizedebray) with [#7075](https://github.com/swisspost/design-system/pull/7075))

- Added foreground and background color transitions to `post-avatar` component. (by [@alizedebray](https://github.com/alizedebray) with [#7072](https://github.com/swisspost/design-system/pull/7072))
- Updated dependencies:
  - @swisspost/design-system-icons@10.0.0-next.61
  - @swisspost/design-system-styles@10.0.0-next.61

## 10.0.0-next.60

### Minor Changes

- Updated the `post-closebutton` component with new `size` and `position` properties and revised styles. The component is now intended to be absolutely positioned in the top-right corner of the element it closes. (by [@alizedebray](https://github.com/alizedebray) with [#6948](https://github.com/swisspost/design-system/pull/6948))

### Patch Changes

- Fixed the timing of the `postToggle` event in `post-collapsible` component, ensuring it is emitted before the transition. (by [@alizedebray](https://github.com/alizedebray) with [#7074](https://github.com/swisspost/design-system/pull/7074))
- Updated dependencies:
  - @swisspost/design-system-icons@10.0.0-next.60
  - @swisspost/design-system-styles@10.0.0-next.60

## 10.0.0-next.59

### Patch Changes

- Updated the focus behavior of the `post-linkarea` component. It now displays a focus ring when the contained link is focused, while links inside a `post-linkarea` no longer show their own focus ring. (by [@alizedebray](https://github.com/alizedebray) with [#7002](https://github.com/swisspost/design-system/pull/7002))
- Updated dependencies:
  - @swisspost/design-system-icons@10.0.0-next.59
  - @swisspost/design-system-styles@10.0.0-next.59

## 10.0.0-next.58

### Patch Changes

- Fixed the business sectors list wrapping in the `post-footer` component. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#7010](https://github.com/swisspost/design-system/pull/7010))

- Fixed the burger menu button in the `post-header` component not updating its state correctly on the first click. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#7014](https://github.com/swisspost/design-system/pull/7014))

- Fixed the fade-in behavior in the `post-tabs` component, so tab-panels are always correctly showing. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#7007](https://github.com/swisspost/design-system/pull/7007))

- Fixed teaser card markup by applying the `.card` class directly to the `post-linkarea` element. (by [@hugomslv](https://github.com/hugomslv) with [#6955](https://github.com/swisspost/design-system/pull/6955))
- Updated dependencies:
  - @swisspost/design-system-icons@10.0.0-next.58
  - @swisspost/design-system-styles@10.0.0-next.58

## 10.0.0-next.57

### Minor Changes

- Updated the `post-language-menu` accessible description to use a template with a `#name` placeholder, which is dynamically replaced with the selected language name. (by [@myrta2302](https://github.com/myrta2302) with [#6923](https://github.com/swisspost/design-system/pull/6923))

- Enabled the open animation for the `<post-tooltip>` component. (by [@myrta2302](https://github.com/myrta2302) with [#6821](https://github.com/swisspost/design-system/pull/6821))

- Enabled pop-in animations for the concatenated `post-breadcrumbs`, the `post-language-menu`, and the header's user menu components. (by [@myrta2302](https://github.com/myrta2302) with [#6579](https://github.com/swisspost/design-system/pull/6579))

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-icons@10.0.0-next.57
  - @swisspost/design-system-styles@10.0.0-next.57

## 10.0.0-next.56

### Major Changes

- Updated `post-header` to prevent unnecessary h-tags. An h-tag can now only be used for the header title in microsite or one-page variants, other elements no longer use h-tags. (by [@alizedebray](https://github.com/alizedebray) with [#6693](https://github.com/swisspost/design-system/pull/6693))

- Renamed `post-tabs` parts to avoid naming confusions with other components.
  - `::part(tabs)` is now `::part(post-tabs)`.
  - `::part(content)` is now `::part(post-tabs-content)`. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#6806](https://github.com/swisspost/design-system/pull/6806))

- Updated the `post-accordion` and `post-accordion-item` styles to fully align with the design specification. As part of this cleanup, the `accordion-item` part has been removed from `post-accordion-item`. The component’s styles can now be customized directly by targeting the host or by using the exposed parts for the trigger button and body elements (e.g., `::part(post-accordion-body) { ... }`). (by [@oliverschuerch](https://github.com/oliverschuerch) with [#6676](https://github.com/swisspost/design-system/pull/6676))

- Integrated the burger menu button into the `<post-header>` by removing the previous `post-togglebutton` slot and introducing the required `textMenu` prop. (by [@myrta2302](https://github.com/myrta2302) with [#6801](https://github.com/swisspost/design-system/pull/6801))

- Added a required `caption` property to the `post-mainnavigation` component for the accessible name of the navigation landmark. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#6841](https://github.com/swisspost/design-system/pull/6841))

- ### Renamed the following component props

  #### post-back-to-top
  - `label` → `textBackToTop`

  #### post-breadcrumbs
  - `menuLabel` → `textMoreItems`
  - `label` → `textBreadcrumbs`
  - `homeText` → `textHome`

  #### post-footer
  - `label` → `textFooter`

  #### post-language-menu
  - `caption` → `textChangeLanguage`
  - `description` → `textCurrentLanguage`

  #### post-main-navigation
  - `caption` → `textMain`

  #### post-pagination
  - `labelLast` → `textLast`
  - `labelFirst` → `textFirst`
  - `labelPage` → `textPage`
  - `labelNext` → `textNext`
  - `labelPrevious` → `textPrevious`

  #### post-popover
  - `closeButtonCaption` → `textClose`

  #### post-stepper
  - `activeStepLabel` → `textStepNumber`
  - `completedLabel` → `textCompletedStep`
  - `currentLabel` → `textCurrentStep` (by [@myrta2302](https://github.com/myrta2302) with [#6894](https://github.com/swisspost/design-system/pull/6894))

- Update the `post-megadropdown` to allow full customization of its content. The `post-megadropdown` can now contain any HTML elements, not just lists of links.

  As a result, list styling is no longer applied automatically.
  If you want a properly styled list of links, you must now add the required `post-megadropdown-*` classes to the corresponding elements yourself.

  BEFORE:

  ```html
  <post-megadropdown id="packages" label-close="Close" label-back="Back">
    <a class="post-megadropdown-overview" href="/packages">Overview Packages</a>
    <post-list>
      <p>Send packages</p>
      <post-list-item><a href="/sch">Packages Switzerland</a></post-list-item>
      <post-list-item><a href="/kl">Small goods international</a></post-list-item>
    </post-list>
    <post-list>
      <p><a href="/step-by-step">Step by step</a></p>
      <post-list-item><a href="/sch">Packages Switzerland</a></post-list-item>
      <post-list-item><a href="/kl">Small goods international</a></post-list-item>
    </post-list>
  </post-megadropdown>
  ```

  AFTER:

  ````html
  <post-megadropdown id="packages" label-close="Close" label-back="Back">
    <a class="post-megadropdown-overview" href="/packages">Overview Packages</a>
    <div class="row row-cols-1 row-cols-sm-2">
      <div class="col">
        <p class="post-megadropdown-list-title" id="send-packages">Send packages</p>
        <ul class="post-megadropdown-list" aria-labelledby="send-packages">
          <li><a href="/sch">Packages Switzerland</a></li>
          <li><a href="/kl">Small goods international</a></li>
        </ul>
      </div>
      <div class="col">
        <a class="post-megadropdown-list-title" id="step-by-step-packages" href="/step-by-step"
          >Step by step</a
        >
        <ul class="post-megadropdown-list" aria-labelledby="step-by-step-packages">
          <li><a href="/sch">Packages Switzerland</a></li>
          <li><a href="/kl">Small goods international</a></li>
        </ul>
      </div>
    </div>
  </post-megadropdown>
  ``` (by [@alizedebray](https://github.com/alizedebray) with
  [#6891](https://github.com/swisspost/design-system/pull/6891))
  ````

- Renamed slots in the `post-header` component for improved clarity and consistency. The following slots have been renamed:
  - `target-group` → `audience`
  - `global-controls` → `global-nav-primary`
  - `meta-navigation` → `global-nav-secondary`
  - `post-language-switch` → `language-menu`
  - `global-login` → `post-login`
  - `post-mainnavigation` → `main-nav`

  All slot names must be updated in existing implementations to ensure header components render correctly. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#6780](https://github.com/swisspost/design-system/pull/6780))

- Updated the `post-megadropdown` component to no longer use named slots, it now provides only a default slot for its content. The close and back buttons are built into the component and are configured using the `labelClose` and `labelBack` properties instead of slotted markup.
  To preserve styling, the overview link should use the `.post-megadropdown-overview` class.

  BEFORE:

  ```html
  <post-megadropdown>
    <button slot="back-button" class="btn btn-tertiary px-0 btn-sm">
      <post-icon name="arrowleft"></post-icon>
      Back
    </button>
    <post-closebutton slot="close-button">Close</post-closebutton>
    <a slot="post-megadropdown-overview" href="/letters">Overview Letters</a>
    <!-- Mega drop-down links -->
  </post-megadropdown>
  ```

  AFTER:

  ````html
  <post-megadropdown label-close="Close" label-back="Back">
    <a class="post-megadropdown-overview" href="/letters">Overview Letters</a>
    <!-- Mega drop-down links -->
  </post-megadropdown>
  ``` (by [@alizedebray](https://github.com/alizedebray) with
  [#6813](https://github.com/swisspost/design-system/pull/6813))
  ````

- Renamed `post-menu` parts to avoid naming confusions with other components.
  - `::part(menu)` is now `::part(post-menu)`. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#6806](https://github.com/swisspost/design-system/pull/6806))

- Removed `local-controls` and `navigation-controls` slots from the `post-header` component. Use the new `local-nav` slot for all application-specific controls. (by [@alizedebray](https://github.com/alizedebray) with [#6747](https://github.com/swisspost/design-system/pull/6747))

- Renamed language components for improved semantic clarity:
  - `post-language-switch` → `post-language-menu`
  - `post-language-option` → `post-language-menu-item`

  Component tags must be updated accordingly. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#6773](https://github.com/swisspost/design-system/pull/6773))

- Simplified the `post-footer` component by removing the `post-list` and `post-list-item`. The footer now only uses simple `ul` and `li` tags. (by [@leagrdv](https://github.com/leagrdv) with [#6740](https://github.com/swisspost/design-system/pull/6740))

- Renamed `post-accordion-item` parts to avoid naming confusions with other components.
  - `::part(button)` is now `::part(post-accordion-button)`.
  - `::part(body)` is now `::part(post-accordion-body)`. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#6676](https://github.com/swisspost/design-system/pull/6676))

- Refactored `<post-tabs>` component:
  - Renamed `post-tab-header` component to `post-tab-item`
  - Renamed `panel` property to `name` in `post-tab-item` component
  - Renamed `name` property to `for` in `post-tab-panel` component
  - Renamed `activePanel` property to `activeTab` in `post-tabs` component

  BEFORE:

  ```html
  <post-tabs active-panel="first">
    <post-tab-header panel="first">First tab</post-tab-header>
    <post-tab-header panel="second">Second tab</post-tab-header>
    <post-tab-header panel="third">Third tab</post-tab-header>

    <post-tab-panel name="first"> This is the content of the first tab. </post-tab-panel>
    <post-tab-panel name="second"> This is the content of the second tab. </post-tab-panel>
    <post-tab-panel name="third"> This is the content of the third tab. </post-tab-panel>
  </post-tabs>
  ```

  AFTER:

  ````html
  <post-tabs active-tab="first">
    <post-tab-item name="first">First tab</post-tab-item>
    <post-tab-item name="second">Second tab</post-tab-item>
    <post-tab-item name="third">Third tab</post-tab-item>

    <post-tab-panel for="first"> This is the content of the first tab. </post-tab-panel>
    <post-tab-panel for="second"> This is the content of the second tab. </post-tab-panel>
    <post-tab-panel for="third"> This is the content of the third tab. </post-tab-panel>
  </post-tabs>
  ``` (by [@alionazherdetska](https://github.com/alionazherdetska) with
  [#6350](https://github.com/swisspost/design-system/pull/6350))
  ````

### Minor Changes

- Added navigation variant to the `post-tabs` component, enabling anchor-based navigation. The component now automatically detects whether `post-tab-item` elements contain anchor links and switches between panels and navigation variants accordingly. The `aria-current="page"` attribute must be manually added to the anchor element representing the current page to ensure proper styling and accessibility. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#6350](https://github.com/swisspost/design-system/pull/6350))

### Patch Changes

- Fixed a header specific issue with a large visual impact. Because of the issue, the component ended up in an incorrect visual state, when the focussed element within (e.g. the burger-menu-toggle), was removed from the DOM during a viewport resize event. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#6911](https://github.com/swisspost/design-system/pull/6911))

- Removed `tabindex="0"` from the `post-linkarea` component. The link area is mouse-only and should not be focusable, only the button it contains can receive keyboard focus. (by [@alizedebray](https://github.com/alizedebray) with [#6937](https://github.com/swisspost/design-system/pull/6937))

- Fixed console error "Cannot read properties of undefined" appearing when using the `post-stepper` component. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#6685](https://github.com/swisspost/design-system/pull/6685))

- Updated the `<post-popover-trigger>` component, to provide the ability to wrap it around the `<post-popover>` element, instead of using the `id` and `for` attribute references. (by [@myrta2302](https://github.com/myrta2302) with [#6626](https://github.com/swisspost/design-system/pull/6626))

- Updated the `<post-header>` component to show the local-header when the mobile menu is open and the page is scrolled. (by [@myrta2302](https://github.com/myrta2302) with [#6758](https://github.com/swisspost/design-system/pull/6758))

- Updated `<post-header>` to reset scroll when mobile menu is closed. (by [@myrta2302](https://github.com/myrta2302) with [#6852](https://github.com/swisspost/design-system/pull/6852))

- Updated `post-closebutton` focus styles to always match other buttons, ensuring a consistent focus ring. (by [@alizedebray](https://github.com/alizedebray) with [#6939](https://github.com/swisspost/design-system/pull/6939))

- Fixed burger menu scrolling when a navigation megadropdown is open. (by [@myrta2302](https://github.com/myrta2302) with [#6772](https://github.com/swisspost/design-system/pull/6772))

- Added High Contrast border around the arrow element used in tooltip and popover components. (by [@myrta2302](https://github.com/myrta2302) with [#6623](https://github.com/swisspost/design-system/pull/6623))

- Fixed the `post-accordion-item` button arrow by rotating it 180 degrees so it meets the design requirements. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#6676](https://github.com/swisspost/design-system/pull/6676))

- Added guards in `post-header` and `post-collapsible`, to prevent JS animation functions from being executed on server side. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#6696](https://github.com/swisspost/design-system/pull/6696))

- Fixed a Firefox-specific rendering engine (Gecko) issue on mobile and tablet related to position sticky, that causes the global header to be positioned incorrectly when invisible child elements receive focus on a scrolled page. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#6910](https://github.com/swisspost/design-system/pull/6910))

- Updated the animation of the header mega drop-downs and burger menu. (by [@myrta2302](https://github.com/myrta2302) with [#6758](https://github.com/swisspost/design-system/pull/6758))
- Updated dependencies:
  - @swisspost/design-system-icons@10.0.0-next.56
  - @swisspost/design-system-styles@10.0.0-next.56

## 10.0.0-next.55

### Major Changes

- Renamed the `toggleMobileMenu` method in the `post-header` component to `toggleBurgerMenu` for clearer and device-agnostic naming. (by [@alizedebray](https://github.com/alizedebray) with [#6512](https://github.com/swisspost/design-system/pull/6512))

- Removed the default slot from the `post-header` component. Content previously placed in the default slot should now be assigned to the `local-controls` slot. (by [@alizedebray](https://github.com/alizedebray) with [#6512](https://github.com/swisspost/design-system/pull/6512))

- Removed the `slot` attribute from the `post-mainnavigation` host. The slot must now be added manually to position the `post-mainnavigation` correctly within the `post-header` component. (by [@alizedebray](https://github.com/alizedebray) with [#6512](https://github.com/swisspost/design-system/pull/6512))

- Removed `--post-local-header-top` custom properties from the `post-header` component because the local header is no longer a positioned element. (by [@alizedebray](https://github.com/alizedebray) with [#6512](https://github.com/swisspost/design-system/pull/6512))

### Minor Changes

- Removed the HTML stepper component and replaced it with new `post-stepper` and `post-stepper-item` web components. (by [@leagrdv](https://github.com/leagrdv) with [#6502](https://github.com/swisspost/design-system/pull/6502))

### Patch Changes

- Added the CSS variable `--post-tooltip-max-width` that enables configuring the max-width of the `post-tooltip` component. (by [@leagrdv](https://github.com/leagrdv) with [#6632](https://github.com/swisspost/design-system/pull/6632))

- Fixed components with missing required properties during hydration phase, when used nested in other components in a SSR environment. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#6635](https://github.com/swisspost/design-system/pull/6635))

- Fixed console error appearing when toggling `post-collapsible` component. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#6611](https://github.com/swisspost/design-system/pull/6611))

- Corrected offset of the outline of focused elements in the `post-language-option` and `post-mainnavigation`. (by [@leagrdv](https://github.com/leagrdv) with [#6584](https://github.com/swisspost/design-system/pull/6584))
- Updated dependencies:
  - @swisspost/design-system-icons@10.0.0-next.55
  - @swisspost/design-system-styles@10.0.0-next.55

## 10.0.0-next.54

### Minor Changes

- Updated the `post-header` to use aria-current="location" for active header links outside main navigation to improve accessibility. (by [@myrta2302](https://github.com/myrta2302) with [#6566](https://github.com/swisspost/design-system/pull/6566))

### Patch Changes

- Updated `post-popovercontainer` to fix a tooltip desynchronization issue when hovering quickly in and out. (by [@myrta2302](https://github.com/myrta2302) with [#6607](https://github.com/swisspost/design-system/pull/6607))
- Updated dependencies:
  - @swisspost/design-system-icons@10.0.0-next.54
  - @swisspost/design-system-styles@10.0.0-next.54

## 10.0.0-next.53

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-styles@10.0.0-next.53
  - @swisspost/design-system-icons@10.0.0-next.53

## 10.0.0-next.52

### Major Changes

- Added a new required `label` prop for the accessible name of `<post-breadcrumbs>` and made its `homeText` prop required. Made the `<post-rating>` label prop required. (by [@myrta2302](https://github.com/myrta2302) with [#6487](https://github.com/swisspost/design-system/pull/6487))

- Introduced `<post-popover-trigger>` web component to replace the previous `data-popover-target` implementation. (by [@myrta2302](https://github.com/myrta2302) with [#6209](https://github.com/swisspost/design-system/pull/6209))

### Minor Changes

- Added a slot to the `post-megadropdown` component to support an optional “overview link” above the other links. This allows users to include a top-level link for each megadropdown, enabling navigation to the overview page. (by [@leagrdv](https://github.com/leagrdv) with [#6513](https://github.com/swisspost/design-system/pull/6513))

### Patch Changes

- Replaced `Post Icons` with their corresponding `UI Icon` equivalents across the package to align icon usage with the current design guidelines. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#6217](https://github.com/swisspost/design-system/pull/6217))

- Added the megadropdown overview link into the list of focusable elements in the `post-megadropdown`. (by [@leagrdv](https://github.com/leagrdv) with [#6557](https://github.com/swisspost/design-system/pull/6557))

- Added styles to center the `post-closebutton` button within its container. (by [@myrta2302](https://github.com/myrta2302) with [#6526](https://github.com/swisspost/design-system/pull/6526))

- Fixed an issue with dependency managemant around @stencil/core. This package no longer has to be installed as a dependency by projects using the Design System Components or Components Angular packages as it's now declared a dependency of the components package (was a devDependency before). (by [@gfellerph](https://github.com/gfellerph) with [#6554](https://github.com/swisspost/design-system/pull/6554))
- Updated dependencies:
  - @swisspost/design-system-icons@10.0.0-next.52
  - @swisspost/design-system-styles@10.0.0-next.52

## 10.0.0-next.51

### Patch Changes

- Adjusted the `post-menu-item` icon size. (by [@leagrdv](https://github.com/leagrdv) with [#6504](https://github.com/swisspost/design-system/pull/6504))
- Updated dependencies:
  - @swisspost/design-system-icons@10.0.0-next.51
  - @swisspost/design-system-styles@10.0.0-next.51

## 10.0.0-next.50

### Major Changes

- The label property for `<post-menu>` component was made required for accessibility compliance. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#6417](https://github.com/swisspost/design-system/pull/6417))

- Added required `menu-label` property to the `<post-breadcrumbs>` component. This accessible label is used for the dropdown menu when breadcrumb items are concatenated. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#6417](https://github.com/swisspost/design-system/pull/6417))

- Reorganized Global Header structure: introduced `global-controls` and `global-login` slots. Search button must now be placed in the `global-controls` slot, login button or user menu component in the `global-login` slot. Updated documentation and Storybook examples to reflect the new structure. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#6422](https://github.com/swisspost/design-system/pull/6422))

### Minor Changes

- Added the `button-type` property to the `post-closebutton` to allow users to override the default button type. (by [@leagrdv](https://github.com/leagrdv) with [#6361](https://github.com/swisspost/design-system/pull/6361))

- Added the user menu for logged in users in the `post-header` component. (by [@leagrdv](https://github.com/leagrdv) with [#6402](https://github.com/swisspost/design-system/pull/6402))

- Updated the `<post-header>` component by adding a new slot for auxiliary navigation links on the right side of the main-navigation. (by [@myrta2302](https://github.com/myrta2302) with [#6421](https://github.com/swisspost/design-system/pull/6421))

### Patch Changes

- Updated styles of the `post-menu-item` component, which is used in both the new user menu and the `post-breadcrumbs` dropdown menu when breadcrumb items are concatenated. (by [@leagrdv](https://github.com/leagrdv) with [#6402](https://github.com/swisspost/design-system/pull/6402))

- Enhanced the header navigation behavior to keep parent item styles in sync when `aria-current="page"` changes dynamically after load. (by [@myrta2302](https://github.com/myrta2302) with [#6381](https://github.com/swisspost/design-system/pull/6381))

- Removed the hover border color from `post-avatar` to maintain design consistency. (by [@leagrdv](https://github.com/leagrdv) with [#6402](https://github.com/swisspost/design-system/pull/6402))
- Updated dependencies:
  - @swisspost/design-system-icons@10.0.0-next.50
  - @swisspost/design-system-styles@10.0.0-next.50

## 10.0.0-next.49

### Major Changes

- Removed support for multiple links in the `post-linkarea` component; it now throws an error if more than one link is detected in the slotted content. (by [@leagrdv](https://github.com/leagrdv) with [#6324](https://github.com/swisspost/design-system/pull/6324))

### Minor Changes

- Added a new component-names.json file, which contains a list of all components the package is outputting. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#6199](https://github.com/swisspost/design-system/pull/6199))

### Patch Changes

- Added styles to highlight the current navigation item marked with `aria-current="page"` and its potential parent item in the header main navigation. (by [@myrta2302](https://github.com/myrta2302) with [#6216](https://github.com/swisspost/design-system/pull/6216))

- Updated the `<post-accordion-item>` component to enforce a top border in all use cases. (by [@hugomslv](https://github.com/hugomslv) with [#6151](https://github.com/swisspost/design-system/pull/6151))

- Fixed accessibility issue in the `<post-breadcrumbs>` component by wrapping breadcrumb items in `<li>` elements. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#6294](https://github.com/swisspost/design-system/pull/6294))

- Fixed the `post-header` component to consistently omit the title container when no title is defined across all configurations. (by [@alizedebray](https://github.com/alizedebray) with [#6244](https://github.com/swisspost/design-system/pull/6244))

- Refactored icon path to improve readability and maintain correct handling of multiple sources. (by [@myrta2302](https://github.com/myrta2302) with [#6220](https://github.com/swisspost/design-system/pull/6220))

- Improved `<post-avatar>` markup and added a `description` prop to allow users to provide additional context to the component. (by [@myrta2302](https://github.com/myrta2302) with [#6092](https://github.com/swisspost/design-system/pull/6092))

- Updated `<post-menu>` and `<post-menu-item>` to prevent accessibility roles from being announced before the menu content is visible, and to ensure correct focus behavior on menu items during keyboard navigation when NVDA is running.  
  Removed the obsolete `role="menuitem"` from `<post-language-switch>. `<post-language-option>`now assigns`role="listitem"`in case of`variant="list"`, to ensure a correct reference relationship.

  Updated the `<post-breadcrumbs>` component by removing an `aria-label` set on the trigger wrapper `<div>`, which was causing an accessibility error. Also added `role="none"` to the wrapper div to reflect its presentational purpose. (by [@myrta2302](https://github.com/myrta2302) with [#6042](https://github.com/swisspost/design-system/pull/6042))

- Updated dependencies:
  - @swisspost/design-system-icons@10.0.0-next.49
  - @swisspost/design-system-styles@10.0.0-next.49

## 10.0.0-next.48

### Minor Changes

- Added the `/components` entry point, which can be used to consume standalone, none lazy-loading components. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#6140](https://github.com/swisspost/design-system/pull/6140))

### Patch Changes

- Updated `<post-avatar>` to handle errors if no Gravatar is found. (by [@myrta2302](https://github.com/myrta2302) with [#5860](https://github.com/swisspost/design-system/pull/5860))
- Updated dependencies:
  - @swisspost/design-system-icons@10.0.0-next.48
  - @swisspost/design-system-styles@10.0.0-next.48

## 10.0.0-next.47

### Major Changes

- Removed the `dismissible` and `dismissLabel` properties from the `post-banner` component. Dismiss functionality now only requires assigning a `post-closebutton` to the new `close-button` slot. (by [@alizedebray](https://github.com/alizedebray) with [#6108](https://github.com/swisspost/design-system/pull/6108))

### Minor Changes

- Added a `postClick` event and accessibility checks to the `post-closebutton` component. (by [@alizedebray](https://github.com/alizedebray) with [#6108](https://github.com/swisspost/design-system/pull/6108))

### Patch Changes

- Updated the `post-banner` icons. (by [@alizedebray](https://github.com/alizedebray) with [#6078](https://github.com/swisspost/design-system/pull/6078))

- Updated `post-back-to-top` button to not be visible during browser overscroll bounce effect. (by [@myrta2302](https://github.com/myrta2302) with [#6105](https://github.com/swisspost/design-system/pull/6105))

- Updated the arrow placement of the `<post-tooltip>` to fix the layout issue. (by [@leagrdv](https://github.com/leagrdv) with [#6157](https://github.com/swisspost/design-system/pull/6157))
- Updated dependencies:
  - @swisspost/design-system-styles@10.0.0-next.47
  - @swisspost/design-system-icons@10.0.0-next.47

## 10.0.0-next.46

### Major Changes

- Simplified the banner and toast components:
  - Removed the `icon` property; icons are no longer configurable
  - Removed the `neutral` variant; the default is now `info`
  - Renamed the `danger` variant to `error` (by [@alizedebray](https://github.com/alizedebray) with [#6063](https://github.com/swisspost/design-system/pull/6063))

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-icons@10.0.0-next.46
  - @swisspost/design-system-styles@10.0.0-next.46

## 10.0.0-next.45

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-icons@10.0.0-next.45
  - @swisspost/design-system-styles@10.0.0-next.45

## 10.0.0-next.44

### Minor Changes

- Enabled use of the `post-header` component without requiring a `post-mainnavigation`. (by [@alizedebray](https://github.com/alizedebray) with [#5933](https://github.com/swisspost/design-system/pull/5933))

### Patch Changes

- Updated `<post-tooltip>` by moving the `role` attribute from the `<post-tooltip>` to the nested `<post-popovercontainer>` component to improve accessibility. (by [@myrta2302](https://github.com/myrta2302) with [#5551](https://github.com/swisspost/design-system/pull/5551))
- Updated dependencies:
  - @swisspost/design-system-icons@10.0.0-next.44
  - @swisspost/design-system-styles@10.0.0-next.44

## 10.0.0-next.43

### Major Changes

- The `back-button` slot has been completely removed from the `<post-mainnavigation>` in the `<post-header>` component. If you currently have a `back-button` inside `<post-mainnavigation>`, you must remove it entirely as this is no longer supported. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#5899](https://github.com/swisspost/design-system/pull/5899))

- Removed the `post-tag` component. The `tag` component can be used instead. (by [@schaertim](https://github.com/schaertim) with [#5764](https://github.com/swisspost/design-system/pull/5764))

### Minor Changes

- Added a `full-width` property to the `post-tabs` component to allow the tabs container to span the full screen width. (by [@myrta2302](https://github.com/myrta2302) with [#5736](https://github.com/swisspost/design-system/pull/5736))

- Added the `target group` css component within the `post-header` component. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#5687](https://github.com/swisspost/design-system/pull/5687))

### Patch Changes

- Updated `post-tooltip` and `post-popover` components: added `.palette` class in the documentation examples and overrode default `popovercontainer` styles in both components. (by [@alizedebray](https://github.com/alizedebray) with [#5250](https://github.com/swisspost/design-system/pull/5250))

- Updated `<post-header>` component styles to align with design specifications. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#5903](https://github.com/swisspost/design-system/pull/5903))

- Fixed a bug where `<post-megadropdown>` component retained its expanded state inside `<post-header>` when switching from desktop to mobile view. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#5747](https://github.com/swisspost/design-system/pull/5747))

- Fixed a regression causing breakpoint-related errors in the `post-header`, `post-footer` and `post-megadropdown` components. (by [@alizedebray](https://github.com/alizedebray) with [#5965](https://github.com/swisspost/design-system/pull/5965))
- Updated dependencies:
  - @swisspost/design-system-icons@10.0.0-next.43
  - @swisspost/design-system-styles@10.0.0-next.43

## 10.0.0-next.42

### Patch Changes

- Moved `@swisspost/design-system-eslint` from `dependencies` to `devDependencies`. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#5835](https://github.com/swisspost/design-system/pull/5835))
- Updated dependencies:
  - @swisspost/design-system-styles@10.0.0-next.42
  - @swisspost/design-system-icons@10.0.0-next.42

## 10.0.0-next.41

### Major Changes

- Renamed the custom event `postBreakpoint:name` to `postBreakpoint:device`. (by [@alizedebray](https://github.com/alizedebray) with [#5739](https://github.com/swisspost/design-system/pull/5739))

### Patch Changes

- Fixed visual gap regression in `<post-header>` component during initial page load. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#5772](https://github.com/swisspost/design-system/pull/5772))

- Improved accessibility of the `post-language-switch` component by adding ARIA roles to trigger Screen Readers' focus mode navigation. (by [@myrta2302](https://github.com/myrta2302) with [#5578](https://github.com/swisspost/design-system/pull/5578))

- Fixed `<post-header>` component overlapping content on tablet and mobile devices. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#5826](https://github.com/swisspost/design-system/pull/5826))

- Updated `post-tooltip-trigger` and `post-menu-trigger` components to prevent errors when they do not contain an internal HTML element. (by [@myrta2302](https://github.com/myrta2302) with [#5591](https://github.com/swisspost/design-system/pull/5591))

- Improved URL handling in `post-icon` component:
  - Enhanced URL construction to properly handle both absolute and relative URLs
  - Fixed slug detection to correctly identify root paths ("/") as valid slugs
  - Maintained priority order for URL sources: base property > base tag > data-post-icon-base meta attribute (by [@schaertim](https://github.com/schaertim) with [#5109](https://github.com/swisspost/design-system/pull/5109))

- Enhanced accessibility of `post-language-switch` component by replacing `aria-labels` with `visually-hidden` spans and properly assigning semantic `role` attributes. (by [@myrta2302](https://github.com/myrta2302) with [#5350](https://github.com/swisspost/design-system/pull/5350))
- Updated dependencies:
  - @swisspost/design-system-icons@10.0.0-next.41
  - @swisspost/design-system-styles@10.0.0-next.41

## 10.0.0-next.40

### Minor Changes

- Updated the `post-footer` component to support fewer than four columns of links, allowing flexibility in the number of `grid-*` slots used. (by [@alizedebray](https://github.com/alizedebray) with [#5724](https://github.com/swisspost/design-system/pull/5724))

### Patch Changes

- Fixed a typo in the render function of the `post-footer` to use the correct `post-accordion` component. (by [@leagrdv](https://github.com/leagrdv) with [#5723](https://github.com/swisspost/design-system/pull/5723))

- Fixed the `post-accordion-item` chevron no longer rotating. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#5719](https://github.com/swisspost/design-system/pull/5719))
- Updated dependencies:
  - @swisspost/design-system-styles@10.0.0-next.40
  - @swisspost/design-system-icons@10.0.0-next.40

## 10.0.0-next.39

### Major Changes

- Improved `post-header` component responsive behavior for better mobile and desktop experience. Removed `postUpdateDevice` event as part of internal refactoring - if you were listening to this event in your application, you'll need to remove those event listeners. Fixed a bug causing the `post-mainnavigation` to misplace after resizing from tablet to desktop and then back to tablet. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#5490](https://github.com/swisspost/design-system/pull/5490))

- Updated the following props to be `required`:
  - `post-breadcrumbs`: `homeUrl` is now required.
  - `post-collabpsible-trigger`: `for` is now required.
  - `post-language-switch`: `caption` and `description` are now required.
  - `post-tab-header`: `panel` is now required.
  - `post-tab-panel`: `name` is now required. (by [@myrta2302](https://github.com/myrta2302) with [#5469](https://github.com/swisspost/design-system/pull/5469))

- Added the styles responsible for preventing fouc (flashes of unstyled content) for web-, angular- and react-components in the respective component packages:
  - `@swisspost/design-system-components/post-components/post-components.css`
  - `@swisspost/design-system-components-angular/post-components.css`
  - `@swisspost/design-system-components-react/post-components.css` (by [@oliverschuerch](https://github.com/oliverschuerch) with [#5165](https://github.com/swisspost/design-system/pull/5165))

- Fixed visual gap in the `post-header` component on iOS in Chrome browser. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#5621](https://github.com/swisspost/design-system/pull/5621))

### Patch Changes

- Fixed `post-tooltip` text overflow by implementing proper word wrapping and updating width constraints. Tooltips now break correctly within a maximum width of 280px, preventing text from bleeding outside container boundaries. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#5544](https://github.com/swisspost/design-system/pull/5544))

- Updated validation error messages across the component library. (by [@myrta2302](https://github.com/myrta2302) with [#5471](https://github.com/swisspost/design-system/pull/5471))

- Set `<post-tooltip>` to `display: contents` to avoid affecting document layout. (by [@myrta2302](https://github.com/myrta2302) with [#5574](https://github.com/swisspost/design-system/pull/5574))

- Replaced thrown errors with console.errors for all property checker functions. (by [@myrta2302](https://github.com/myrta2302) with [#5471](https://github.com/swisspost/design-system/pull/5471))

- Updated the following props to be `optional`:
  - `post-banner`: `dismissLabel`, `icon`
  - `post-card-control`: `description`
  - `post-language-option`: `active`, `name`, `url`, `variant`
  - `post-logo`: `url`
  - `post-tabs`: `activePanel`
  - `post-tag`: `variant`

  Updated prop type:
  - `post-card-control`: `validity` type changed to boolean. (by [@myrta2302](https://github.com/myrta2302) with [#5469](https://github.com/swisspost/design-system/pull/5469))

- Updated dependencies:
  - @swisspost/design-system-icons@10.0.0-next.39
  - @swisspost/design-system-styles@10.0.0-next.39

## 10.0.0-next.38

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-icons@10.0.0-next.38
  - @swisspost/design-system-styles@10.0.0-next.38

## 10.0.0-next.37

### Major Changes

- Prefixed all CSS custom variables with `post`:
  - `--global-header-top` is now `--post-global-header-top`
  - `--local-header-top` is now `--post-local-header-top`
  - `--logo-height` is now `--post-logo-height`
  - `--global-controls-top` is now `--post-global-controls-top`
  - `--header-navigation-current-inset` is now `--post-header-navigation-current-inset`
  - `--header-scroll-parent-height` is now `--post-header-scroll-parent-height`
  - All CSS variables starting with `--safe-space-*` in the `post-popovercontainer` component are now starting with `--post-safe-space-*` (by [@leagrdv](https://github.com/leagrdv) with [#5354](https://github.com/swisspost/design-system/pull/5354))

- Removed the rotation of the back button in the `post-header`, which means users need to change the back button's icon `arrowright` to `arrowleft` to make sure it's pointing in the right direction. (by [@leagrdv](https://github.com/leagrdv) with [#5466](https://github.com/swisspost/design-system/pull/5466))

- The default value of the arrow property for the <post-tooltip> element has been changed to `false`. This means, that tooltips do not display arrows by default anymore. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#4477](https://github.com/swisspost/design-system/pull/4477))

- The <post-tooltip-trigger> element has been introduced as the new way to trigger tooltips. Instead of using an attribute to associate a trigger with a <post-tooltip>, you now wrap the element in <post-tooltip-trigger>. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#4477](https://github.com/swisspost/design-system/pull/4477))

### Patch Changes

- Added cypress eslint plugin to enable linting for all cypress folders and files. (by [@schaertim](https://github.com/schaertim) with [#5102](https://github.com/swisspost/design-system/pull/5102))
- Updated dependencies:
  - @swisspost/design-system-icons@10.0.0-next.37
  - @swisspost/design-system-styles@10.0.0-next.37

## 9.0.0-next.36

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-styles@9.0.0-next.36
  - @swisspost/design-system-icons@9.0.0-next.36

## 9.0.0-next.35

### Major Changes

- Renamed the `<post-breadcrumb>` component to `<post-breadcrumbs>` to better reflect its role as a container for multiple breadcrumb items. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#5291](https://github.com/swisspost/design-system/pull/5291))

### Patch Changes

- Updated some broken links to the documentation. (by [@leagrdv](https://github.com/leagrdv) with [#5280](https://github.com/swisspost/design-system/pull/5280))
- Updated dependencies:
  - @swisspost/design-system-icons@9.0.0-next.35
  - @swisspost/design-system-styles@9.0.0-next.35

## 9.0.0-next.34

### Minor Changes

- Added a new utility, to distinguish between server and client environment. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#5160](https://github.com/swisspost/design-system/pull/5160))

- Adjusted the collapse animation to be compatible with server-side rendering (SSR). (by [@oliverschuerch](https://github.com/oliverschuerch) with [#5182](https://github.com/swisspost/design-system/pull/5182))

- Enabled server-side rendering for the `post-popover` and the `post-tooltip` components, ensuring no hydration errors occur on the client side. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#5166](https://github.com/swisspost/design-system/pull/5166))

- Made `post-linkarea` a shadow component to avoid hydration errors when used in a server-side rendered environment. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#5156](https://github.com/swisspost/design-system/pull/5156))

- Made `post-close-button` a shadow component. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#5151](https://github.com/swisspost/design-system/pull/5151))

- Made `post-collapsible-trigger` a shadow component to avoid hydration errors when used in a server-side rendered environment. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#5168](https://github.com/swisspost/design-system/pull/5168))

- Enabled server-side rendering for the `post-icon` component, ensuring no hydration errors occur on the client side. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#5170](https://github.com/swisspost/design-system/pull/5170))

- Made utilities SSR conform. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#5166](https://github.com/swisspost/design-system/pull/5166))

### Patch Changes

- Resolved an issue with the `post-footer` component to ensure event bindings are correctly removed when the component is detached. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#5173](https://github.com/swisspost/design-system/pull/5173))

- Enhanced the `for` property of the `post-menu-trigger` component to ensure it stays synchronized in the DOM whenever it changes, enabling compatibility with `querySelector` and similar methods. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#5157](https://github.com/swisspost/design-system/pull/5157))

- Fixed update flow for `post-collapsible` and `post-collapsible-trigger` aria attributes. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#5168](https://github.com/swisspost/design-system/pull/5168))

- Fixed `post-header` component `version` attribute. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#5152](https://github.com/swisspost/design-system/pull/5152))

- Enhanced the `label` property of the `post-card-control` component to ensure it stays synchronized in the DOM whenever it changes, enabling compatibility with `querySelector` and similar methods. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#5150](https://github.com/swisspost/design-system/pull/5150))

- Enabled server-side rendering for the `post-popovercontainer` component, ensuring no hydration errors occur on the client side. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#5161](https://github.com/swisspost/design-system/pull/5161))

- Refactored the `post-language-switch` component to remove redundant update functions and unnecessary slot event handling. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#5184](https://github.com/swisspost/design-system/pull/5184))

- Updated `post-header` by moving `handleScrollEvent` from `connectedCallback` to `componentWillRender`. Added fallback value to the `--post-header-scroll-top` property within the `--logo-height` calculation. (by [@myrta2302](https://github.com/myrta2302) with [#5268](https://github.com/swisspost/design-system/pull/5268))

- Enhanced the `label` property of the `post-back-to-top` component to ensure it stays synchronized in the DOM whenever it changes, enabling compatibility with `querySelector` and similar methods. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#5149](https://github.com/swisspost/design-system/pull/5149))

- Enhanced the `panel` property of the `post-tab-header` component and the `name` property of the `post-tab-panel` component, to ensure they stay synchronized in the DOM whenever they change, enabling compatibility with `querySelector` and similar methods. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#5158](https://github.com/swisspost/design-system/pull/5158))

- Added the `reflect: true` option to the `post-avatar` component property `firstname` to prepare the component for the next stencil update. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#5148](https://github.com/swisspost/design-system/pull/5148))

- Refactored the `post-mainnavigation` component to handle overflow using native scroll. (by [@alizedebray](https://github.com/alizedebray) with [#4948](https://github.com/swisspost/design-system/pull/4948))
- Updated dependencies:
  - @swisspost/design-system-icons@9.0.0-next.34
  - @swisspost/design-system-styles@9.0.0-next.34

## 9.0.0-next.33

### Minor Changes

- Implemented an event-guard utility to ensure our custom events are only handled when originating from the expected element. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#4574](https://github.com/swisspost/design-system/pull/4574))

### Patch Changes

- Updated the fallback CDN URL in the `post-icon` component to include the current package version, ensuring icon requests match the used component version. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#5091](https://github.com/swisspost/design-system/pull/5091))

- Adjusted the placement of the Back-to-top button to accommodate the sticky header. (by [@myrta2302](https://github.com/myrta2302) with [#4879](https://github.com/swisspost/design-system/pull/4879))

- Updated `<post-header>` to expose header height custom CSS properties to `:root` and set `scroll-padding-top` to visible header height. (by [@myrta2302](https://github.com/myrta2302) with [#4925](https://github.com/swisspost/design-system/pull/4925))
- Updated dependencies:
  - @swisspost/design-system-icons@9.0.0-next.33
  - @swisspost/design-system-styles@9.0.0-next.33

## 9.0.0-next.32

### Patch Changes

- Removed the `transform` property from the scroll-locked `post-header` parent, to avoid side effects. Updated the mobile menu of the `post-header`, so it works as before. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#4957](https://github.com/swisspost/design-system/pull/4957))
- Updated dependencies:
  - @swisspost/design-system-styles@9.0.0-next.32
  - @swisspost/design-system-icons@9.0.0-next.32

## 9.0.0-next.31

### Patch Changes

- Added a max-height to the `post-megadropdown` on desktop to add scrolling in case its content is bigger than the space available. (by [@leagrdv](https://github.com/leagrdv) with [#4906](https://github.com/swisspost/design-system/pull/4906))

- Replaced usages of `color: inherit` with tokens to improve high contrast mode compatability. (by [@schaertim](https://github.com/schaertim) with [#4933](https://github.com/swisspost/design-system/pull/4933))

- Adapted the trigger of the `post-popover` component to be able to handle nested elements. (by [@schaertim](https://github.com/schaertim) with [#4910](https://github.com/swisspost/design-system/pull/4910))

- Improved header accessibility by ensuring that elements which are hidden on scroll get visible again if they receive focus. (by [@leagrdv](https://github.com/leagrdv) with [#4767](https://github.com/swisspost/design-system/pull/4767))

- Added the CSS variable `--post-popover-max-width` that enables configuring the max-width of the `post-popover` component. (by [@leagrdv](https://github.com/leagrdv) with [#4898](https://github.com/swisspost/design-system/pull/4898))

- Resolved accessibility violations in the `post-language-switch` component by adding the role="menu" to the `post-menu` component. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#4951](https://github.com/swisspost/design-system/pull/4951))
- Updated dependencies:
  - @swisspost/design-system-styles@9.0.0-next.31
  - @swisspost/design-system-icons@9.0.0-next.31

## 9.0.0-next.30

### Patch Changes

- Fixed the gap that appeared between the header and the main navigation when scrolling up. (by [@alizedebray](https://github.com/alizedebray) with [#4810](https://github.com/swisspost/design-system/pull/4810))

- Fixed text-alignment for `post-language-switch` component to match the design. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#4759](https://github.com/swisspost/design-system/pull/4759))

- Updated the keydown event handling for `post-megadropdown` component to move focus to the first dropdown element when activated via Space, ensuring consistency with the Enter key behavior. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#4799](https://github.com/swisspost/design-system/pull/4799))

- Fixed the mobile menu height in the `post-header` component when the scrollable parent is not the document's body. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#4829](https://github.com/swisspost/design-system/pull/4829))

- Switched the outermost scrollable parent of the `post-header` component from the `html` to the `body` element. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#4823](https://github.com/swisspost/design-system/pull/4823))

- Fixed the mobile menu behavior in the `post-header` and `post-megadropdown` components, so the second navigation level is always showing at the correct location in design, no matter if the user has scrolled on the first navigation level. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#4829](https://github.com/swisspost/design-system/pull/4829))

- Fixed the clipped focus ring on `post-mainnavigation` items ensuring a fully visible and accessible focus state. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#4808](https://github.com/swisspost/design-system/pull/4808))

- Adjusted `post-tooltip` and `post-popover` positioning by adding a top margin to ensure they do not overlap the `post-header` upon opening. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#4589](https://github.com/swisspost/design-system/pull/4589))

- Improved the consistency of styles for buttons and links in HCM. (by [@leagrdv](https://github.com/leagrdv) with [#4864](https://github.com/swisspost/design-system/pull/4864))
- Updated dependencies:
  - @swisspost/design-system-styles@9.0.0-next.30
  - @swisspost/design-system-icons@9.0.0-next.30

## 9.0.0-next.29

### Patch Changes

- Removed console.logs out of the post-header component. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#4817](https://github.com/swisspost/design-system/pull/4817))

- Fixed post-header component lifecycle hooks and event bindings. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#4817](https://github.com/swisspost/design-system/pull/4817))
- Updated dependencies:
  - @swisspost/design-system-styles@9.0.0-next.29
  - @swisspost/design-system-icons@9.0.0-next.29

## 9.0.0-next.28

### Patch Changes

- Fixed post-header component scrollParent state reset. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#4815](https://github.com/swisspost/design-system/pull/4815))
- Updated dependencies:
  - @swisspost/design-system-styles@9.0.0-next.28
  - @swisspost/design-system-icons@9.0.0-next.28

## 9.0.0-next.27

### Patch Changes

- Fixed post-header disconnectCallback, by removing the eventListeners first and reset internal states and the scrollParent element afterwards. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#4813](https://github.com/swisspost/design-system/pull/4813))
- Updated dependencies:
  - @swisspost/design-system-styles@9.0.0-next.27
  - @swisspost/design-system-icons@9.0.0-next.27

## 9.0.0-next.26

### Patch Changes

- Fixed post-header component scrollParent getter function. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#4811](https://github.com/swisspost/design-system/pull/4811))

- Fixed calculation of `post-mainnavigation` mobile placement and put back the header border on HCM. (by [@leagrdv](https://github.com/leagrdv) with [#4806](https://github.com/swisspost/design-system/pull/4806))

- Applied styles to the slot title selector rather than `h1` on the `post-header` to have consistent styles whether or not `h1` is used. (by [@leagrdv](https://github.com/leagrdv) with [#4782](https://github.com/swisspost/design-system/pull/4782))
- Updated dependencies:
  - @swisspost/design-system-styles@9.0.0-next.26
  - @swisspost/design-system-icons@9.0.0-next.26

## 9.0.0-next.25

### Patch Changes

- Fixed wrong implementation of the relative scroll parent of the `post-header` component.` (by [@oliverschuerch](https://github.com/oliverschuerch) with [#4786](https://github.com/swisspost/design-system/pull/4786))

- Fixed wrong implemented and added missing eventListener removals in the `post-header` component. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#4786](https://github.com/swisspost/design-system/pull/4786))

- Fixed timeing issue in the calculation of the custom property `--local-header-height`, so it's defined from the very beginning. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#4786](https://github.com/swisspost/design-system/pull/4786))
- Updated dependencies:
  - @swisspost/design-system-styles@9.0.0-next.25
  - @swisspost/design-system-icons@9.0.0-next.25

## 9.0.0-next.24

### Patch Changes

- Updated the icon sizes in the `post-header` and the `post-language-switch` components, to match the design specs. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#4783](https://github.com/swisspost/design-system/pull/4783))

- Added an initial event to language switch options to get the initially active language option (by [@gfellerph](https://github.com/gfellerph) with [#4788](https://github.com/swisspost/design-system/pull/4788))
- Updated dependencies:
  - @swisspost/design-system-styles@9.0.0-next.24
  - @swisspost/design-system-icons@9.0.0-next.24

## 9.0.0-next.23

### Patch Changes

- Fixed the bug with shifting the `post-language-switch` dropdown to the right on language selection. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#4751](https://github.com/swisspost/design-system/pull/4751))

- Fixed navigation scrolling in `post-mainnavigation` to ensure scroll buttons persist until the last item is fully visible. (by [@schaertim](https://github.com/schaertim) with [#4777](https://github.com/swisspost/design-system/pull/4777))

- Prevented slide-down animation for already open `post-megadropdown` component when resizing from mobile/tablet to desktop. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#4704](https://github.com/swisspost/design-system/pull/4704))

- Disabled body scrolling when mobile navigation is open. (by [@myrta2302](https://github.com/myrta2302) with [#4775](https://github.com/swisspost/design-system/pull/4775))

- Updated the `post-megadropdown` to make the list links wrap to the next line when texts are too long. (by [@leagrdv](https://github.com/leagrdv) with [#4778](https://github.com/swisspost/design-system/pull/4778))

- Adjusted the composable header height to match the design specifications. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#4650](https://github.com/swisspost/design-system/pull/4650))

- Implemented auto-closing behavior for `post-megadropdown` and `post-mainnavigation` when clicking a link inside them, to prevent navigation elements from remaining open after user interaction. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#4765](https://github.com/swisspost/design-system/pull/4765))

- Fixed an issue with the language switch active state not highlighting only the active language option. The selector now only targets active options. (by [@gfellerph](https://github.com/gfellerph) with [#4776](https://github.com/swisspost/design-system/pull/4776))

- Enabled header navigation to scroll when content exceeds available height on mobile & tablet. (by [@myrta2302](https://github.com/myrta2302) with [#4712](https://github.com/swisspost/design-system/pull/4712))
- Updated dependencies:
  - @swisspost/design-system-styles@9.0.0-next.23
  - @swisspost/design-system-icons@9.0.0-next.23

## 9.0.0-next.22

### Patch Changes

- Fixed an issue with the main navigation where the scroll arrows were always displayed, even when there were no elements to scroll to. (by [@alizedebray](https://github.com/alizedebray) with [#4766](https://github.com/swisspost/design-system/pull/4766))

- Fixed mobile navigation position and scrolling issues within storybook. (by [@myrta2302](https://github.com/myrta2302) with [#4738](https://github.com/swisspost/design-system/pull/4738))
- Updated dependencies:
  - @swisspost/design-system-styles@9.0.0-next.22
  - @swisspost/design-system-icons@9.0.0-next.22

## 9.0.0-next.21

### Patch Changes

- Updated hover styles for `post-language-switch` and `post-language-option` components. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#4665](https://github.com/swisspost/design-system/pull/4665))
- Updated dependencies:
  - @swisspost/design-system-styles@9.0.0-next.21
  - @swisspost/design-system-icons@9.0.0-next.21

## 9.0.0-next.20

### Patch Changes

- Increased gap between header title and local controls in `post-header`. (by [@leagrdv](https://github.com/leagrdv) with [#4739](https://github.com/swisspost/design-system/pull/4739))

- Fixed misaligned second level navigation in the `post-megadropdown` component on desktop. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#4757](https://github.com/swisspost/design-system/pull/4757))

- Fixed breakpoint utility, by normalizing the read custom-properties. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#4764](https://github.com/swisspost/design-system/pull/4764))

- Changed from `vh` to dynamic viewport height (`dvh`) unit on post-header to take into account the mobile devices height change. (by [@leagrdv](https://github.com/leagrdv) with [#4747](https://github.com/swisspost/design-system/pull/4747))

- Aligned prop validation throughout the component library. (by [@myrta2302](https://github.com/myrta2302) with [#4638](https://github.com/swisspost/design-system/pull/4638))

- Fixed the scroll to top that occurs when opening the `post-megadropdown` on desktop. (by [@leagrdv](https://github.com/leagrdv) with [#4761](https://github.com/swisspost/design-system/pull/4761))
- Updated dependencies:
  - @swisspost/design-system-styles@9.0.0-next.20
  - @swisspost/design-system-icons@9.0.0-next.20

## 9.0.0-next.19

### Minor Changes

- Changed list version of `post-language-switch` to always keep the same order of `post-language-options`. (by [@schaertim](https://github.com/schaertim) with [#4706](https://github.com/swisspost/design-system/pull/4706))

- Added optional safe triangle and trapezoid to `post-popovercontainer` to improve accessability. (by [@schaertim](https://github.com/schaertim) with [#4436](https://github.com/swisspost/design-system/pull/4436))

- Enhanced the `post-linkarea` component so that modifier keys (`ctrl`, `shift`, `alt`, `meta`) are passed along when clicking the component. (by [@alizedebray](https://github.com/alizedebray) with [#4696](https://github.com/swisspost/design-system/pull/4696))

- Updated the `post-icon` component to make it SSR conform. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#4697](https://github.com/swisspost/design-system/pull/4697))

### Patch Changes

- Improved keyboard navigation for the `post-megadropdown` by focusing on the first element when it is opened with the Enter key and returning the focus to the trigger when it is closed. (by [@schaertim](https://github.com/schaertim) with [#4625](https://github.com/swisspost/design-system/pull/4625))

- Fixed the correct assignment of the expanded attribute in the `post-menu` component, ensuring proper aria-expanded handling in components utilizing `post-menu`, such as `post-language-switch` and `post-breadcrumb`. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#4661](https://github.com/swisspost/design-system/pull/4661))

- Tokenized the back to top button's shadow. (by [@leagrdv](https://github.com/leagrdv) with [#4641](https://github.com/swisspost/design-system/pull/4641))

- Cleaned up possible side effects on `post-header` by adding a `disconnectedCallback()` function. (by [@leagrdv](https://github.com/leagrdv) with [#4736](https://github.com/swisspost/design-system/pull/4736))

- Duplicated `post-mainnavigation` links' content to avoid layout shift on active elements. (by [@leagrdv](https://github.com/leagrdv) with [#4694](https://github.com/swisspost/design-system/pull/4694))

- Added documentation for the `design-system-components-react` package. (by [@leagrdv](https://github.com/leagrdv) with [#4669](https://github.com/swisspost/design-system/pull/4669))

- Fixed the `post-language-switch` component to support any boolean notation for the `active` attribute on `post-language-option`. (by [@alizedebray](https://github.com/alizedebray) with [#4701](https://github.com/swisspost/design-system/pull/4701))

- Fixed focus order on desktop for `post-megadropdown` component. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#4379](https://github.com/swisspost/design-system/pull/4379))

- Added high contrast mode styles for header. (by [@myrta2302](https://github.com/myrta2302) with [#4262](https://github.com/swisspost/design-system/pull/4262))

- Fixed the animation glitch when switching between megadropdowns. (by [@leagrdv](https://github.com/leagrdv) with [#4723](https://github.com/swisspost/design-system/pull/4723))

- Fixed the `post-header` component to correctly set the `--local-header-height` property. (by [@alizedebray](https://github.com/alizedebray) with [#4746](https://github.com/swisspost/design-system/pull/4746))

- Switched from thrown error to logged errors when `post-list` title is missing. (by [@leagrdv](https://github.com/leagrdv) with [#4725](https://github.com/swisspost/design-system/pull/4725))

- Fixed overflow handling in the main navigation to ensure all navigation items can be accessed. (by [@alizedebray](https://github.com/alizedebray) with [#4666](https://github.com/swisspost/design-system/pull/4666))

- Added a line separator between the header and the page content. (by [@leagrdv](https://github.com/leagrdv) with [#4637](https://github.com/swisspost/design-system/pull/4637))

- Removed the custom properties from the `post-header` component styles and moved them to the styles package. This change allows these properties to be accessed before the component is loaded. (by [@leagrdv](https://github.com/leagrdv) with [#4663](https://github.com/swisspost/design-system/pull/4663))

- Updated the post-linkarea component so that it no longer uses the `Window` object. (by [@alizedebray](https://github.com/alizedebray) with [#4696](https://github.com/swisspost/design-system/pull/4696))
- Updated dependencies:
  - @swisspost/design-system-styles@9.0.0-next.19
  - @swisspost/design-system-icons@9.0.0-next.19

## 9.0.0-next.18

### Minor Changes

- Made it possible to use multiple `post-language-switch` components in the `post-header` component. Fixed language switch options being wrapped to multiple lines on mobile. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#4674](https://github.com/swisspost/design-system/pull/4674))

### Patch Changes

- Updated styles for the header main navigation and mega dropdown elements. (by [@leagrdv](https://github.com/leagrdv) with [#4621](https://github.com/swisspost/design-system/pull/4621))
- Updated dependencies:
  - @swisspost/design-system-styles@9.0.0-next.18
  - @swisspost/design-system-icons@9.0.0-next.18

## 9.0.0-next.17

### Patch Changes

- Moved the border styles for the post-accordion-item from the host to an inner element within the shadow DOM to prevent conflicts with external document styles. (by [@alizedebray](https://github.com/alizedebray) with [#4645](https://github.com/swisspost/design-system/pull/4645))
- Updated dependencies:
  - @swisspost/design-system-styles@9.0.0-next.17
  - @swisspost/design-system-icons@9.0.0-next.17

## 9.0.0-next.16

### Minor Changes

- Updated language switch behavior. (by [@myrta2302](https://github.com/myrta2302) with [#4376](https://github.com/swisspost/design-system/pull/4376))

### Patch Changes

- Updated the URL check on the post-logo component. It now also accepts relative URLs as valid props. (by [@gfellerph](https://github.com/gfellerph) with [#4616](https://github.com/swisspost/design-system/pull/4616))

- Removed megadropdown animation when another one is already opened. (by [@leagrdv](https://github.com/leagrdv) with [#4627](https://github.com/swisspost/design-system/pull/4627))

- Fixed `post-logo` from disappearing on `post-header` scroll. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#4606](https://github.com/swisspost/design-system/pull/4606))

- Fixed the `--main-header-height` custom property for `post-header` component, which was previously undefined on initial load. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#4614](https://github.com/swisspost/design-system/pull/4614))
- Updated dependencies:
  - @swisspost/design-system-styles@9.0.0-next.16
  - @swisspost/design-system-icons@9.0.0-next.16

## 9.0.0-next.15

### Patch Changes

- Fixed an occurence of `aria-role` which should be declared as `role` on the `<post-language-switch>` (by [@gfellerph](https://github.com/gfellerph) with [#4598](https://github.com/swisspost/design-system/pull/4598))
- Updated dependencies:
  - @swisspost/design-system-styles@9.0.0-next.15
  - @swisspost/design-system-icons@9.0.0-next.15

## 9.0.0-next.14

### Minor Changes

- Improved main navigation overflow display. (by [@alizedebray](https://github.com/alizedebray) with [#4273](https://github.com/swisspost/design-system/pull/4273))

- Removed `post-popovercontainer` from the `post-megadropdown` component and added desktop animations with new slide-down and slide-up effects. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#4421](https://github.com/swisspost/design-system/pull/4421))

- Added the `post-linkarea` component. (by [@veyaromain](https://github.com/veyaromain) with [#4030](https://github.com/swisspost/design-system/pull/4030))

### Patch Changes

- Removed nav for `post-header` component causing blank space on scroll for screens <1025px. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#4532](https://github.com/swisspost/design-system/pull/4532))

- Added z-index to the `post-header` component to display it on top of other contents. (by [@leagrdv](https://github.com/leagrdv) with [#4367](https://github.com/swisspost/design-system/pull/4367))

- Fixed header mobile menu behavior by trapping the focus within it when opened as well as making it scrollable. (by [@leagrdv](https://github.com/leagrdv) with [#4395](https://github.com/swisspost/design-system/pull/4395))
- Updated dependencies:
  - @swisspost/design-system-styles@9.0.0-next.14
  - @swisspost/design-system-icons@9.0.0-next.14

## 9.0.0-next.13

### Patch Changes

- Replaced previously deleted CSS variables with SASS variables. (by [@leagrdv](https://github.com/leagrdv) with [#4446](https://github.com/swisspost/design-system/pull/4446))

- Added shadow to an optional tooltip arrow for `post-popover` component. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#4441](https://github.com/swisspost/design-system/pull/4441))

- Fixed `post-icon` calculated base href. (by [@leagrdv](https://github.com/leagrdv) with [#4491](https://github.com/swisspost/design-system/pull/4491))

- Fixed display of `post-megadropdown` in header. (by [@leagrdv](https://github.com/leagrdv) with [#4350](https://github.com/swisspost/design-system/pull/4350))

- Fixed the way the icon url gets generated in the `post-icon` component. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#4351](https://github.com/swisspost/design-system/pull/4351))
- Updated dependencies:
  - @swisspost/design-system-icons@9.0.0-next.13
  - @swisspost/design-system-styles@9.0.0-next.13

## 9.0.0-next.12

### Patch Changes

- Positioned the `post-collapsible` host relative so every not static positioned element within uses it as its base render context and therefore gets clipped as it should. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#4478](https://github.com/swisspost/design-system/pull/4478))
- Updated dependencies:
  - @swisspost/design-system-styles@9.0.0-next.12
  - @swisspost/design-system-icons@9.0.0-next.12

## 9.0.0-next.11

### Patch Changes

- Fixed a typo in the `post-accordion-item` component. (by [@schaertim](https://github.com/schaertim) with [#4391](https://github.com/swisspost/design-system/pull/4391))

- Added focus styles for the `post-logo` component, which contains a link, to improve accessibility. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#4462](https://github.com/swisspost/design-system/pull/4462))
- Updated dependencies:
  - @swisspost/design-system-styles@9.0.0-next.11
  - @swisspost/design-system-icons@9.0.0-next.11

## 9.0.0-next.10

### Major Changes

- Renamed the "dropdown" variant to "menu" for the `post-language-switch` and `post-language-option` components. (by [@leagrdv](https://github.com/leagrdv) with [#4260](https://github.com/swisspost/design-system/pull/4260))

- Removed `.bg-` classes to define background color of elements. (by [@leagrdv](https://github.com/leagrdv) with [#4201](https://github.com/swisspost/design-system/pull/4201))

### Patch Changes

- Removed the dependency on utility classes in `post-header` component. The header can now be used without importing CSS utility classes. (by [@leagrdv](https://github.com/leagrdv) with [#4358](https://github.com/swisspost/design-system/pull/4358))

- Updated the documentation of the Post header. (by [@leagrdv](https://github.com/leagrdv) with [#4408](https://github.com/swisspost/design-system/pull/4408))

- Added a `type="button"` attribute to the `post-close-button` to prevent it from submitting forms. (by [@schaertim](https://github.com/schaertim) with [#4332](https://github.com/swisspost/design-system/pull/4332))

- Removed auto slotting from `post-togglebutton` component to enable more flexible usage. (by [@schaertim](https://github.com/schaertim) with [#4346](https://github.com/swisspost/design-system/pull/4346))

- Removed all usage of deprecated utility sizing classes. (by [@leagrdv](https://github.com/leagrdv) with [#4343](https://github.com/swisspost/design-system/pull/4343))

- Reduced the length of random IDs generated in the components; they are now generated using the [nanoid library](https://github.com/ai/nanoid) instead of the [Web Crypto API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Crypto_API). (by [@leagrdv](https://github.com/leagrdv) with [#4369](https://github.com/swisspost/design-system/pull/4369))

- Updated style and keyboard navigation of `post-language-switch`. (by [@leagrdv](https://github.com/leagrdv) with [#4260](https://github.com/swisspost/design-system/pull/4260))

- Removed auto slotting from `post-logo` component to enable more flexible usage. (by [@schaertim](https://github.com/schaertim) with [#4345](https://github.com/swisspost/design-system/pull/4345))

- Modified header megadropdown to close when focus is moved outside. (by [@myrta2302](https://github.com/myrta2302) with [#4324](https://github.com/swisspost/design-system/pull/4324))

- Updated header overflow in tablet and mobile for long application titles. (by [@leagrdv](https://github.com/leagrdv) with [#4364](https://github.com/swisspost/design-system/pull/4364))

- Added hover color to `post-accordion` in high contrast mode. (by [@schaertim](https://github.com/schaertim) with [#4316](https://github.com/swisspost/design-system/pull/4316))

- Removed focus from collapsible when in collapsed state. (by [@myrta2302](https://github.com/myrta2302) with [#4309](https://github.com/swisspost/design-system/pull/4309))
- Updated dependencies:
  - @swisspost/design-system-styles@9.0.0-next.10
  - @swisspost/design-system-icons@9.0.0-next.10

## 9.0.0-next.9

### Major Changes

- Updated the `post-togglebutton` component to offer greater flexibility. You can now control the visibility of elements within the `post-togglebutton` using the `data-showwhen="toggled"` and `data-showwhen="untoggled"` attributes. Any content without a `data-showwhen` attribute will always be visible, regardless of the toggle state. (by [@alizedebray](https://github.com/alizedebray) with [#4223](https://github.com/swisspost/design-system/pull/4223))

### Minor Changes

- Added composable footer component. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#4190](https://github.com/swisspost/design-system/pull/4190))

- Added the `post-megadropdown` component. (by [@leagrdv](https://github.com/leagrdv) with [#4177](https://github.com/swisspost/design-system/pull/4177))

- Added the parts `button` and `body` in the `post-accordion-item` component, so one can override styles from the outside. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#4190](https://github.com/swisspost/design-system/pull/4190))

- Added the `post-breadcrumb` component to provide a standalone breadcrumb navigation solution. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#4065](https://github.com/swisspost/design-system/pull/4065))

- Added the css parts `button` and `body` in the `post-accorddion-item` component. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#4190](https://github.com/swisspost/design-system/pull/4190))

- Added the `post-language-switch` component that enables users to change the language of a page. (by [@leagrdv](https://github.com/leagrdv) with [#4044](https://github.com/swisspost/design-system/pull/4044))

### Patch Changes

- Switched mega dropdown content to one column on mobile. (by [@leagrdv](https://github.com/leagrdv) with [#4300](https://github.com/swisspost/design-system/pull/4300))

- Fixed opening state of megadropdown trigger and expanded detection. (by [@leagrdv](https://github.com/leagrdv) with [#4299](https://github.com/swisspost/design-system/pull/4299))

- Fix tab isolation in nested `post-tabs` components by scoping tab queries and interactions to the current instance. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#4211](https://github.com/swisspost/design-system/pull/4211))

- Added a fixed slot `post-list-item` on the `post-list-item` host element, so it is no longer necessary to add it manually. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#4190](https://github.com/swisspost/design-system/pull/4190))

- Fixed the used `headingLevel` in the `post-accorddion-item` component. The component now uses the value from its closest `post-accorddion` parent component, if this is specified and falls back to `h2` if not specified. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#4190](https://github.com/swisspost/design-system/pull/4190))

- Updated the `post-togglebutton` to function like a real button, including support for keyboard navigation and proper focus styles. (by [@alizedebray](https://github.com/alizedebray) with [#4242](https://github.com/swisspost/design-system/pull/4242))

- Fixed an issue with the post-list component where the `horizontal` property could not be set programmatically. Also, reduced the specificity of the component's styles to make customization easier. (by [@alizedebray](https://github.com/alizedebray) with [#4137](https://github.com/swisspost/design-system/pull/4137))
- Updated dependencies:
  - @swisspost/design-system-styles@9.0.0-next.9
  - @swisspost/design-system-icons@9.0.0-next.9

## 9.0.0-next.8

### Minor Changes

- Ιmplemented the back-to-top button component. (by [@myrta2302](https://github.com/myrta2302) with [#3991](https://github.com/swisspost/design-system/pull/3991))

- Added the capability to use a slotted img as a logo inside ´accordion-items´. (by [@leagrdv](https://github.com/leagrdv) with [#4166](https://github.com/swisspost/design-system/pull/4166))

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-icons@9.0.0-next.8
  - @swisspost/design-system-styles@9.0.0-next.8

## 9.0.0-next.7

### Minor Changes

- Added the `post-togglebutton` component. (by [@veyaromain](https://github.com/veyaromain) with [#3889](https://github.com/swisspost/design-system/pull/3889))

- Refactored `post-icon` component to use the `<use>` tag to load and show icons under the hood. This enables responsive icons, enables better caching and improves render performance slightly. There is no further action required. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#3969](https://github.com/swisspost/design-system/pull/3969))

### Patch Changes

- Fixed bug that showed delayed tooltip even after blur event. (by [@leagrdv](https://github.com/leagrdv) with [#4053](https://github.com/swisspost/design-system/pull/4053))

- Made `post-icon` component use base tag href to define location of icons folder. (by [@leagrdv](https://github.com/leagrdv) with [#4069](https://github.com/swisspost/design-system/pull/4069))
- Updated dependencies:
  - @swisspost/design-system-styles@9.0.0-next.7

## 9.0.0-next.6

### Major Changes

- Renamed the alert component to banner and updated the styles of banner and toast components. The class `.alert` is still supported for now but is deprecated and will be removed in v10. Changed web component `<post-alert>` to `<post-banner>`. Additionally, the classes `.{toast|alert}-primary`, `.{toast|alert}-gray` and `.toast-notification` have been deprecated. (by [@leagrdv](https://github.com/leagrdv) with [#3862](https://github.com/swisspost/design-system/pull/3862))

- Removed the `alert-fixed-bottom` variant of the alert. (by [@leagrdv](https://github.com/leagrdv) with [#3862](https://github.com/swisspost/design-system/pull/3862))

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-styles@9.0.0-next.6

## 9.0.0-next.5

### Minor Changes

- Added a provisional post-header component with some basic functionality in place. This component is not finished in this state. (by [@gfellerph](https://github.com/gfellerph) with [#3837](https://github.com/swisspost/design-system/pull/3837))

- Added new Menu Button components (post-menu-button, post-menu-trigger, and post-menu-item) for creating accessible dropdown menus. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#3795](https://github.com/swisspost/design-system/pull/3795))

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-styles@9.0.0-next.5

## 9.0.0-next.4

### Major Changes

- Removed the `.breadcrumb-item` class, which previously handled styling for breadcrumb items. Introduced a new `post-breadcrumb-item` that should be used in place of the `.breadcrumb-item` class. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#3659](https://github.com/swisspost/design-system/pull/3659))

### Minor Changes

- Created the `post-list` and `post-list-item` components. (by [@myrta2302](https://github.com/myrta2302) with [#3812](https://github.com/swisspost/design-system/pull/3812))

- Added close button web component. (by [@leagrdv](https://github.com/leagrdv) with [#3880](https://github.com/swisspost/design-system/pull/3880))

### Patch Changes

- Fixed an issue with the post-collapsible throwing an invalid selector error. (by [@alizedebray](https://github.com/alizedebray) with [#3726](https://github.com/swisspost/design-system/pull/3726))
- Updated dependencies:
  - @swisspost/design-system-styles@9.0.0-next.4

## 9.0.0-next.3

### Major Changes

- Switched stencil hydrated flag from class (`hydrated`) to attribute (`data-hydrated`). This flag indicates when a component finished rendering on the page. If your tests relied on the class being present, please rewrite the selector to use the new attribute selector. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#3783](https://github.com/swisspost/design-system/pull/3783))

### Minor Changes

- Added the post-language-option component, a header component made to enable users to select their preferred language. (by [@alizedebray](https://github.com/alizedebray) with [#3802](https://github.com/swisspost/design-system/pull/3802))

- Added component `post-avatar` to show an avatar, based on different possible input data (gravatar by email, initials by first- and/or lastname, fallback). (by [@oliverschuerch](https://github.com/oliverschuerch) with [#3352](https://github.com/swisspost/design-system/pull/3352))

### Patch Changes

- Made the ´<post-popovercontainer>´ visually hidden for tooltips to fix accessability issue. (by [@schaertim](https://github.com/schaertim) with [#3619](https://github.com/swisspost/design-system/pull/3619))

- Fixed the `post-card-control` label read twice by screen readers. (by [@myrta2302](https://github.com/myrta2302) with [#3625](https://github.com/swisspost/design-system/pull/3625))

- Fixed an issue with property validation where some checks were run before the framework had the chance to add computed properties (for example Angular bindings like `[for]="$id"`). The checks are now delayed to work around this issue. (by [@gfellerph](https://github.com/gfellerph) with [#3775](https://github.com/swisspost/design-system/pull/3775))
- Updated dependencies:
  - @swisspost/design-system-styles@9.0.0-next.3

## 9.0.0-next.2

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-styles@9.0.0-next.2

## 9.0.0-next.1

### Major Changes

- Made the heading-level property required for the accordion and removed it from the accordion-item docs. (by [@schaertim](https://github.com/schaertim) with [#3383](https://github.com/swisspost/design-system/pull/3383))

### Patch Changes

- Fixed a bug in nested accordions where closing a child item unintentionally closed all parent accordion elements. (by [@schaertim](https://github.com/schaertim) with [#3427](https://github.com/swisspost/design-system/pull/3427))

- Fixed an issue related to conflicting pointer and focus events hiding the tooltip unexpectedly in some situations. The tooltip now behaves as expected in this situation. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#3592](https://github.com/swisspost/design-system/pull/3592))
- Updated dependencies:
  - @swisspost/design-system-styles@9.0.0-next.1

## 9.0.0-next.0

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-styles@9.0.0-next.0

## 8.2.0

### Minor Changes

- Added the post-logo component, which enables displaying the Post's logo either as a clickable link or as a simple image. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#3477](https://github.com/swisspost/design-system/pull/3477))

### Patch Changes

- Fixed the `post-card-control` component to use the correct color scheme when placed on nested colored backgrounds. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#3477](https://github.com/swisspost/design-system/pull/3477))

- Simplified individual web component imports. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#3477](https://github.com/swisspost/design-system/pull/3477))

- Fixed the post-tabs component throwing an error when imported individually. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#3477](https://github.com/swisspost/design-system/pull/3477))
- Updated dependencies:
  - @swisspost/design-system-styles@8.2.0

## 8.1.0

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-styles@8.1.0

## 8.0.0

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-styles@8.0.0

## 7.4.0

### Minor Changes

- Added the slot="tabs" attribute on the post-tab-header per default. (by [@davidritter-dotcom](https://github.com/davidritter-dotcom) with [#3282](https://github.com/swisspost/design-system/pull/3282))

### Patch Changes

- Fixed a bug with the post-collapsible-trigger imports (by [@oliverschuerch](https://github.com/oliverschuerch) with [#3302](https://github.com/swisspost/design-system/pull/3302))
- Updated dependencies:
  - @swisspost/design-system-styles@7.4.0

## 7.3.1

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-styles@7.3.1

## 7.3.0

### Minor Changes

- Added an invalid message for the card-control component and an icon in the invalid message of the checkbox and radio button (by [@davidritter-dotcom](https://github.com/davidritter-dotcom) with [#2978](https://github.com/swisspost/design-system/pull/2978))

- Added a `delayed` property to the `post-tooltip` component to allow delaying its display for a few milliseconds after it is triggered. (by [@alizedebray](https://github.com/alizedebray) with [#3245](https://github.com/swisspost/design-system/pull/3245))

- Added a `post-collapsible-trigger` component to properly handle the role, ARIA attributes, and event listeners for elements that toggle a `post-collapsible`. (by [@alizedebray](https://github.com/alizedebray) with [#3209](https://github.com/swisspost/design-system/pull/3209))

### Patch Changes

- Fixed an issue with popovers on Firefox ESR that unexpectedly closed popovers when clicking on content. (by [@gfellerph](https://github.com/gfellerph) with [#3211](https://github.com/swisspost/design-system/pull/3211))

- Prevent the `post-tabs` component from triggering a `post Change` event before it is loaded. (by [@alizedebray](https://github.com/alizedebray) with [#3247](https://github.com/swisspost/design-system/pull/3247))
- Updated dependencies:
  - @swisspost/design-system-styles@7.3.0

## 7.2.1

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-styles@7.2.1

## 7.2.0

### Patch Changes

- Fixed a warning on the tooltip when the id was bound using Angular, the ID check now runs at a later stage in the component lifecycle, giving Angular enough time to set the attribute. (by [@gfellerph](https://github.com/gfellerph) with [#3155](https://github.com/swisspost/design-system/pull/3155))
- Updated dependencies:
  - @swisspost/design-system-styles@7.2.0

## 7.1.0

### Minor Changes

- Added a `heading-level` property on the `post-accordion` component to set the heading level of all `post-accordion-item` children at once. (by [@alizedebray](https://github.com/alizedebray) with [#3104](https://github.com/swisspost/design-system/pull/3104))

### Patch Changes

- Fixed grid-area behaviour in card-control component, if used without any icon. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#3099](https://github.com/swisspost/design-system/pull/3099))

- Merged the card-control, checkbox-card and radio button card docs pages and updated the choice-card-control styles. (by [@alizedebray](https://github.com/alizedebray) with [#3104](https://github.com/swisspost/design-system/pull/3104))

- Fixed high-contrast-mode for card-control component. (by [@alizedebray](https://github.com/alizedebray) with [#3104](https://github.com/swisspost/design-system/pull/3104))

- Fixed the `post-accordion-item` chevron no longer rotating. (by [@alizedebray](https://github.com/alizedebray) with [#3104](https://github.com/swisspost/design-system/pull/3104))
- Updated dependencies:
  - @swisspost/design-system-styles@7.1.0

## 7.0.0

### Major Changes

- Synchronized the versions of the following packages:
  - @swisspost/design-system-styles
  - @swisspost/design-system-components
  - @swisspost/design-system-components-react
  - @swisspost/design-system-components-angular
  - @swisspost/design-system-migrations
  - @swisspost/design-system-icons
  - @swisspost/design-system-intranet-header

  This will help understanding the dependencies between these packages at a glance but also means that for the individual pacakges, semver is no longer being used. This enables us also to talk about and document Design System versions as a whole instead of documenting the fragmented versions in a complex lookup table. (by [@gfellerph](https://github.com/gfellerph) with [#2856](https://github.com/swisspost/design-system/pull/2856))

- Updated the package entry properties in the package.json to the by stencil recommended files:
  - Updated the `main` property from `loader/index.cjs.js` to `dist/index.cjs.js`
  - Updated the `module` property from `loader/index.js` to `dist/loader.js`
  - Updated the `types` property from `loader/index.d.ts` to `dist/types/index.d.ts`
  - Removed the `es2017` property

  The usage of the `@swisspost/design-system-components/loader` entry files are still available and should be used to get the lazy-loaded components. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#2886](https://github.com/swisspost/design-system/pull/2886))

- Prefixed all web-component custom-events with the keyword `post`.
  - Changed `post-alert` component `dismissed` event to `postDismissed`.
  - Changed `post-card-control` component `input` and `change` events to `postInput` and `postChange`.
  - Changed `post-collapsible` component `collapseChange` event to `postToggle`.
  - Changed `post-rating` component `input` and `change` events to `postInput` and `postChange`.
  - Changed `post-tabs` component `tabChange` event to `postChange`. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#2874](https://github.com/swisspost/design-system/pull/2874))

### Minor Changes

- Added a new `tag` component. This component is available in standard HTML or as webcomponent. (by [@b1aserlu](https://github.com/b1aserlu) with [#2552](https://github.com/swisspost/design-system/pull/2552))

- Added a new web-component `post-card-control`, which works like a native `input[type="checkbox"]` or `input[type="radio"]` but with a custom visual design. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#2260](https://github.com/swisspost/design-system/pull/2260))

- Added the new default slot, to allow the integration of custom HTML in the card-control component. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#2844](https://github.com/swisspost/design-system/pull/2844))

### Patch Changes

- Fixed accessibility of aria controls through post-tabs components. (by [@imagoiq](https://github.com/imagoiq) with [#2777](https://github.com/swisspost/design-system/pull/2777))

- Fixed post-tooltip that doesn't show up when the pointer is on a child element (like an icon). (by [@imagoiq](https://github.com/imagoiq) with [#2814](https://github.com/swisspost/design-system/pull/2814))

- Fixed Collapsible and Accordion element's content which is displayed when hidden on Webkit/Safari. (by [@imagoiq](https://github.com/imagoiq) with [#2963](https://github.com/swisspost/design-system/pull/2963))

- Added new black and white alpha colors. Replaced hardcoded alpha colors with the new color definitions in `card-control` component. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#2861](https://github.com/swisspost/design-system/pull/2861))

- Updated Sass color variables: - Removed variables `$success-green`, `$error-red`, `$warning-orange`, `$success-text`, `$error-text`, `$danger` as well as the Sass map `$contextual-colors`.
  Instead use the variables `$success`, `$error`, `$warning` and the Sass map `$signal-colors`.
  - Updated the Sass map `$signal-colors` keys and added a new Sass map `$signal-background-colors`.
  - Updated the Sass map `$background-colors` and all the dependant packages accordingly.

  With the exception of the components `notification`, `toast` and `tag`, there is no component providing a `danger` variant anymore. Instead use the `error` variant. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#2861](https://github.com/swisspost/design-system/pull/2861))

- Updated dependencies:
  - @swisspost/design-system-styles@7.0.0

## 2.1.0

### Minor Changes

- Added a new rating web-component. (by [@davidritter-dotcom](https://github.com/davidritter-dotcom) with [#2411](https://github.com/swisspost/design-system/pull/2411))

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-styles@6.6.4

## 2.0.3

### Patch Changes

- Improved display of tooltip arrow in high contrast mode. (by [@imagoiq](https://github.com/imagoiq) with [#2697](https://github.com/swisspost/design-system/pull/2697))

- Fixes an issue with the post-popover component that stopped working once trigger buttons were removed from the page or new trigger buttons were added to the page asynchronously. (by [@gfellerph](https://github.com/gfellerph) with [#2695](https://github.com/swisspost/design-system/pull/2695))
- Updated dependencies:
  - @swisspost/design-system-styles@6.6.3

## 2.0.2

### Patch Changes

- Fixed double lines between accordion items on chrome/safari. (by [@imagoiq](https://github.com/imagoiq) with [#2615](https://github.com/swisspost/design-system/pull/2615))

- Fixed two issues with tooltips and Angular integration. Tooltips are now being displayed on buttons that are added to the DOM asynchronously and tooltip elements are no longer duplicated on route change. (by [@gfellerph](https://github.com/gfellerph) with [#2621](https://github.com/swisspost/design-system/pull/2621))
- Updated dependencies:
  - @swisspost/design-system-styles@6.6.2

## 2.0.1

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-styles@6.6.1

## 2.0.0

### Major Changes

- Restricted `post-collapsible` to collapse behaviour only. The component remains unchanged when used with external controls, however, it no longer has a `header` slot.

  Before:

  ```html
  <post-collapsible collapsed="" headingLevel="6">
    <span slot="header">Titulum</span>
    <p>Contentus momentus vero siteos et accusam iretea et justo.</p>
  </post-collapsible>
  ```

  After:

  ```html
  <post-accordion-item collapsed="" headingLevel="6">
    <span slot="header">Titulum</span>
    <p>Contentus momentus vero siteos et accusam iretea et justo.</p>
  </post-accordion-item>
  ```

  To get the same look and feel as in the previous version, use the `post-accordion-item` component instead. (by [@alizedebray](https://github.com/alizedebray) with [#2379](https://github.com/swisspost/design-system/pull/2379))

### Minor Changes

- Updated the tooltip `min-height` and `max-width` and added a new property arrow to the tooltip, that defines wheter or not the pointer arrow is displayed. (by [@b1aserlu](https://github.com/b1aserlu) with [#2394](https://github.com/swisspost/design-system/pull/2394))

### Patch Changes

- Update the background color of accordion to be white on any background color other than white. The accordion background remains gray on white backgrounds. (by [@alizedebray](https://github.com/alizedebray) with [#2379](https://github.com/swisspost/design-system/pull/2379))

- Added a payload to the `collapseChange` event of the `post-collapsible` component. This payload is a boolean: `true` if the collapsible was opened, `false` if it was closed. (by [@alizedebray](https://github.com/alizedebray) with [#2379](https://github.com/swisspost/design-system/pull/2379))
- Updated dependencies:
  - @swisspost/design-system-styles@6.6.0

## 1.7.1

### Patch Changes

- Enabled import injection for components. This fixes an issue with importing dynamically loaded web components with the vite compiler for storybook. (by [@gfellerph](https://github.com/gfellerph) with [#2448](https://github.com/swisspost/design-system/pull/2448))

## 1.7.0

### Minor Changes

- Added the `post-popover` component. This component can display text and interactive elements in a popover in front of the page content. (by [@gfellerph](https://github.com/gfellerph) with [#2109](https://github.com/swisspost/design-system/pull/2109))

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-styles@6.5.1

## 1.6.3

### Patch Changes

- Defined @stencil/core and @stencil/store as a devDependency to avoid compatibilities issues. (by [@imagoiq](https://github.com/imagoiq) with [#2313](https://github.com/swisspost/design-system/pull/2313))
- Updated dependencies:
  - @swisspost/design-system-styles@6.5.0

## 1.6.2

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-styles@6.4.4

## 1.6.1

### Patch Changes

- Reverted #2152 because of an issue with importing the internet headers `defineCustomElements`. (by [@gfellerph](https://github.com/gfellerph) with [#2208](https://github.com/swisspost/design-system/pull/2208))
- Updated dependencies:
  - @swisspost/design-system-styles@6.4.3

## 1.6.0

### Minor Changes

- Added component exports to the src/index.ts files, to include them in the dist/index.js and dist/index.esm.js output files and therefore fix our stencil setup. (by [@oliverschuerch](https://github.com/oliverschuerch) with [`f74c9662`](https://github.com/swisspost/design-system/commit/f74c96620dc8095c6b2b51b2d3a3ee97c17e5a7d))

- Added a `post-collapsible` event emitted when the collapse element is shown or hidden. (by [@alizedebray](https://github.com/alizedebray) with [#2079](https://github.com/swisspost/design-system/pull/2079))

- Added the `post-accordion` component. (by [@alizedebray](https://github.com/alizedebray) with [#2079](https://github.com/swisspost/design-system/pull/2079))

### Patch Changes

- Upgraded builder Stenciljs from version 3 to 4. No user visible changes are expected. (by [@imagoiq](https://github.com/imagoiq) with [#2116](https://github.com/swisspost/design-system/pull/2116))
- Updated dependencies:
  - @swisspost/design-system-styles@6.4.3

## 1.5.1

### Patch Changes

- Fixed misplaced custom icons in “post-alert” elements with actions. (by [@alizedebray](https://github.com/alizedebray) with [#2094](https://github.com/swisspost/design-system/pull/2094))

- Updated the keyboard navigation on the `post-tabs` component. (by [@alizedebray](https://github.com/alizedebray) with [#2093](https://github.com/swisspost/design-system/pull/2093))

- Fixed tabs count announcement with VoiceOver. (by [@imagoiq](https://github.com/imagoiq) with [#2047](https://github.com/swisspost/design-system/pull/2047))

- Compressed styles output. (by [@imagoiq](https://github.com/imagoiq) with [#2098](https://github.com/swisspost/design-system/pull/2098))
- Updated dependencies:
  - @swisspost/design-system-styles@6.4.2

## 1.5.0

### Minor Changes

- Added the `post-tooltip` component. (by [@gfellerph](https://github.com/gfellerph) with [#1879](https://github.com/swisspost/design-system/pull/1879))

- Created the web component variant for the alert component. (by [@alizedebray](https://github.com/alizedebray) with [#1085](https://github.com/swisspost/design-system/pull/1085))

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-styles@6.4.1

## 1.4.0

### Minor Changes

- Added a new post-tabs component. (by [@alizedebray](https://github.com/alizedebray) with [#1181](https://github.com/swisspost/design-system/pull/1181))

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-styles@6.4.0

## 1.3.10

### Patch Changes

- Fixed collapsible/accordion styles that broke after Bootstrap removed several CSS custom properties. (by [@alizedebray](https://github.com/alizedebray) with [#1324](https://github.com/swisspost/design-system/pull/1324))
- Updated dependencies:
  - @swisspost/design-system-styles@6.3.0

## 1.3.9

### Patch Changes

- Fixed broken and outdated output structure of stencil build. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#1611](https://github.com/swisspost/design-system/pull/1611))
- Updated dependencies:
  - @swisspost/design-system-styles@6.2.6

## 1.3.8

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-styles@6.2.5

## 1.3.7

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-styles@6.2.4

## 1.3.6

### Patch Changes

- Fixed broken links to the storybook documentation. (by [@alizedebray](https://github.com/alizedebray) with [#1514](https://github.com/swisspost/design-system/pull/1514))

- Reintegrated mistakenly removed inline-styles into the `post-icon` component. Animations and scale modifiers now work as expected again. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#1531](https://github.com/swisspost/design-system/pull/1531))

- Implemented a workaround for the crossorigin problem in the `post-icon` component. Icons can now be loaded from cross-origin if the correct `img-src` is set in your CORS policy. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#1531](https://github.com/swisspost/design-system/pull/1531))
- Updated dependencies:
  - @swisspost/design-system-styles@6.2.3

## 1.3.5

### Patch Changes

- Refactored the `post-icon` icon loading mechanism. The same icon will no longer be loaded multiple times. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#1485](https://github.com/swisspost/design-system/pull/1485))
- Updated dependencies:
  - @swisspost/design-system-styles@6.2.2

## 1.3.4

### Patch Changes

- Updated the flip-v/flip-h properties of the `<post-icon>` component to corectly work with boolean inputs. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#1312](https://github.com/swisspost/design-system/pull/1312))

## 1.3.3

### Patch Changes

- Fixed package dependencies. Moved dependencies that are not being used in production to devDependencies in order to simplify and speed up the package install process. (by [@gfellerph](https://github.com/gfellerph) with [#1289](https://github.com/swisspost/design-system/pull/1289))

- Fixed the `post-icon` component to ensure that the icon is properly updated every time the value of the "name" property changes at runtime. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#1310](https://github.com/swisspost/design-system/pull/1310))

## 1.3.2

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-styles@6.0.0

## 1.3.1

### Patch Changes

- Reverted the update to Bootstrap 5.2 and Angular 15. This update should have been a major release and will be re-released as such as soon as possible. (by [@gfellerph](https://github.com/gfellerph) with [#1207](https://github.com/swisspost/design-system/pull/1207))
- Updated dependencies:
  - @swisspost/design-system-styles@5.4.1

## 1.3.0

### Minor Changes

- Major dependency update. The following versions are now supported:
  - Angular 15
  - Bootstrap 5.2.3
  - ng-bootstrap 14 (by [@oliverschuerch](https://github.com/oliverschuerch) with [#1146](https://github.com/swisspost/design-system/pull/1146))

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-styles@5.4.0

## 1.2.0

### Minor Changes

- Added an icon component that works together with @swisspost/design-system-icons for rendering any Post icon as an SVG. (by [@gfellerph](https://github.com/gfellerph) with [#933](https://github.com/swisspost/design-system/pull/933))

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-styles@5.3.2

## 1.1.0

### Minor Changes

- Created a collapsible component. (by [@alizedebray](https://github.com/alizedebray) with [#683](https://github.com/swisspost/design-system/pull/683))

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-styles@5.3.1

## 1.0.6

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-styles@5.3.0

## 1.0.5

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-styles@5.2.0

## 1.0.4

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-styles@5.1.3

## 1.0.3

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-styles@5.1.2

## 1.0.2

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-styles@5.1.1

## 1.0.1

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-styles@5.1.0

## 1.0.0

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-styles@5.0.0
