# @swisspost/design-system-documentation

## 7.1.0

### Minor Changes

- Added icon support to selectable and dismissible chips, and removed the checkmark from selectable chips to align with the new design. (by [@myrtasakellariou](https://github.com/myrtasakellariou) and [@swisspost-bot](https://github.com/swisspost-bot) with [#9061](https://github.com/swisspost/design-system/pull/9061))

### Patch Changes

- Fixed the version switch, the version number in the navigation and the package versions on the developer page and package pages no longer being shown in the documentation. (by [@yomonom](https://github.com/yomonom) and [@Copilot](https://github.com/Copilot) with [#9224](https://github.com/swisspost/design-system/pull/9224))

- Added a Usage tab to the Toast and Side Navigation documentation pages and moved the usage guidance, variants and examples from the Overview tab into it. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#9014](https://github.com/swisspost/design-system/pull/9014))
- Updated dependencies:
  - @swisspost/design-system-components@10.13.0
  - @swisspost/design-system-theme-ag-grid@10.13.0
  - @swisspost/internet-header@10.13.0
  - @swisspost/design-system-styles@10.13.0
  - @swisspost/design-system-components-react@10.13.0
  - @swisspost/design-system-styles-primeng@10.13.0
  - @swisspost/design-system-icons@10.13.0
  - @swisspost/design-system-tokens@10.13.0

## 7.0.0

### Major Changes

- Replaced the Storybook interface of the documentation with a new navigation built from Design System components. Highlights include:
  - Pages have readable addresses (e.g. `/components/breadcrumbs`). Existing links and bookmarks continue to work and are redirected to the new addresses.
  - The toolbar now features a palette control alongside the theme, appearance, and colour scheme controls. Your selection is added to the address, so a shared link shows the examples with the same settings.
  - The search function finds pages by alternative names, such as 'Text Field' for the form input. (by [@yomonom](https://github.com/yomonom) and [@Copilot](https://github.com/Copilot) with [#9032](https://github.com/swisspost/design-system/pull/9032))

### Minor Changes

- Added the `post-klp-login-widget` component to simplify KLP session handling for applications. Existing `post-menu` implementations remain supported with 100% backwards compatibility. (by [@oliverschuerch](https://github.com/oliverschuerch) and [@Copilot](https://github.com/Copilot) with [#8801](https://github.com/swisspost/design-system/pull/8801))

- Added the `klp-initial-state` property to the `swisspost-internet-header`. It is passed on to the login widget as `initial-state`, so a page that already knows whether the visitor is signed in can render the matching state right away. (by [@oliverschuerch](https://github.com/oliverschuerch) and [@Copilot](https://github.com/Copilot) with [#8801](https://github.com/swisspost/design-system/pull/8801))

### Patch Changes

- Updated the contact email for internet header configurations to `devops-pow@post.ch`. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#9094](https://github.com/swisspost/design-system/pull/9094))
- Updated dependencies:
  - @swisspost/design-system-icons@10.12.0
  - @swisspost/design-system-components@10.12.0
  - @swisspost/design-system-styles@10.12.0
  - @swisspost/internet-header@10.12.0
  - @swisspost/design-system-components-react@10.12.0
  - @swisspost/design-system-styles-primeng@10.12.0
  - @swisspost/design-system-theme-ag-grid@10.12.0
  - @swisspost/design-system-tokens@10.12.0

## 6.10.0

### Minor Changes

- Added an Accessibility Quick Check section to the About page, explaining what a quick check covers and how to order one. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#9016](https://github.com/swisspost/design-system/pull/9016))

- Added the About page, which replaces the Mission and Design Principles pages. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#8990](https://github.com/swisspost/design-system/pull/8990))

- Enabled client-side routing in the `post-logo` and `post-language-menu-item` components by allowing a routing-aware `<a>` (e.g. a Next.js `Link`) to be slotted inside instead of using the `url` property, so navigation no longer triggers a full page reload. (by [@leagrdv](https://github.com/leagrdv) with [#8565](https://github.com/swisspost/design-system/pull/8565))

- Added the `.post-tabs-container` wrapper class so page tabs size according to their nearest container. (by [@myrtasakellariou](https://github.com/myrtasakellariou) with [#8647](https://github.com/swisspost/design-system/pull/8647))

### Patch Changes

- Fixed `post-banner` always using `role="alert"`, which made screen readers interrupt the user for every banner. Only error banners now use `role="alert"`, all other types use `role="status"` and are announced politely. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#9050](https://github.com/swisspost/design-system/pull/9050))

- Fixed the documentation pages that did not adapt to the Cargo theme. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#8994](https://github.com/swisspost/design-system/pull/8994))

- Fixed the heading anchor link in the documentation being hidden behind the heading text instead of displaying next to it. (by [@AndrinAAF](https://github.com/AndrinAAF) with [#8835](https://github.com/swisspost/design-system/pull/8835))

- Fixed the documented style imports (tokens file required with `basics`, non-existing component files) and added them to the component pages that depend on global styles. Added the fonts import to `basics`, so components use the correct font without importing it separately. (by [@leagrdv](https://github.com/leagrdv), [@oliverschuerch](https://github.com/oliverschuerch) and [@Copilot](https://github.com/Copilot) with [#8768](https://github.com/swisspost/design-system/pull/8768))
- Updated dependencies:
  - @swisspost/design-system-icons@10.11.0
  - @swisspost/design-system-components@10.11.0
  - @swisspost/design-system-styles@10.11.0
  - @swisspost/design-system-components-react@10.11.0
  - @swisspost/internet-header@10.11.0
  - @swisspost/design-system-styles-primeng@10.11.0
  - @swisspost/design-system-theme-ag-grid@10.11.0
  - @swisspost/design-system-tokens@10.11.0

## 6.9.0

### Minor Changes

- Introduced the `form-grid` and `form-grid-control` classes to align complex forms in internal applications. (by [@leagrdv](https://github.com/leagrdv) with [#8720](https://github.com/swisspost/design-system/pull/8720))

### Patch Changes

- Added the dark mode on the fullscreen previews. (by [@leagrdv](https://github.com/leagrdv) with [#8873](https://github.com/swisspost/design-system/pull/8873))

- Added an option to the Tabs documentation to show Tab items with only text, only icons and with text and icons (by [@AndrinAAF](https://github.com/AndrinAAF), [@Copilot](https://github.com/Copilot) and [@alionazherdetska](https://github.com/alionazherdetska) with [#8804](https://github.com/swisspost/design-system/pull/8804))

- Updated the docs with inline notifications instead of banners. (by [@leagrdv](https://github.com/leagrdv) with [#8888](https://github.com/swisspost/design-system/pull/8888))

- Fixed the controls on the `post-side-navigation` documentation page not updating the demo. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#8752](https://github.com/swisspost/design-system/pull/8752))

- Changed the icon search to the new design. (by [@leagrdv](https://github.com/leagrdv) with [#8779](https://github.com/swisspost/design-system/pull/8779))

- Moved the legend documentation from `Typography` to `Components/Legend`. (by [@leagrdv](https://github.com/leagrdv) with [#8843](https://github.com/swisspost/design-system/pull/8843))

- Fixed the `post-header` demo on the documentation page reflecting the device layout of the page width instead of the demo width. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#8847](https://github.com/swisspost/design-system/pull/8847))
- Updated dependencies:
  - @swisspost/design-system-icons@10.10.0
  - @swisspost/design-system-components@10.10.0
  - @swisspost/design-system-styles@10.10.0
  - @swisspost/design-system-components-react@10.10.0
  - @swisspost/internet-header@10.10.0
  - @swisspost/design-system-styles-primeng@10.10.0
  - @swisspost/design-system-theme-ag-grid@10.10.0
  - @swisspost/design-system-tokens@10.10.0

## 6.8.0

### Minor Changes

- Documented the usage of the `@swisspost/design-system-components-angular` package with standalone components. (by [@leagrdv](https://github.com/leagrdv) with [#8870](https://github.com/swisspost/design-system/pull/8870))

- Updated the home page of the design system documentation to the new design. (by [@leagrdv](https://github.com/leagrdv) with [#8838](https://github.com/swisspost/design-system/pull/8838))

- Updated the footer examples with a revised selection of social icons as per the new Figma design. (by [@myrtasakellariou](https://github.com/myrtasakellariou) with [#8790](https://github.com/swisspost/design-system/pull/8790))

### Patch Changes

- Added an Accessibility tab to the Footer, Side Navigation and Toast documentation pages. (by [@alionazherdetska](https://github.com/alionazherdetska) and [@Copilot](https://github.com/Copilot) with [#8770](https://github.com/swisspost/design-system/pull/8770))

- Added a Header Selection Guide page to the header documentation, with a decision tree that helps choose the right header variant for a project. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#8820](https://github.com/swisspost/design-system/pull/8820))

- Fixed the heading link in the documentation overlapping the heading text when the heading wraps over multiple lines. (by [@Ant1Braun](https://github.com/Ant1Braun) with [#8547](https://github.com/swisspost/design-system/pull/8547))

- Redesigned the migration guide and added accordions for each section to make it easier to navigate. (by [@leagrdv](https://github.com/leagrdv) with [#8703](https://github.com/swisspost/design-system/pull/8703))

- Fixed an example in the header documentation showing a wrong code snippet for the user menu. (by [@leagrdv](https://github.com/leagrdv) with [#8722](https://github.com/swisspost/design-system/pull/8722))

- Put back the missing figma links on each component. (by [@leagrdv](https://github.com/leagrdv) with [#8723](https://github.com/swisspost/design-system/pull/8723))
- Updated dependencies:
  - @swisspost/design-system-icons@10.9.0
  - @swisspost/design-system-styles@10.9.0
  - @swisspost/design-system-components@10.9.0
  - @swisspost/internet-header@10.9.0
  - @swisspost/design-system-components-react@10.9.0
  - @swisspost/design-system-styles-primeng@10.9.0
  - @swisspost/design-system-theme-ag-grid@10.9.0
  - @swisspost/design-system-tokens@10.9.0

## 6.7.0

### Minor Changes

- Added the target group buttons on the `post-header` for Online Services. (by [@leagrdv](https://github.com/leagrdv) with [#8653](https://github.com/swisspost/design-system/pull/8653))

- Updated the toast documentation with accessibility guidance and recommended a custom Angular toast service as a migration path from the unmaintained `ngx-toastr` library. (by [@leagrdv](https://github.com/leagrdv) with [#8601](https://github.com/swisspost/design-system/pull/8601))

- Added migration information for the `ngbDatepicker` to the new `<post-date-picker>` component. (by [@leagrdv](https://github.com/leagrdv) with [#8594](https://github.com/swisspost/design-system/pull/8594))

### Patch Changes

- Fixed the styles import code block to copy the currently selected theme and appearance. (by [@leagrdv](https://github.com/leagrdv) with [#8491](https://github.com/swisspost/design-system/pull/8491))

- Removed the close button example in the Online Service header. (by [@leagrdv](https://github.com/leagrdv) with [#8614](https://github.com/swisspost/design-system/pull/8614))

- Added single-line inline notifications using the `.inline-notification-singleline` class and support for paragraph-only content when headings are unnecessary. (by [@leagrdv](https://github.com/leagrdv) with [#8573](https://github.com/swisspost/design-system/pull/8573))

- Aligned the user menu to the right edge of the avatar button in the `<post-header>` component. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#8558](https://github.com/swisspost/design-system/pull/8558))
- Updated dependencies:
  - @swisspost/design-system-icons@10.8.0
  - @swisspost/design-system-styles@10.8.0
  - @swisspost/design-system-components@10.8.0
  - @swisspost/internet-header@10.8.0
  - @swisspost/design-system-components-react@10.8.0
  - @swisspost/design-system-styles-primeng@10.8.0
  - @swisspost/design-system-theme-ag-grid@10.8.0
  - @swisspost/design-system-tokens@10.8.0

## 6.6.1

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-icons@10.7.0
  - @swisspost/design-system-styles@10.7.0
  - @swisspost/design-system-components@10.7.0
  - @swisspost/internet-header@10.7.0
  - @swisspost/design-system-components-react@10.7.0
  - @swisspost/design-system-styles-primeng@10.7.0
  - @swisspost/design-system-theme-ag-grid@10.7.0
  - @swisspost/design-system-tokens@10.7.0

## 6.6.0

### Minor Changes

- Added different page templates for the following errors: 400, 401, 403, 404, 451, 500, 503 and 504.  
  The previous 404 error page template is now deprecated. (by [@leagrdv](https://github.com/leagrdv) with [#8405](https://github.com/swisspost/design-system/pull/8405))

### Patch Changes

- Updated sample script for self-managed header implementations on which URLs to use when testing on int. (by [@gfellerph](https://github.com/gfellerph) with [#8483](https://github.com/swisspost/design-system/pull/8483))

- Enabled client-side routing in the `post-breadcrumbs` component by allowing a routing-aware `<a>` (e.g. a Next.js `Link`) to be slotted into `post-breadcrumb-item` and the home item, instead of relying on the `url`/`home-url` props, so navigation no longer triggers a full page reload. (by [@alionazherdetska](https://github.com/alionazherdetska), [@Copilot](https://github.com/Copilot) and [@myrtasakellariou](https://github.com/myrtasakellariou) with [#8427](https://github.com/swisspost/design-system/pull/8427))

- Fixed the pre-configured header story not sticking to the top when scrolling in the documentation. (by [@myrtasakellariou](https://github.com/myrtasakellariou) and [@myrta2302](https://github.com/myrta2302) with [#8412](https://github.com/swisspost/design-system/pull/8412))

- Aligned all examples of the `post-side-navigation-trigger` to have a consistent implementation across the documentation. (by [@leagrdv](https://github.com/leagrdv) with [#8469](https://github.com/swisspost/design-system/pull/8469))
- Updated dependencies:
  - @swisspost/design-system-icons@10.6.0
  - @swisspost/design-system-components@10.6.0
  - @swisspost/design-system-styles@10.6.0
  - @swisspost/internet-header@10.6.0
  - @swisspost/design-system-components-react@10.6.0
  - @swisspost/design-system-styles-primeng@10.6.0
  - @swisspost/design-system-theme-ag-grid@10.6.0
  - @swisspost/design-system-tokens@10.6.0

## 6.5.0

### Minor Changes

- Published the documentation for the `post-language-menu` and `post-language-menu-item` components. (by [@leagrdv](https://github.com/leagrdv) and [@myrta2302](https://github.com/myrta2302) with [#8350](https://github.com/swisspost/design-system/pull/8350))

- Added the inline notification component. (by [@hugomslv](https://github.com/hugomslv), [@alizedebray](https://github.com/alizedebray) and [@alionazherdetska](https://github.com/alionazherdetska) with [#7400](https://github.com/swisspost/design-system/pull/7400))

### Patch Changes

- chore(documentation): Removed the non-recommended `target="_blank"` from the `post-linkarea` component markup. (by [@myrtasakellariou](https://github.com/myrtasakellariou) with [#8220](https://github.com/swisspost/design-system/pull/8220))
- Updated dependencies:
  - @swisspost/design-system-styles@10.5.0
  - @swisspost/design-system-components@10.5.0
  - @swisspost/internet-header@10.5.0
  - @swisspost/design-system-styles-primeng@10.5.0
  - @swisspost/design-system-components-react@10.5.0
  - @swisspost/design-system-icons@10.5.0
  - @swisspost/design-system-theme-ag-grid@10.5.0
  - @swisspost/design-system-tokens@10.5.0

## 6.4.1

### Patch Changes

- Documented an example of self-managed header for online services. (by [@alizedebray](https://github.com/alizedebray) with [#8335](https://github.com/swisspost/design-system/pull/8335))

- Updated the `post-datepicker` component and its documentation page to demonstrate floating label support. (by [@myrta2302](https://github.com/myrta2302) with [#8054](https://github.com/swisspost/design-system/pull/8054))

- Updated the `SECURITY.md` file with information regarding v9 and v10. (by [@AndrinAAF](https://github.com/AndrinAAF), [@Copilot](https://github.com/Copilot) and [@alionazherdetska](https://github.com/alionazherdetska) with [#8256](https://github.com/swisspost/design-system/pull/8256))

- Added a warning that the `v10` Internet Header requires requesting a new Portal configuration and will not work with the old `v9` format. (by [@alionazherdetska](https://github.com/alionazherdetska) and [@alizedebray](https://github.com/alizedebray) with [#8355](https://github.com/swisspost/design-system/pull/8355))

- Updated `post-footer` to ensure consistent spacing regardless of its content. (by [@alizedebray](https://github.com/alizedebray) and [@alionazherdetska](https://github.com/alionazherdetska) with [#8306](https://github.com/swisspost/design-system/pull/8306))
- Updated dependencies:
  - @swisspost/design-system-icons@10.4.0
  - @swisspost/design-system-components@10.4.0
  - @swisspost/design-system-components-react@10.4.0
  - @swisspost/design-system-styles@10.4.0
  - @swisspost/internet-header@10.4.0
  - @swisspost/design-system-styles-primeng@10.4.0
  - @swisspost/design-system-theme-ag-grid@10.4.0
  - @swisspost/design-system-tokens@10.4.0

## 6.4.0

### Minor Changes

- Added support for customisable language links: language switch URLs can now be overridden by adding `<link rel="alternate" hreflang="..." href="...">` tags to the page `<head>`. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#8298](https://github.com/swisspost/design-system/pull/8298))

- Added package and peer-dependency shields with a package version history dialog, so each package's published versions and peer dependencies can be browsed directly in the documentation. (by [@oliverschuerch](https://github.com/oliverschuerch) and [@alionazherdetska](https://github.com/alionazherdetska) with [#8067](https://github.com/swisspost/design-system/pull/8067))

### Patch Changes

- Fixed the ngx-toastr samples to wrap `this.toastr` calls in a proper class context. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#8163](https://github.com/swisspost/design-system/pull/8163))

- Updated the packages displayed on the Introduction page of the documentation to link to their corresponding version tag on GitHub, rather than to the main branch. (by [@yomonom](https://github.com/yomonom) and [@alionazherdetska](https://github.com/alionazherdetska) with [#8248](https://github.com/swisspost/design-system/pull/8248))

- Updated the number input documentation to use a non-empty placeholder when floating labels are enabled. (by [@alizedebray](https://github.com/alizedebray) with [#8302](https://github.com/swisspost/design-system/pull/8302))

- Fixed a missing `const` in the theme-ag-grid usage sample. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#8163](https://github.com/swisspost/design-system/pull/8163))
- Updated dependencies:
  - @swisspost/design-system-icons@10.3.0
  - @swisspost/internet-header@10.3.0
  - @swisspost/design-system-components@10.3.0
  - @swisspost/design-system-styles@10.3.0
  - @swisspost/design-system-components-react@10.3.0
  - @swisspost/design-system-styles-primeng@10.3.0
  - @swisspost/design-system-theme-ag-grid@10.3.0
  - @swisspost/design-system-tokens@10.3.0

## 6.3.0

### Minor Changes

- Added Andrin Affolter to the documentation footer. (by [@AndrinAAF](https://github.com/AndrinAAF) and [@Copilot](https://github.com/Copilot) with [#8253](https://github.com/swisspost/design-system/pull/8253))

### Patch Changes

- Fixed incorrect `cellConfig` callback signature in the `<post-date-picker>` disable-dates documentation sample. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#8249](https://github.com/swisspost/design-system/pull/8249))
- Updated dependencies:
  - @swisspost/design-system-icons@10.2.0
  - @swisspost/internet-header@10.2.0
  - @swisspost/design-system-components@10.2.0
  - @swisspost/design-system-components-react@10.2.0
  - @swisspost/design-system-styles@10.2.0
  - @swisspost/design-system-styles-primeng@10.2.0
  - @swisspost/design-system-theme-ag-grid@10.2.0
  - @swisspost/design-system-tokens@10.2.0

## 6.2.0

### Minor Changes

- Added the _🆕 New_ status tag on all new components. (by [@leagrdv](https://github.com/leagrdv) with [#8071](https://github.com/swisspost/design-system/pull/8071))

### Patch Changes

- Added `sp-intranet-header` to `post-header` migration information on the migration guide. (by [@leagrdv](https://github.com/leagrdv) with [#8083](https://github.com/swisspost/design-system/pull/8083))

- Fixed a typo in the migration docs for skills installation script, the command can now be copy&pasted. (by [@gfellerph](https://github.com/gfellerph) with [#8183](https://github.com/swisspost/design-system/pull/8183))

- Added documentation for the internet header on how to import it into an Angular project. (by [@gfellerph](https://github.com/gfellerph) with [#8197](https://github.com/swisspost/design-system/pull/8197))

- Fixed the overlapping local nav and jobs controls in the header example. (by [@leagrdv](https://github.com/leagrdv) with [#8161](https://github.com/swisspost/design-system/pull/8161))

- Moved `post-side-navigation` example on the header docs to the Application header, and improved the Side navigation docs. (by [@leagrdv](https://github.com/leagrdv) with [#8088](https://github.com/swisspost/design-system/pull/8088))
- Updated dependencies:
  - @swisspost/design-system-icons@10.1.0
  - @swisspost/design-system-components@10.1.0
  - @swisspost/design-system-styles@10.1.0
  - @swisspost/design-system-components-react@10.1.0
  - @swisspost/internet-header@10.1.0
  - @swisspost/design-system-styles-primeng@10.1.0
  - @swisspost/design-system-theme-ag-grid@10.1.0
  - @swisspost/design-system-tokens@10.1.0

## 6.1.0

### Minor Changes

- Added information about how to migrate the `Post Icon Set` icons to the `UI Icon Sets` icons, in the `v9` to `v10` migration guide. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#7960](https://github.com/swisspost/design-system/pull/7960))

### Patch Changes

- Added `NgbTimepicker` migration information on the migration guide. (by [@leagrdv](https://github.com/leagrdv) with [#8028](https://github.com/swisspost/design-system/pull/8028))

- Added `NgbDropdown` and custom select migration information on the migration guide. (by [@leagrdv](https://github.com/leagrdv) with [#8016](https://github.com/swisspost/design-system/pull/8016))
- Updated dependencies:
  - @swisspost/design-system-components@10.0.1
  - @swisspost/design-system-styles@10.0.1
  - @swisspost/design-system-components-react@10.0.1
  - @swisspost/internet-header@10.0.1
  - @swisspost/design-system-styles-primeng@10.0.1
  - @swisspost/design-system-icons@10.0.1
  - @swisspost/design-system-theme-ag-grid@10.0.1
  - @swisspost/design-system-tokens@10.0.1

## 6.0.1

### Patch Changes

- Release v10.0.0 docs (by [@oliverschuerch](https://github.com/oliverschuerch) with [#8014](https://github.com/swisspost/design-system/pull/8014))

## 6.0.0

### Major Changes

- Removed the slider (form range) component - as it was depending on bootstrap - which will be replaced by a web component in the future. (by [@leagrdv](https://github.com/leagrdv) and [@alizedebray](https://github.com/alizedebray) with [#5850](https://github.com/swisspost/design-system/pull/5850))

- Removed the `<post-card-control>` web component. The component is now provided only as an HTML/CSS `Selection Card` implementation:
  - `.card-control` is now `.selection-card`
  - `.card-control--description` is now `.selection-card--description`
  - `.card-control--icon` is now `.selection-card--icon` (by [@oliverschuerch](https://github.com/oliverschuerch) with [#7026](https://github.com/swisspost/design-system/pull/7026))

- Removed the deprecated css component `.card-button`. (by [@leagrdv](https://github.com/leagrdv) with [#4950](https://github.com/swisspost/design-system/pull/4950))

- Removed the Monospace font from the typography page of the documentation (will not be available once Bootstrap isn't included anymore). (by [@schaertim](https://github.com/schaertim) and [@alizedebray](https://github.com/alizedebray) with [#3384](https://github.com/swisspost/design-system/pull/3384))

- Removed the `post-login-widget` component. The user menu can be built using the `post-menu` component by following the "Logged in" section in the header documentation. (by [@alizedebray](https://github.com/alizedebray) with [#7883](https://github.com/swisspost/design-system/pull/7883))

- Removed the deprecated notification overlay documentation page. (by [@leagrdv](https://github.com/leagrdv) and [@gfellerph](https://github.com/gfellerph) with [#5304](https://github.com/swisspost/design-system/pull/5304))

- Removed the `<post-tag>` component. The `.tag` class can be used instead. (by [@schaertim](https://github.com/schaertim) with [#5764](https://github.com/swisspost/design-system/pull/5764))

- Uninstalled **Intranet Header** package, documentation and all references to it. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#4587](https://github.com/swisspost/design-system/pull/4587))

- Removed deprecated `carousel` component. (by [@leagrdv](https://github.com/leagrdv) with [#4075](https://github.com/swisspost/design-system/pull/4075))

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

- Removed the `ng-bootstrap` dependency as well as all of the components built on it:
  - datepicker
  - timepicker
  - pagination
  - typeahead
  - dropdown
  - datatable
  - progressbar (by [@leagrdv](https://github.com/leagrdv) with [#5830](https://github.com/swisspost/design-system/pull/5830))

- Removed deprecated `topic-teaser`. (by [@leagrdv](https://github.com/leagrdv) with [#4056](https://github.com/swisspost/design-system/pull/4056))

- Removed the subnavigation component in favor of page tabs. (by [@alizedebray](https://github.com/alizedebray) with [#6913](https://github.com/swisspost/design-system/pull/6913))

### Minor Changes

- Added a new `.segmented-button` component, which allows users to toggle between two or more content sections within the same area on the screen. (by [@alionazherdetska](https://github.com/alionazherdetska) and [@gfellerph](https://github.com/gfellerph) with [#3879](https://github.com/swisspost/design-system/pull/3879))

- Added release lines for the styles package versions. (by [@leagrdv](https://github.com/leagrdv) with [#4827](https://github.com/swisspost/design-system/pull/4827))

- Added docs page for the new `.section` css component. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#4733](https://github.com/swisspost/design-system/pull/4733))

- Added the `<post-language-menu-item>` component, a header component made to enable users to select their preferred language. (by [@alizedebray](https://github.com/alizedebray) with [#3802](https://github.com/swisspost/design-system/pull/3802))

- Published `<post-date-picker>` web component. (by [@myrta2302](https://github.com/myrta2302) and [@swisspost-bot](https://github.com/swisspost-bot) with [#7316](https://github.com/swisspost/design-system/pull/7316))

- Added the `<post-togglebutton>` component. (by [@veyaromain](https://github.com/veyaromain) with [#3889](https://github.com/swisspost/design-system/pull/3889))

- Implemented simple check list component. (by [@myrta2302](https://github.com/myrta2302) with [#4171](https://github.com/swisspost/design-system/pull/4171))

- Added a new `@swisspost/design-system-theme-ag-grid` package, exposing a shared AG Grid theme so all applications use the same datatable styling and stay visually consistent. (by [@leagrdv](https://github.com/leagrdv) and [@alionazherdetska](https://github.com/alionazherdetska) with [#7253](https://github.com/swisspost/design-system/pull/7253))

- Updated icon search, by implementing a paging and separating icon sets from each other. (by [@oliverschuerch](https://github.com/oliverschuerch) and [@gfellerph](https://github.com/gfellerph) with [#4351](https://github.com/swisspost/design-system/pull/4351))

- Implemented the `<post-back-to-top>` component. (by [@myrta2302](https://github.com/myrta2302) and [@alizedebray](https://github.com/alizedebray) with [#3991](https://github.com/swisspost/design-system/pull/3991))

- Moved the form element `<input type="time" />` documentation to its own **Form timepicker** documentation page. (by [@leagrdv](https://github.com/leagrdv) with [#7199](https://github.com/swisspost/design-system/pull/7199))

- Increased browser coverage by adding `baseline widely available` query to the browserslistrc. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#7613](https://github.com/swisspost/design-system/pull/7613))

- Added a toolbar for switching the theme, channel, and mode of all stories. (by [@alizedebray](https://github.com/alizedebray) with [#3528](https://github.com/swisspost/design-system/pull/3528))

- Updated the Accessibility documentation, reorganized in multiple folders and added Grouping Controls section (by [@myrta2302](https://github.com/myrta2302) with [#3638](https://github.com/swisspost/design-system/pull/3638))

- Updated the Accessibility documentation section with Form Labels guidelines. (by [@myrta2302](https://github.com/myrta2302) with [#3835](https://github.com/swisspost/design-system/pull/3835))

- Added the `<post-number-input>` web component. (by [@leagrdv](https://github.com/leagrdv) with [#7415](https://github.com/swisspost/design-system/pull/7415))

- Added component `<post-avatar>` to show an avatar, based on different possible input data (gravatar by email, initials by first- and/or lastname, fallback). (by [@oliverschuerch](https://github.com/oliverschuerch), [@alizedebray](https://github.com/alizedebray) and [@gfellerph](https://github.com/gfellerph) with [#3352](https://github.com/swisspost/design-system/pull/3352))

- Added Form Footer component. (by [@leagrdv](https://github.com/leagrdv) and [@alizedebray](https://github.com/alizedebray) with [#3616](https://github.com/swisspost/design-system/pull/3616))

- Created the `.search-input` component. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#4099](https://github.com/swisspost/design-system/pull/4099))

- Enhanced component documentation to include a badge at the top of each page showing the package where the component can be found, clarifying which dependency needs to be installed to make it available in a project (by [@bucknatt](https://github.com/bucknatt) with [#5984](https://github.com/swisspost/design-system/pull/5984))

- Added styling support and documentation for the `<dialog>` element. The dialog will replace the current modal and notification overlay components coming from ng-bootstrap. (by [@gfellerph](https://github.com/gfellerph) and [@alizedebray](https://github.com/alizedebray) with [#2772](https://github.com/swisspost/design-system/pull/2772))

- Updated the styles for `.focus-ring` and added documentation. (by [@alionazherdetska](https://github.com/alionazherdetska) and [@alizedebray](https://github.com/alizedebray) with [#4543](https://github.com/swisspost/design-system/pull/4543))

- Updated the Link component styles to align with the new design, added a documentation page outlining the usage of the component. (by [@alionazherdetska](https://github.com/alionazherdetska), [@gfellerph](https://github.com/gfellerph) and [@alizedebray](https://github.com/alizedebray) with [#3590](https://github.com/swisspost/design-system/pull/3590))

- Renamed the `List Group` component to `List Interactive`, and their classes respectively from `.list-group` to `.list-interactive`. (by [@schaertim](https://github.com/schaertim) and [@alizedebray](https://github.com/alizedebray) with [#5675](https://github.com/swisspost/design-system/pull/5675))

- Added documentation outlining the mission statement of the Design System. (by [@alionazherdetska](https://github.com/alionazherdetska) and [@alizedebray](https://github.com/alizedebray) with [#3568](https://github.com/swisspost/design-system/pull/3568))

- Added the `<post-linkarea>` component. (by [@veyaromain](https://github.com/veyaromain) and [@alizedebray](https://github.com/alizedebray) with [#4030](https://github.com/swisspost/design-system/pull/4030))

- Added scroll buttons to `post-tabs` to allow navigating overflowing tab items. When the tabs container overflows horizontally, previous and next buttons appear to scroll through the available tabs. The buttons are labelled via the required `text-prev-tab-items` and `text-next-tab-items` props, which default to `"Previous tab items"` and `"Next tab items"` respectively. (by [@myrta2302](https://github.com/myrta2302) with [#7494](https://github.com/swisspost/design-system/pull/7494))

- Renamed the loader classes from `.loader-*` to `.spinner-*`. (by [@bucknatt](https://github.com/bucknatt) with [#6194](https://github.com/swisspost/design-system/pull/6194))

- Added Text Highlighted component. (by [@bashir-muhammad](https://github.com/bashir-muhammad) and [@gfellerph](https://github.com/gfellerph) with [#3586](https://github.com/swisspost/design-system/pull/3586))

- Added the `post-side-navigation` component. (by [@leagrdv](https://github.com/leagrdv) and [@gfellerph](https://github.com/gfellerph) with [#7972](https://github.com/swisspost/design-system/pull/7972))

- Implemented a `Divider` html/css component using tokens for styles. Divider documentation is also added to /Components/Divider page. (by [@bucknatt](https://github.com/bucknatt) with [#6783](https://github.com/swisspost/design-system/pull/6783))

- Added new Menu component (`<post-menu>`, `<post-menu-trigger>`, and `<post-menu-item>`) for creating accessible dropdown menus. (by [@alionazherdetska](https://github.com/alionazherdetska) and [@alizedebray](https://github.com/alizedebray) with [#3795](https://github.com/swisspost/design-system/pull/3795))

- Added the `<post-breadcrumb>` component to provide a standalone breadcrumb navigation solution. (by [@alionazherdetska](https://github.com/alionazherdetska) and [@gfellerph](https://github.com/gfellerph) with [#4065](https://github.com/swisspost/design-system/pull/4065))

- Added the skiplinks component to styles and documentation. (by [@leagrdv](https://github.com/leagrdv) with [#3875](https://github.com/swisspost/design-system/pull/3875))

- Documented the `<post-pagination>` component and added design-token–based styles aligned with the design. (by [@leagrdv](https://github.com/leagrdv) and [@alizedebray](https://github.com/alizedebray) with [#7163](https://github.com/swisspost/design-system/pull/7163))

- Moved the base typography elements into one single `Foundations > Typography` page and the "Text Highlighted" and "List" elements into the `Components` folder to align with Figma. (by [@bucknatt](https://github.com/bucknatt) with [#6508](https://github.com/swisspost/design-system/pull/6508))

- Added the `<post-closebutton>` web component. (by [@leagrdv](https://github.com/leagrdv) with [#3880](https://github.com/swisspost/design-system/pull/3880))

- Added Teaser Card component. (by [@leagrdv](https://github.com/leagrdv) and [@gfellerph](https://github.com/gfellerph) with [#4460](https://github.com/swisspost/design-system/pull/4460))

- Added a new App Store Badge component for promoting apps, supporting both Google Play and Apple App Store badges. (by [@alionazherdetska](https://github.com/alionazherdetska), [@Vandapanda](https://github.com/Vandapanda) and [@alizedebray](https://github.com/alizedebray) with [#3731](https://github.com/swisspost/design-system/pull/3731))

- Added documentation for design principles. (by [@alionazherdetska](https://github.com/alionazherdetska) and [@alizedebray](https://github.com/alizedebray) with [#3565](https://github.com/swisspost/design-system/pull/3565))

- Added paragraph element. (by [@bashir-muhammad](https://github.com/bashir-muhammad), [@alizedebray](https://github.com/alizedebray) and [@gfellerph](https://github.com/gfellerph) with [#3569](https://github.com/swisspost/design-system/pull/3569))

- Removed documentation for the `<post-logo>` component, as it is not intended for standalone use outside the header. (by [@leagrdv](https://github.com/leagrdv) and [@alizedebray](https://github.com/alizedebray) with [#6165](https://github.com/swisspost/design-system/pull/6165))

- Added Swiss Post Sans as the new default font. (by [@gfellerph](https://github.com/gfellerph) with [#4467](https://github.com/swisspost/design-system/pull/4467))

- Added lead text component for introductory paragraphs. (by [@bashir-muhammad](https://github.com/bashir-muhammad) and [@gfellerph](https://github.com/gfellerph) with [#3575](https://github.com/swisspost/design-system/pull/3575))

- Added a progressbar component used to indicate that the user's request has been received and the application is making progress toward completing the requested action. (by [@alizedebray](https://github.com/alizedebray) with [#7657](https://github.com/swisspost/design-system/pull/7657))

- Added the new `components-react` package to the Getting started guide for developers. (by [@leagrdv](https://github.com/leagrdv) with [#5831](https://github.com/swisspost/design-system/pull/5831))

- Added documentation describing how inputs can be combined with a datalist to offer suggested values, replacing the previous typeahead approach. (by [@alizedebray](https://github.com/alizedebray) with [#6941](https://github.com/swisspost/design-system/pull/6941))

- Added guidelines page on styling shadowdom parts. (by [@myrta2302](https://github.com/myrta2302) with [#4403](https://github.com/swisspost/design-system/pull/4403))

- Created a documentation page for the form hints. (by [@leagrdv](https://github.com/leagrdv) and [@alizedebray](https://github.com/alizedebray) with [#4086](https://github.com/swisspost/design-system/pull/4086))

- Added color palettes to easily apply colors to a page section using predefined color sets. (by [@alizedebray](https://github.com/alizedebray) with [#3850](https://github.com/swisspost/design-system/pull/3850))

- Added documentation for responsive design. (by [@leagrdv](https://github.com/leagrdv) with [#4452](https://github.com/swisspost/design-system/pull/4452))

- Added the `<post-language-menu>` component that enables users to change the language of a page. (by [@leagrdv](https://github.com/leagrdv) and [@gfellerph](https://github.com/gfellerph) with [#4044](https://github.com/swisspost/design-system/pull/4044))

- The `Multiple` and `Multiple Size` controls have been removed from the Form Select documentation and the Form Creation guideline. (by [@bucknatt](https://github.com/bucknatt) with [#6359](https://github.com/swisspost/design-system/pull/6359))

### Patch Changes

- Updated `post-tabs` component to the new Post Design. The `full-width` property has been removed as it is now enforced by design. (by [@myrta2302](https://github.com/myrta2302) with [#7494](https://github.com/swisspost/design-system/pull/7494))

- Moved `Heading` documentation from components to typography section. (by [@leagrdv](https://github.com/leagrdv) with [#4655](https://github.com/swisspost/design-system/pull/4655))

- Added a dedicated URL pointing to a @font-face definitions CSS file hosted on our CDN. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#4865](https://github.com/swisspost/design-system/pull/4865))

- Added more information on how to retrieve user data in order to build the user menu in the self-managed `post-header`. (by [@alizedebray](https://github.com/alizedebray) and [@alionazherdetska](https://github.com/alionazherdetska) with [#7885](https://github.com/swisspost/design-system/pull/7885))

- Updated the package output to fit with new PrimeNg API. It is no longer overriding the CSS styles behind the hood but now exports a preset to be used as the theme of PrimeNG.  
  To migrate, update your `app.config.ts` with the new preset:

  ```typescript
  import { providePrimeNG } from 'primeng/config';
  import SwissPostPreset from '@swisspost/design-system-styles-primeng';

  export const appConfig: ApplicationConfig = {
    providers: [
      providePrimeNG({
        theme: {
          preset: SwissPostPreset,
        },
      }),
    ],
  };
  ```

  And remove the following import from your `styles.scss`:

  ````scss
  @use '@swisspost/design-system-styles-primeng/primeng-theme';
  ``` (by [@leagrdv](https://github.com/leagrdv) with [#7919](https://github.com/swisspost/design-system/pull/7919))

  ````

- Updated basic `<ul>` element docs and moved them from `Utilities/Lists` to `Foundation/Typography/Lists`. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#3859](https://github.com/swisspost/design-system/pull/3859))

- Fixed `<post-tooltip>`, `<post-popover>` and `<post-menu>` not responding to user interactions in the Storybook docs preview on iOS. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#7699](https://github.com/swisspost/design-system/pull/7699))

- Removed the "Form Autocomplete" documentation page because the component is not ready for use. (by [@alizedebray](https://github.com/alizedebray) with [#7950](https://github.com/swisspost/design-system/pull/7950))

- Added documentation for developing and designing accessible webpages. (by [@leagrdv](https://github.com/leagrdv) with [#4847](https://github.com/swisspost/design-system/pull/4847))

- Added documentation for required and optional fields on form elements. (by [@leagrdv](https://github.com/leagrdv) with [#5622](https://github.com/swisspost/design-system/pull/5622))

- Removed the Card Product component. The `.product-card` and `product-navigation` classes are no longer effective. (by [@leagrdv](https://github.com/leagrdv) with [#7503](https://github.com/swisspost/design-system/pull/7503))

- Added a `side-nav` slot to the `<post-header>` component, enabling support for side navigation in the Application header. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#7958](https://github.com/swisspost/design-system/pull/7958))

- Removed deprecated ng-bootstrap modal documentation page. (by [@leagrdv](https://github.com/leagrdv) and [@gfellerph](https://github.com/gfellerph) with [#5309](https://github.com/swisspost/design-system/pull/5309))

- Removed the deprecated ng-bootstrap custom select documentation page. (by [@leagrdv](https://github.com/leagrdv) with [#5302](https://github.com/swisspost/design-system/pull/5302))

- Aligned `ngx-toastr` styling with the existing toast component and documented the integration. (by [@leagrdv](https://github.com/leagrdv) with [#7106](https://github.com/swisspost/design-system/pull/7106))
- Updated dependencies:
  - @swisspost/design-system-icons@10.0.0
  - @swisspost/design-system-components-react@10.0.0
  - @swisspost/design-system-styles@10.0.0
  - @swisspost/design-system-components@10.0.0
  - @swisspost/internet-header@10.0.0
  - @swisspost/design-system-tokens@10.0.0
  - @swisspost/design-system-theme-ag-grid@10.0.0
  - @swisspost/design-system-styles-primeng@10.0.0

## 6.0.0-next.77

### Major Changes

- Removed the `post-login-widget` component. The user menu can be built using the `post-menu` component by following the "Logged in" section in the header documentation. (by [@alizedebray](https://github.com/alizedebray) with [#7883](https://github.com/swisspost/design-system/pull/7883))

### Minor Changes

- Added scroll buttons to `post-tabs` to allow navigating overflowing tab items. When the tabs container overflows horizontally, previous and next buttons appear to scroll through the available tabs. The buttons are labelled via the required `text-prev-tab-items` and `text-next-tab-items` props, which default to `"Previous tab items"` and `"Next tab items"` respectively. (by [@myrta2302](https://github.com/myrta2302) with [#7494](https://github.com/swisspost/design-system/pull/7494))

- Added the `post-side-navigation` component. (by [@leagrdv](https://github.com/leagrdv) and [@gfellerph](https://github.com/gfellerph) with [#7972](https://github.com/swisspost/design-system/pull/7972))

### Patch Changes

- Updated `post-tabs` component to the new Post Design. The `full-width` property has been removed as it is now enforced by design. (by [@myrta2302](https://github.com/myrta2302) with [#7494](https://github.com/swisspost/design-system/pull/7494))

- Added more information on how to retrieve user data in order to build the user menu in the self-managed `post-header`. (by [@alizedebray](https://github.com/alizedebray) and [@alionazherdetska](https://github.com/alionazherdetska) with [#7885](https://github.com/swisspost/design-system/pull/7885))

- Updated the package output to fit with new PrimeNg API. It is no longer overriding the CSS styles behind the hood but now exports a preset to be used as the theme of PrimeNG.  
  To migrate, update your `app.config.ts` with the new preset:

  ```typescript
  import { providePrimeNG } from 'primeng/config';
  import SwissPostPreset from '@swisspost/design-system-styles-primeng';

  export const appConfig: ApplicationConfig = {
    providers: [
      providePrimeNG({
        theme: {
          preset: SwissPostPreset,
        },
      }),
    ],
  };
  ```

  And remove the following import from your `styles.scss`:

  ````scss
  @use '@swisspost/design-system-styles-primeng/primeng-theme';
  ``` (by [@leagrdv](https://github.com/leagrdv) with [#7919](https://github.com/swisspost/design-system/pull/7919))

  ````

- Added a `side-nav` slot to the `<post-header>` component, enabling support for side navigation in the Application header. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#7958](https://github.com/swisspost/design-system/pull/7958))
- Updated dependencies:
  - @swisspost/design-system-icons@10.0.0-next.76
  - @swisspost/design-system-components@10.0.0-next.76
  - @swisspost/design-system-styles@10.0.0-next.76
  - @swisspost/design-system-styles-primeng@10.0.0-next.76
  - @swisspost/design-system-components-react@10.0.0-next.76
  - @swisspost/internet-header@10.0.0-next.76
  - @swisspost/design-system-theme-ag-grid@10.0.0-next.76
  - @swisspost/design-system-tokens@10.0.0-next.76

## 6.0.0-next.76

### Minor Changes

- Added Header variant for Internal Applications. (by [@myrta2302](https://github.com/myrta2302) and [@alizedebray](https://github.com/alizedebray) with [#7758](https://github.com/swisspost/design-system/pull/7758))

### Patch Changes

- Removed the "Form Autocomplete" documentation page because the component is not ready for use. (by [@alizedebray](https://github.com/alizedebray) with [#7950](https://github.com/swisspost/design-system/pull/7950))

- Fixed `list-interactive-switch` not stretching to full width. Removed outdated text from the documentation. (by [@myrta2302](https://github.com/myrta2302) with [#7900](https://github.com/swisspost/design-system/pull/7900))
- Updated dependencies:
  - @swisspost/design-system-icons@10.0.0-next.75
  - @swisspost/design-system-styles@10.0.0-next.75
  - @swisspost/design-system-components@10.0.0-next.75
  - @swisspost/design-system-components-react@10.0.0-next.75
  - @swisspost/internet-header@10.0.0-next.75
  - @swisspost/design-system-theme-ag-grid@10.0.0-next.75
  - @swisspost/design-system-tokens@10.0.0-next.75

## 6.0.0-next.75

### Patch Changes

- Removed all status tags. Components will no longer be tagged for status because it confused more than it helped. (by [@gfellerph](https://github.com/gfellerph) with [#7841](https://github.com/swisspost/design-system/pull/7841))

- Fixed dark mode toggle for nested story previews. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#7864](https://github.com/swisspost/design-system/pull/7864))

- Fixed the story actions "View full screen" and "Copy deep link" in the header documentation page. Deleted the "Open in Codepen" action from all stories. (by [@alizedebray](https://github.com/alizedebray) with [#7856](https://github.com/swisspost/design-system/pull/7856))
- Updated dependencies:
  - @swisspost/design-system-icons@10.0.0-next.74
  - @swisspost/design-system-styles@10.0.0-next.74
  - @swisspost/internet-header@10.0.0-next.74
  - @swisspost/design-system-components@10.0.0-next.74
  - @swisspost/design-system-components-react@10.0.0-next.74
  - @swisspost/design-system-theme-ag-grid@10.0.0-next.74
  - @swisspost/design-system-tokens@10.0.0-next.74

## 6.0.0-next.74

### Patch Changes

- Fixed `<post-tooltip>`, `<post-popover>` and `<post-menu>` not responding to user interactions in the Storybook docs preview on iOS. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#7699](https://github.com/swisspost/design-system/pull/7699))
- Updated dependencies:
  - @swisspost/design-system-components@10.0.0-next.73
  - @swisspost/design-system-styles@10.0.0-next.73
  - @swisspost/design-system-components-react@10.0.0-next.73
  - @swisspost/internet-header@10.0.0-next.73
  - @swisspost/design-system-icons@10.0.0-next.73
  - @swisspost/design-system-theme-ag-grid@10.0.0-next.73
  - @swisspost/design-system-tokens@10.0.0-next.73

## 6.0.0-next.73

### Minor Changes

- Added a progressbar component used to indicate that the user's request has been received and the application is making progress toward completing the requested action. (by [@alizedebray](https://github.com/alizedebray) with [#7657](https://github.com/swisspost/design-system/pull/7657))

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@10.0.0-next.72
  - @swisspost/design-system-styles@10.0.0-next.72
  - @swisspost/internet-header@10.0.0-next.72
  - @swisspost/design-system-components-react@10.0.0-next.72
  - @swisspost/design-system-icons@10.0.0-next.72
  - @swisspost/design-system-theme-ag-grid@10.0.0-next.72
  - @swisspost/design-system-tokens@10.0.0-next.72

## 6.0.0-next.72

### Minor Changes

- Added a bottom-sheet variant for the dialog component. (by [@JoaoSequeira489](https://github.com/JoaoSequeira489) with [#7546](https://github.com/swisspost/design-system/pull/7546))

- Increased browser coverage by adding `baseline widely available` query to the browserslistrc. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#7613](https://github.com/swisspost/design-system/pull/7613))

### Patch Changes

- Updated the `post-login-widget`:
  - The slot `unauthenticated` has been renamed to `login-link`.
  - The slot `authenticated` has been renamed to `user-links` and should now only contain the links to show in the user menu (list of `post-menu-item`) when the user is authenticated. The trigger of the user menu with the avatar and user name is now handled internally by the component and should not be implemented by the consumer anymore.
  - Added three required props for labels: `textUserMenu`, `textUserMenuTrigger` and `textCurrentUser`. (by [@leagrdv](https://github.com/leagrdv) with [#7602](https://github.com/swisspost/design-system/pull/7602))

- Removed the `userId` property from the `post-avatar` component as it is no longer working. (by [@leagrdv](https://github.com/leagrdv) with [#7626](https://github.com/swisspost/design-system/pull/7626))
- Updated dependencies:
  - @swisspost/design-system-icons@10.0.0-next.71
  - @swisspost/design-system-components@10.0.0-next.71
  - @swisspost/design-system-styles@10.0.0-next.71
  - @swisspost/internet-header@10.0.0-next.71
  - @swisspost/design-system-components-react@10.0.0-next.71
  - @swisspost/design-system-theme-ag-grid@10.0.0-next.71
  - @swisspost/design-system-tokens@10.0.0-next.71

## 6.0.0-next.71

### Minor Changes

- Added an optional prefooter section to the `post-footer` component. (by [@leagrdv](https://github.com/leagrdv) with [#7630](https://github.com/swisspost/design-system/pull/7630))

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@10.0.0-next.70
  - @swisspost/internet-header@10.0.0-next.70
  - @swisspost/design-system-styles@10.0.0-next.70
  - @swisspost/design-system-components-react@10.0.0-next.70
  - @swisspost/design-system-icons@10.0.0-next.70
  - @swisspost/design-system-theme-ag-grid@10.0.0-next.70
  - @swisspost/design-system-tokens@10.0.0-next.70

## 6.0.0-next.70

### Patch Changes

- Changed the `post-stepper` component's **text-step-number** prop format from `Step #number:` to `Step {number}:`. (by [@leagrdv](https://github.com/leagrdv) with [#7581](https://github.com/swisspost/design-system/pull/7581))

- Removed palette class support from `post-tooltip`. The tooltip now always uses the accent palette and no longer requires or accepts a palette class. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#7544](https://github.com/swisspost/design-system/pull/7544))
- Updated dependencies:
  - @swisspost/design-system-icons@10.0.0-next.69
  - @swisspost/design-system-components@10.0.0-next.69
  - @swisspost/design-system-components-react@10.0.0-next.69
  - @swisspost/design-system-styles@10.0.0-next.69
  - @swisspost/internet-header@10.0.0-next.69
  - @swisspost/design-system-theme-ag-grid@10.0.0-next.69
  - @swisspost/design-system-tokens@10.0.0-next.69

## 6.0.0-next.69

### Minor Changes

- Added two props to the `post-breadcrumb-item`:
  - `label`: ARIA label, screen readers will use this instead of the breadcrumb item content.
  - `description`: ARIA description for additional context, read after the breadcrumb item content or `label`. (by [@leagrdv](https://github.com/leagrdv) with [#7271](https://github.com/swisspost/design-system/pull/7271))

- Added standalone entry points for the components-react package, to provide fine grained import options. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#7559](https://github.com/swisspost/design-system/pull/7559))

- Updated the `swisspost-internet-breadcrumbs` to the new config and removed the `hide-buttons` prop as well as the `toggleOverlayById` method. (by [@leagrdv](https://github.com/leagrdv) with [#7271](https://github.com/swisspost/design-system/pull/7271))

- Added the `post-login-widget` component, which conditionally renders its authenticated or unauthenticated slot based on the KLP session API response. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#7580](https://github.com/swisspost/design-system/pull/7580))

### Patch Changes

- Updated the tag component (HTML/CSS) to match the latest design. The `.tag-danger` variant has been renamed to `.tag-error`, and the `.tag-yellow` and `.tag-white` have been removed. (by [@leagrdv](https://github.com/leagrdv) with [#7481](https://github.com/swisspost/design-system/pull/7481))

- Removed the `index.scss` and `intranet.scss` files. The following entrypoints need to be used instead:
  - For internet facing applications, use `post-default.scss` instead of `index.scss`
  - For internal applications, use `post-compact.scss` instead of `intranet.scss` (by [@leagrdv](https://github.com/leagrdv) with [#7535](https://github.com/swisspost/design-system/pull/7535))

- Updated the button group component (HTML/CSS) to match the latest design and introduced a vertical layout variant.  
  This update adds a vertical option (`.btn-group-vertical`) along with responsive modifier classes (e.g. .`btn-group-md-vertical`, `btn-group-lg-horizontal`) to allow switching between horizontal and vertical orientations at different breakpoints. (by [@leagrdv](https://github.com/leagrdv) with [#7471](https://github.com/swisspost/design-system/pull/7471))
- Updated dependencies:
  - @swisspost/design-system-icons@10.0.0-next.68
  - @swisspost/design-system-components@10.0.0-next.68
  - @swisspost/design-system-styles@10.0.0-next.68
  - @swisspost/design-system-components-react@10.0.0-next.68
  - @swisspost/internet-header@10.0.0-next.68
  - @swisspost/design-system-theme-ag-grid@10.0.0-next.68
  - @swisspost/design-system-tokens@10.0.0-next.68

## 6.0.0-next.68

### Minor Changes

- Added the `post-number-input` web component. (by [@leagrdv](https://github.com/leagrdv) with [#7415](https://github.com/swisspost/design-system/pull/7415))

- Added the small variant class `.form-check-sm` to the form radio button. (by [@bucknatt](https://github.com/bucknatt) with [#6805](https://github.com/swisspost/design-system/pull/6805))

- Tokenized the styles of the `.selection-card` component. (by [@leagrdv](https://github.com/leagrdv) with [#7446](https://github.com/swisspost/design-system/pull/7446))

### Patch Changes

- Added migration information for the Card Control component. (by [@bucknatt](https://github.com/bucknatt) with [#7220](https://github.com/swisspost/design-system/pull/7220))

- Addressed inconsistencies across the form elements documentation and updated the validation guidelines for radio button elements. (by [@leagrdv](https://github.com/leagrdv) with [#7443](https://github.com/swisspost/design-system/pull/7443))

- Improved the code snippets in the migration guide documentation. (by [@leagrdv](https://github.com/leagrdv) with [#7404](https://github.com/swisspost/design-system/pull/7404))

- Updated the _Job_ button name and icon of the `post-header` examples to align with design. (by [@leagrdv](https://github.com/leagrdv) with [#7461](https://github.com/swisspost/design-system/pull/7461))

- Removed the Card Product component. The `.product-card` and `product-navigation` classes are no longer effective. (by [@leagrdv](https://github.com/leagrdv) with [#7503](https://github.com/swisspost/design-system/pull/7503))

- Fixed a bug in the migration guide where individual task checkboxes were not correctly saving their state to localStorage. (by [@leagrdv](https://github.com/leagrdv) with [#7505](https://github.com/swisspost/design-system/pull/7505))
- Updated dependencies:
  - @swisspost/design-system-icons@10.0.0-next.67
  - @swisspost/design-system-components@10.0.0-next.67
  - @swisspost/design-system-styles@10.0.0-next.67
  - @swisspost/design-system-components-react@10.0.0-next.67
  - @swisspost/internet-header@10.0.0-next.67
  - @swisspost/design-system-theme-ag-grid@10.0.0-next.67
  - @swisspost/design-system-tokens@10.0.0-next.67

## 6.0.0-next.67

### Minor Changes

- Published `post-date-picker` web component. (by [@myrta2302](https://github.com/myrta2302) with [#7316](https://github.com/swisspost/design-system/pull/7316))

- Added an optional `selected-index` prop to the `post-stepper` to indicate the user's currently selected step. (by [@leagrdv](https://github.com/leagrdv) with [#7266](https://github.com/swisspost/design-system/pull/7266))

### Patch Changes

- Renamed the Card control component to Selection card, along with its classes:
  - `.card-control` is now `.selection-card`
  - `.card-control--description` is now `.selection-card--description`
  - `.card-control--icon` is now `.selection-card--icon` (by [@leagrdv](https://github.com/leagrdv) with [#7398](https://github.com/swisspost/design-system/pull/7398))

- Deprecated `.form-select-empty` CSS class. Floating label behavior is now automatic.  
  BEFORE:

  ```html
  <select class="form-select form-select-empty">
    <option></option>
    <option value="1">Option 1</option>
  </select>
  ```

  AFTER:

  ````html
  <select class="form-select">
    <option></option>
    <option value="1">Option 1</option>
  </select>
  ``` (by [@leagrdv](https://github.com/leagrdv) with
  [#7393](https://github.com/swisspost/design-system/pull/7393))
  ````

- Updated dependencies:
  - @swisspost/design-system-icons@10.0.0-next.66
  - @swisspost/design-system-components@10.0.0-next.66
  - @swisspost/design-system-styles@10.0.0-next.66
  - @swisspost/design-system-components-react@10.0.0-next.66
  - @swisspost/internet-header@10.0.0-next.66
  - @swisspost/design-system-theme-ag-grid@10.0.0-next.66
  - @swisspost/design-system-tokens@10.0.0-next.66

## 6.0.0-next.66

### Major Changes

- Removes the `post-card-control` web component. The component is now provided only as an HTML/CSS `.card-control` implementation. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#7026](https://github.com/swisspost/design-system/pull/7026))

### Minor Changes

- Introduces a new HTML/CSS `.card-control` component that consolidates the previous `.radio-button-card`, `.checkbox-button-card`, and the `post-card-control` web component into a simplified, single HTML/CSS implementation. This brings consistent styling, behavior, and token usage across the design system while preserving and unifying existing functionality. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#7026](https://github.com/swisspost/design-system/pull/7026))

- Added the small variant `.form-control-sm` to the text input. (by [@leagrdv](https://github.com/leagrdv) with [#7330](https://github.com/swisspost/design-system/pull/7330))

- Added the small variant `.form-select-sm` to the select. (by [@leagrdv](https://github.com/leagrdv) with [#7333](https://github.com/swisspost/design-system/pull/7333))

### Patch Changes

- Added a section in the migration guide on how to run the automigration scripts. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#7296](https://github.com/swisspost/design-system/pull/7296))
- Updated dependencies:
  - @swisspost/design-system-icons@10.0.0-next.65
  - @swisspost/design-system-styles@10.0.0-next.65
  - @swisspost/design-system-components@10.0.0-next.65
  - @swisspost/design-system-tokens@10.0.0-next.65
  - @swisspost/design-system-components-react@10.0.0-next.65
  - @swisspost/internet-header@10.0.0-next.65
  - @swisspost/design-system-theme-ag-grid@10.0.0-next.65

## 6.0.0-next.65

### Minor Changes

- Added a new `@swisspost/design-system-theme-ag-grid` package, exposing a shared AG Grid theme so all applications use the same datatable styling and stay visually consistent. (by [@leagrdv](https://github.com/leagrdv) with [#7253](https://github.com/swisspost/design-system/pull/7253))

- Added the small variant class `.form-check-sm` to the form checkbox. (by [@bucknatt](https://github.com/bucknatt) with [#7211](https://github.com/swisspost/design-system/pull/7211))

### Patch Changes

- Added two required properties for the `swisspost-internet-footer` component:
  - `textFooter` a visually hidden label for the footer.
  - `textCookieSettings` a label for the "Cookie Settings" button. (by [@alizedebray](https://github.com/alizedebray) with [#7239](https://github.com/swisspost/design-system/pull/7239))
- Updated dependencies:
  - @swisspost/design-system-icons@10.0.0-next.64
  - @swisspost/internet-header@10.0.0-next.64
  - @swisspost/design-system-components@10.0.0-next.64
  - @swisspost/design-system-theme-ag-grid@10.0.0-next.64
  - @swisspost/design-system-styles@10.0.0-next.64
  - @swisspost/design-system-components-react@10.0.0-next.64
  - @swisspost/design-system-tokens@10.0.0-next.64

## 6.0.0-next.64

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-icons@10.0.0-next.63
  - @swisspost/design-system-components@10.0.0-next.63
  - @swisspost/design-system-components-react@10.0.0-next.63
  - @swisspost/design-system-styles@10.0.0-next.63
  - @swisspost/internet-header@10.0.0-next.63
  - @swisspost/design-system-tokens@10.0.0-next.63

## 6.0.0-next.63

### Minor Changes

- Moved the form element `<input type="time" />` documentation to its own **Form timepicker** documentation page. (by [@leagrdv](https://github.com/leagrdv) with [#7199](https://github.com/swisspost/design-system/pull/7199))

- Documented the `post-pagination` component and added design-token–based styles aligned with the design. (by [@leagrdv](https://github.com/leagrdv) with [#7163](https://github.com/swisspost/design-system/pull/7163))

### Patch Changes

- Updated the `post-header` documentation to remove the `variant="list"` attribute from the `post-language-menu`. Removing this attribute enables correct server-side rendering of the language menu. (by [@alizedebray](https://github.com/alizedebray) with [#7178](https://github.com/swisspost/design-system/pull/7178))

- Fixed close button alignment on the detail panel of the search icon page. (by [@leagrdv](https://github.com/leagrdv) with [#7207](https://github.com/swisspost/design-system/pull/7207))

- Documented the usage of a popover with an info icon. (by [@leagrdv](https://github.com/leagrdv) with [#7153](https://github.com/swisspost/design-system/pull/7153))
- Updated dependencies:
  - @swisspost/design-system-icons@10.0.0-next.62
  - @swisspost/design-system-components@10.0.0-next.62
  - @swisspost/design-system-styles@10.0.0-next.62
  - @swisspost/design-system-components-react@10.0.0-next.62
  - @swisspost/internet-header@10.0.0-next.62
  - @swisspost/design-system-tokens@10.0.0-next.62

## 6.0.0-next.62

### Patch Changes

- Updated the table documentation to recommend using AG Grid instead of the PrimeNG DataTable. (by [@alizedebray](https://github.com/alizedebray) with [#7139](https://github.com/swisspost/design-system/pull/7139))

- Aligned `ngx-toastr` styling with the existing toast component and documented the integration. (by [@leagrdv](https://github.com/leagrdv) with [#7106](https://github.com/swisspost/design-system/pull/7106))
- Updated dependencies:
  - @swisspost/design-system-icons@10.0.0-next.61
  - @swisspost/design-system-styles@10.0.0-next.61
  - @swisspost/design-system-components@10.0.0-next.61
  - @swisspost/design-system-components-react@10.0.0-next.61
  - @swisspost/internet-header@10.0.0-next.61
  - @swisspost/design-system-tokens@10.0.0-next.61

## 6.0.0-next.61

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-icons@10.0.0-next.60
  - @swisspost/design-system-styles@10.0.0-next.60
  - @swisspost/design-system-components@10.0.0-next.60
  - @swisspost/design-system-components-react@10.0.0-next.60
  - @swisspost/internet-header@10.0.0-next.60
  - @swisspost/design-system-tokens@10.0.0-next.60

## 6.0.0-next.60

### Minor Changes

- Added documentation describing how inputs can be combined with a datalist to offer suggested values, replacing the previous typeahead approach. (by [@alizedebray](https://github.com/alizedebray) with [#6941](https://github.com/swisspost/design-system/pull/6941))

### Patch Changes

- Documented landmark and placement guidance for `post-header` and `post-footer` components. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#6992](https://github.com/swisspost/design-system/pull/6992))

- Updated the button group documentation to present the radio button variant as the primary example. (by [@alizedebray](https://github.com/alizedebray) with [#6951](https://github.com/swisspost/design-system/pull/6951))

- Update react docs with usage info for the new icons export. (by [@gfellerph](https://github.com/gfellerph) with [#7011](https://github.com/swisspost/design-system/pull/7011))
- Updated dependencies:
  - @swisspost/design-system-components-react@10.0.0-next.59
  - @swisspost/design-system-icons@10.0.0-next.59
  - @swisspost/design-system-components@10.0.0-next.59
  - @swisspost/design-system-styles@10.0.0-next.59
  - @swisspost/internet-header@10.0.0-next.59
  - @swisspost/design-system-tokens@10.0.0-next.59

## 6.0.0-next.59

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-icons@10.0.0-next.58
  - @swisspost/design-system-components@10.0.0-next.58
  - @swisspost/design-system-styles@10.0.0-next.58
  - @swisspost/design-system-components-react@10.0.0-next.58
  - @swisspost/internet-header@10.0.0-next.58
  - @swisspost/design-system-tokens@10.0.0-next.58

## 6.0.0-next.58

### Patch Changes

- Updated the `post-language-menu` accessible description to use a template with a `#name` placeholder, which is dynamically replaced with the selected language name. (by [@myrta2302](https://github.com/myrta2302) with [#6923](https://github.com/swisspost/design-system/pull/6923))

- Reverted changes that enabled using sections within containers, as they caused overflow issues in Chromium-based browsers. (by [@alizedebray](https://github.com/alizedebray) with [#6989](https://github.com/swisspost/design-system/pull/6989))

- Updated the documentation of the card component. (by [@hugomslv](https://github.com/hugomslv) with [#6415](https://github.com/swisspost/design-system/pull/6415))

- Fixed the `full-width` attribute not working as intended in the header documentation page. (by [@alizedebray](https://github.com/alizedebray) with [#6993](https://github.com/swisspost/design-system/pull/6993))

- Updated maximum width of the section from 1920px to 1440px. (by [@alizedebray](https://github.com/alizedebray) with [#6993](https://github.com/swisspost/design-system/pull/6993))

- Updated the migration guide to show deprecated CSS classes that can now be automatically migrated. (by [@myrta2302](https://github.com/myrta2302) with [#6893](https://github.com/swisspost/design-system/pull/6893))
- Updated dependencies:
  - @swisspost/design-system-icons@10.0.0-next.57
  - @swisspost/design-system-components@10.0.0-next.57
  - @swisspost/design-system-styles@10.0.0-next.57
  - @swisspost/design-system-components-react@10.0.0-next.57
  - @swisspost/internet-header@10.0.0-next.57
  - @swisspost/design-system-tokens@10.0.0-next.57

## 6.0.0-next.57

### Major Changes

- Removed the language switch from the documented components since it belongs to the `post-header` and should not be used independently. (by [@alizedebray](https://github.com/alizedebray) with [#6622](https://github.com/swisspost/design-system/pull/6622))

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

- Renamed `post-accordion-item` parts to avoid naming confusions with other components.
  - `::part(button)` is now `::part(post-accordion-button)`.
  - `::part(body)` is now `::part(post-accordion-body)`. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#6676](https://github.com/swisspost/design-system/pull/6676))

- Removed the subnavigation component in favor of page tabs. (by [@alizedebray](https://github.com/alizedebray) with [#6913](https://github.com/swisspost/design-system/pull/6913))

### Minor Changes

- Implemented a `Divider` html/css component using tokens for styles. Divider documentation is also added to /Components/Divider page. (by [@bucknatt](https://github.com/bucknatt) with [#6783](https://github.com/swisspost/design-system/pull/6783))

- Moved the base typography elements into one single `Foundations > Typography` page and the "Text Highlighted" and "List" elements into the `Components` folder to align with Figma. (by [@bucknatt](https://github.com/bucknatt) with [#6508](https://github.com/swisspost/design-system/pull/6508))

- Added navigation variant to the `post-tabs` component, enabling anchor-based navigation. The component now automatically detects whether `post-tab-item` elements contain anchor links and switches between panels and navigation variants accordingly. The `aria-current="page"` attribute must be manually added to the anchor element representing the current page to ensure proper styling and accessibility. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#6350](https://github.com/swisspost/design-system/pull/6350))

### Patch Changes

- Updated `post-header` to prevent unnecessary h-tags. An h-tag can now only be used for the header title in microsite or one-page variants, other elements no longer use h-tags. (by [@alizedebray](https://github.com/alizedebray) with [#6693](https://github.com/swisspost/design-system/pull/6693))

- Improved accessibility by updating minimum font-size to 14px and converting font-size units from px to rem. (by [@bucknatt](https://github.com/bucknatt) with [#5964](https://github.com/swisspost/design-system/pull/5964))

- Renamed `post-tabs` parts to avoid naming confusions with other components.
  - `::part(tabs)` is now `::part(post-tabs)`.
  - `::part(content)` is now `::part(post-tabs-content)`. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#6806](https://github.com/swisspost/design-system/pull/6806))

- Integrated the burger menu button into the `<post-header>` by removing the previous `post-togglebutton` slot and introducing the required `textMenu` prop. (by [@myrta2302](https://github.com/myrta2302) with [#6801](https://github.com/swisspost/design-system/pull/6801))

- Fixed `post-banner` becoming unstyled when changing the type control in Storybook. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#6756](https://github.com/swisspost/design-system/pull/6756))

- Added a required `caption` property to the `post-mainnavigation` component for the accessible name of the navigation landmark. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#6841](https://github.com/swisspost/design-system/pull/6841))

- Updated styles for elements slotted in the `post-header` component. Slotted lists should now omit the `.list-inline` class and will be automatically styled as part of the `post-header`.
  Keeping the `.list-inline` class will cause incorrect spacing between header elements. (by [@alizedebray](https://github.com/alizedebray) with [#6661](https://github.com/swisspost/design-system/pull/6661))

- Prevented JSON parsing errors by safely handling legacy `devModeEnabled` values in local storage. (by [@leagrdv](https://github.com/leagrdv) with [#6835](https://github.com/swisspost/design-system/pull/6835))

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

- Refactored the icon mixins so that icons no longer need to be included separately, imports are now handled automatically. The `custom-property` mixin as therefore be removed entirely.

  The `icon` mixin arguments have also been updated: `$height` and `$width` have been replaced with a single `$size` since all icons are square. (by [@alizedebray](https://github.com/alizedebray) with [#6836](https://github.com/swisspost/design-system/pull/6836))

- Renamed `post-menu` parts to avoid naming confusions with other components.
  - `::part(menu)` is now `::part(post-menu)`. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#6806](https://github.com/swisspost/design-system/pull/6806))

- Removed `local-controls` and `navigation-controls` slots from the `post-header` component. Use the new `local-nav` slot for all application-specific controls. (by [@alizedebray](https://github.com/alizedebray) with [#6747](https://github.com/swisspost/design-system/pull/6747))

- Changed hover background color of buttons in previews for better readability. (by [@leagrdv](https://github.com/leagrdv) with [#6748](https://github.com/swisspost/design-system/pull/6748))

- Renamed language components for improved semantic clarity:
  - `post-language-switch` → `post-language-menu`
  - `post-language-option` → `post-language-menu-item`

  Component tags must be updated accordingly. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#6773](https://github.com/swisspost/design-system/pull/6773))

- Simplified the `post-footer` component by removing the `post-list` and `post-list-item`. The footer now only uses simple `ul` and `li` tags. (by [@leagrdv](https://github.com/leagrdv) with [#6740](https://github.com/swisspost/design-system/pull/6740))

- Added padding in the version selector for better readability. (by [@bucknatt](https://github.com/bucknatt) with [#6698](https://github.com/swisspost/design-system/pull/6698))

- Updated documentation:
  - Changed the main Figma link in the `Introduction` page
  - Restored the list of HTML components in the `Getting Started > Developer` page (by [@leagrdv](https://github.com/leagrdv) with [#6755](https://github.com/swisspost/design-system/pull/6755))

- Fixed theme in storybook not being added correctly in production mode. (by [@leagrdv](https://github.com/leagrdv) with [#6717](https://github.com/swisspost/design-system/pull/6717))
- Updated dependencies:
  - @swisspost/design-system-icons@10.0.0-next.56
  - @swisspost/design-system-components@10.0.0-next.56
  - @swisspost/design-system-styles@10.0.0-next.56
  - @swisspost/design-system-components-react@10.0.0-next.56
  - @swisspost/internet-header@10.0.0-next.56
  - @swisspost/design-system-tokens@10.0.0-next.56

## 6.0.0-next.56

### Patch Changes

- Removed the need for a palette class on the dialog component. (by [@alizedebray](https://github.com/alizedebray) with [#6625](https://github.com/swisspost/design-system/pull/6625))

- Removed the HTML stepper component and replaced it with new `post-stepper` and `post-stepper-item` web components. (by [@leagrdv](https://github.com/leagrdv) with [#6502](https://github.com/swisspost/design-system/pull/6502))

- Removed the default slot from the `post-header` component. Content previously placed in the default slot should now be assigned to the `local-controls` slot. (by [@alizedebray](https://github.com/alizedebray) with [#6512](https://github.com/swisspost/design-system/pull/6512))

- Added the `data-type` attribute to the dialog component. The icon is now automatically selected based on this attribute and limited to the four signal types: info, success, warning, and error. (by [@alizedebray](https://github.com/alizedebray) with [#6625](https://github.com/swisspost/design-system/pull/6625))

- Removed the `slot` attribute from the `post-mainnavigation` host. The slot must now be added manually to position the `post-mainnavigation` correctly within the `post-header` component. (by [@alizedebray](https://github.com/alizedebray) with [#6512](https://github.com/swisspost/design-system/pull/6512))

- Updated sections to ensure they function correctly when nested inside containers. (by [@alizedebray](https://github.com/alizedebray) with [#6641](https://github.com/swisspost/design-system/pull/6641))
- Updated dependencies:
  - @swisspost/design-system-icons@10.0.0-next.55
  - @swisspost/design-system-components@10.0.0-next.55
  - @swisspost/design-system-styles@10.0.0-next.55
  - @swisspost/design-system-components-react@10.0.0-next.55
  - @swisspost/internet-header@10.0.0-next.55
  - @swisspost/design-system-tokens@10.0.0-next.55

## 6.0.0-next.55

### Minor Changes

- Updated the `post-header` to use aria-current="location" for active header links outside main navigation to improve accessibility. (by [@myrta2302](https://github.com/myrta2302) with [#6566](https://github.com/swisspost/design-system/pull/6566))

### Patch Changes

- Updated the migration guide to improve clarity and usability, making it more user-friendly and understandable, and added detailed instructions for removing Bootstrap and Ng-Bootstrap along with general migration guidance. (by [@leagrdv](https://github.com/leagrdv) with [#6565](https://github.com/swisspost/design-system/pull/6565))

- Updated several outdated Figma links to point to the correct design. (by [@leagrdv](https://github.com/leagrdv) with [#6592](https://github.com/swisspost/design-system/pull/6592))
- Updated dependencies:
  - @swisspost/design-system-icons@10.0.0-next.54
  - @swisspost/design-system-components@10.0.0-next.54
  - @swisspost/design-system-styles@10.0.0-next.54
  - @swisspost/design-system-components-react@10.0.0-next.54
  - @swisspost/internet-header@10.0.0-next.54
  - @swisspost/design-system-tokens@10.0.0-next.54

## 6.0.0-next.54

### Patch Changes

- Fixed missing validation message in the checkbox documentation. (by [@leagrdv](https://github.com/leagrdv) with [#6574](https://github.com/swisspost/design-system/pull/6574))
- Updated dependencies:
  - @swisspost/design-system-styles@10.0.0-next.53
  - @swisspost/design-system-components@10.0.0-next.53
  - @swisspost/internet-header@10.0.0-next.53
  - @swisspost/design-system-components-react@10.0.0-next.53
  - @swisspost/design-system-tokens@10.0.0-next.53
  - @swisspost/design-system-icons@10.0.0-next.53

## 6.0.0-next.53

### Minor Changes

- Removed default svg-icons from all navigation entries. Introduced state-specific icons for individual components to indicate their current development status:
  - In Progress ⏳: This component has open issues or tasks that need to be fixed before it can be used.
  - Experimental 🧪: This component has been newly introduced and you might experience some bumps while using it.
  - Stable (No icon): This component is tested, has some mileage, other projects are already successfully implementing it, it's safe to use this.
  - Deprecated ⛔: This component will be removed in an upcoming major version. (by [@bucknatt](https://github.com/bucknatt) with [#6044](https://github.com/swisspost/design-system/pull/6044))

- Enhanced component documentation to include a badge at the top of each page showing the package where the component can be found, clarifying which dependency needs to be installed to make it available in a project (by [@bucknatt](https://github.com/bucknatt) with [#5984](https://github.com/swisspost/design-system/pull/5984))

### Patch Changes

- Fixed layout issue in the `post-tabs` component and `overflow` utilities documentation where the code preview controls overlapped the content, making text unreadable. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#6534](https://github.com/swisspost/design-system/pull/6534))

- Introduced `<post-popover-trigger>` web component to replace the previous `data-popover-target` implementation. (by [@myrta2302](https://github.com/myrta2302) with [#6209](https://github.com/swisspost/design-system/pull/6209))

- Added a slot to the `post-megadropdown` component to support an optional “overview link” above the other links. This allows users to include a top-level link for each megadropdown, enabling navigation to the overview page. (by [@leagrdv](https://github.com/leagrdv) with [#6513](https://github.com/swisspost/design-system/pull/6513))

- Moved 'Find your icon' tab to be the first one in `Foundations/Icons` documentation page. (by [@bucknatt](https://github.com/bucknatt) with [#6511](https://github.com/swisspost/design-system/pull/6511))

- Updated `post-breadcrumbs` and `post-rating` documentation examples to include the newly required props. (by [@myrta2302](https://github.com/myrta2302) with [#6487](https://github.com/swisspost/design-system/pull/6487))

- Updated the compatibility matrix of the `components-angular` and `components-react` packages. (by [@leagrdv](https://github.com/leagrdv) with [#6521](https://github.com/swisspost/design-system/pull/6521))

- Added common installation instructions on every web component documentation page. (by [@leagrdv](https://github.com/leagrdv) with [#6514](https://github.com/swisspost/design-system/pull/6514))
- Updated dependencies:
  - @swisspost/design-system-icons@10.0.0-next.52
  - @swisspost/design-system-components@10.0.0-next.52
  - @swisspost/design-system-styles@10.0.0-next.52
  - @swisspost/design-system-components-react@10.0.0-next.52
  - @swisspost/internet-header@10.0.0-next.52
  - @swisspost/design-system-tokens@10.0.0-next.52

## 6.0.0-next.52

### Patch Changes

- The missing `type` property has been added to the code snippets of the `<post-banner>` component documentation. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#6475](https://github.com/swisspost/design-system/pull/6475))

- Fixed the components previews styling to avoid unnecessary scrollbars. (by [@leagrdv](https://github.com/leagrdv) with [#6515](https://github.com/swisspost/design-system/pull/6515))

- Fixed header position inside the `<dialog>` element when content becomes scrollable. The header, footer and close button now remain visible while only the body scrolls. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#6509](https://github.com/swisspost/design-system/pull/6509))
- Updated dependencies:
  - @swisspost/design-system-icons@10.0.0-next.51
  - @swisspost/design-system-components@10.0.0-next.51
  - @swisspost/design-system-styles@10.0.0-next.51
  - @swisspost/design-system-components-react@10.0.0-next.51
  - @swisspost/internet-header@10.0.0-next.51
  - @swisspost/design-system-tokens@10.0.0-next.51

## 6.0.0-next.51

### Minor Changes

- Improved the `dialog` element documentation by adding the control-table entries for core methods and events, updating examples with aria-labelledby/aria-describedby, and exposing the closedby option. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#6439](https://github.com/swisspost/design-system/pull/6439))

- Added the user menu for logged in users in the `post-header` component. (by [@leagrdv](https://github.com/leagrdv) with [#6402](https://github.com/swisspost/design-system/pull/6402))

- Added checkboxes on each step of the v9 to v10 migration guide to allow for progress tracking. (by [@leagrdv](https://github.com/leagrdv) with [#6451](https://github.com/swisspost/design-system/pull/6451))

- Added a new header example for the Jobs portal pages. (by [@myrta2302](https://github.com/myrta2302) with [#6421](https://github.com/swisspost/design-system/pull/6421))

### Patch Changes

- Added information in the migration guide regarding the update on the `post-alert` component. (by [@leagrdv](https://github.com/leagrdv) with [#6431](https://github.com/swisspost/design-system/pull/6431))

- Added the `button-type` property to the `post-closebutton` to allow users to override the default button type. (by [@leagrdv](https://github.com/leagrdv) with [#6361](https://github.com/swisspost/design-system/pull/6361))

- Improved `dialog` component accessibility by adding proper paragraph markup around text content. (by [@bucknatt](https://github.com/bucknatt) with [#6206](https://github.com/swisspost/design-system/pull/6206))

- Added information in the migration guide regarding the update on font curve classes. (by [@leagrdv](https://github.com/leagrdv) with [#6340](https://github.com/swisspost/design-system/pull/6340))

- Added icons to the header meta navigation links. (by [@alizedebray](https://github.com/alizedebray) with [#6413](https://github.com/swisspost/design-system/pull/6413))

- Removed the `.btn-close` and replaced it with the `post-closebutton` component in the dialog, toast and `post-popover` components. (by [@leagrdv](https://github.com/leagrdv) with [#6361](https://github.com/swisspost/design-system/pull/6361))

- Reorganized Global Header structure: introduced `global-controls` and `global-login` slots. Search button must now be placed in the `global-controls` slot, login button or user menu component in the `global-login` slot. Updated documentation and Storybook examples to reflect the new structure. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#6422](https://github.com/swisspost/design-system/pull/6422))

- Added information in the migration guide regarding the removal of position helpers. (by [@leagrdv](https://github.com/leagrdv) with [#6335](https://github.com/swisspost/design-system/pull/6335))
- Updated dependencies:
  - @swisspost/design-system-icons@10.0.0-next.50
  - @swisspost/design-system-styles@10.0.0-next.50
  - @swisspost/design-system-components@10.0.0-next.50
  - @swisspost/internet-header@10.0.0-next.50
  - @swisspost/design-system-components-react@10.0.0-next.50
  - @swisspost/design-system-tokens@10.0.0-next.50

## 6.0.0-next.50

### Minor Changes

- Added back the `.small` utility class (font-size: 80%) for backwards compatibility. (by [@hugomslv](https://github.com/hugomslv) with [#6273](https://github.com/swisspost/design-system/pull/6273))

- Added an auto migration filter to the migration guide. (by [@leagrdv](https://github.com/leagrdv) with [#6251](https://github.com/swisspost/design-system/pull/6251))

- Updated the migration guide:
  - Added information regarding the removal of bootstrap and ng-bootstrap in one place
  - Cleaned up scattered informations regarding bootstrap removal in the rest of the page
  - Removed all informations of removed elements that were never previously documented (by [@leagrdv](https://github.com/leagrdv) with [#6208](https://github.com/swisspost/design-system/pull/6208))

- Added usage examples for the header component. (by [@alizedebray](https://github.com/alizedebray) with [#6270](https://github.com/swisspost/design-system/pull/6270))

- The `Multiple` and `Multiple Size` controls have been removed from the Form Select documentation and the Form Creation guideline. (by [@bucknatt](https://github.com/bucknatt) with [#6359](https://github.com/swisspost/design-system/pull/6359))

### Patch Changes

- Added information in the migration guide regarding the update on the gutter utility classes. (by [@leagrdv](https://github.com/leagrdv) with [#6237](https://github.com/swisspost/design-system/pull/6237))

- Added information in the migration guide regarding auto migration for the elevation utilities. (by [@leagrdv](https://github.com/leagrdv) with [#6241](https://github.com/swisspost/design-system/pull/6241))

- Added the documentation about the removal of `.text-*` color utility classes in the migration guide. (by [@bucknatt](https://github.com/bucknatt) with [#6323](https://github.com/swisspost/design-system/pull/6323))

- Added information in the migration guide regarding auto migration for the chip component. (by [@leagrdv](https://github.com/leagrdv) with [#6330](https://github.com/swisspost/design-system/pull/6330))

- Added information in the migration guide regarding the update on the spacing utility classes. (by [@leagrdv](https://github.com/leagrdv) with [#6219](https://github.com/swisspost/design-system/pull/6219))

- Updated Angular integration documentation to reflect the new standalone components approach, replacing `PostComponentsModule` with `providePostComponents()` pattern. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#5968](https://github.com/swisspost/design-system/pull/5968))

- Added information in the migration guide regarding the update on the sizing utility classes. (by [@leagrdv](https://github.com/leagrdv) with [#6225](https://github.com/swisspost/design-system/pull/6225))

- Fixed `<post-banner>` Web Component example so the `Reset Banner` button is hidden initially and only appears after the banner has been dismissed. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#6076](https://github.com/swisspost/design-system/pull/6076))

- Updated the Figma link in the `<post-accordion>` component documentation to point to the current design specifications. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#6266](https://github.com/swisspost/design-system/pull/6266))

- Added documentation on styling active navigation items in `<post-header>` using the `[aria-current="page"]` attribute. (by [@myrta2302](https://github.com/myrta2302) with [#6216](https://github.com/swisspost/design-system/pull/6216))

- Cleaned up the migration guide by removing redundant "breaking" tags in the "Migration from v9 to v10" section, since all listed changes are breaking. (by [@leagrdv](https://github.com/leagrdv) with [#6250](https://github.com/swisspost/design-system/pull/6250))

- Added information in the migration guide regarding auto migration for the spinner. (by [@leagrdv](https://github.com/leagrdv) with [#6249](https://github.com/swisspost/design-system/pull/6249))

- Grouped the text truncation documentation with other text utilities. (by [@hugomslv](https://github.com/hugomslv) with [#6349](https://github.com/swisspost/design-system/pull/6349))

- Updated interactive cards to have the `.card` class directly set on the `post-linkarea` component, reducing unnecessary DOM nesting. (by [@leagrdv](https://github.com/leagrdv) with [#6367](https://github.com/swisspost/design-system/pull/6367))

- Replaced `Post Icons` with their corresponding `UI Icon` equivalents across the documentation to align icon usage with the current design guidelines. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#6308](https://github.com/swisspost/design-system/pull/6308))

- Added information in the migration guide regarding auto migration for the shadows utilities. (by [@leagrdv](https://github.com/leagrdv) with [#6239](https://github.com/swisspost/design-system/pull/6239))

- Removed support for multiple links in the `post-linkarea` component; it now throws an error if more than one link is detected in the slotted content. (by [@leagrdv](https://github.com/leagrdv) with [#6324](https://github.com/swisspost/design-system/pull/6324))

- Added information in the migration guide regarding the update on the gap utility classes. (by [@leagrdv](https://github.com/leagrdv) with [#6247](https://github.com/swisspost/design-system/pull/6247))

- Added information in the migration guide regarding the update of the font size classes. (by [@leagrdv](https://github.com/leagrdv) with [#6347](https://github.com/swisspost/design-system/pull/6347))

- Added information in the migration guide regarding the update on the breakpoint classes. (by [@leagrdv](https://github.com/leagrdv) with [#6309](https://github.com/swisspost/design-system/pull/6309))
- Updated dependencies:
  - @swisspost/design-system-icons@10.0.0-next.49
  - @swisspost/design-system-components@10.0.0-next.49
  - @swisspost/design-system-styles@10.0.0-next.49
  - @swisspost/design-system-components-react@10.0.0-next.49
  - @swisspost/internet-header@10.0.0-next.49
  - @swisspost/design-system-tokens@10.0.0-next.49

## 6.0.0-next.49

### Minor Changes

- Added the `/components` entry point, which can be used to consume standalone, none lazy-loading components. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#6140](https://github.com/swisspost/design-system/pull/6140))

- Renamed the loader classes from `loader-*` to `spinner-*`. (by [@bucknatt](https://github.com/bucknatt) with [#6194](https://github.com/swisspost/design-system/pull/6194))

### Patch Changes

- Fixed the "Copy deep link" feature so that the full URL is now copied correctly. (by [@alizedebray](https://github.com/alizedebray) with [#6163](https://github.com/swisspost/design-system/pull/6163))

- Provided more meaningful and user-friendly descriptions for CSS shadow parts in `post-menu`, `post-accordion-item` and `post-tabs` components. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#6062](https://github.com/swisspost/design-system/pull/6062))
- Updated dependencies:
  - @swisspost/design-system-components@10.0.0-next.48
  - @swisspost/design-system-icons@10.0.0-next.48
  - @swisspost/design-system-styles@10.0.0-next.48
  - @swisspost/design-system-components-react@10.0.0-next.48
  - @swisspost/internet-header@10.0.0-next.48
  - @swisspost/design-system-tokens@10.0.0-next.48

## 6.0.0-next.48

### Major Changes

- Removed the Standard HTML Banner component (`.banner`, `.banner-*`) in favor of the `post-banner` web component.  
  BEFORE:

  ```html
  <div role="alert" class="banner banner-success">
    <p>Contentus momentus vero siteos et accusam iretea et justo.</p>
  </div>
  ```

  AFTER:

  ````html
  <post-banner type="success">
    <p>This is the content of the banner. It helps to draw attention to critical messages.</p>
  </post-banner>
  ``` (by [@alizedebray](https://github.com/alizedebray) with
  [#6078](https://github.com/swisspost/design-system/pull/6078))
  ````

### Minor Changes

- Internalized bootstrap visibility utilities. (by [@hugomslv](https://github.com/hugomslv) with [#6079](https://github.com/swisspost/design-system/pull/6079))

- Added the `.z-header`, `.z-spinner`, `.z-toast` and `.z-fixed` z-index utility classes. (by [@leagrdv](https://github.com/leagrdv) with [#6012](https://github.com/swisspost/design-system/pull/6012))

- Removed classes for the card CSS component, following the removal of bootstrap:
  - `.card-header`
  - `.card-footer`
  - `.card-img`
  - `.card-img-top`
  - `.card-img-bottom` (by [@leagrdv](https://github.com/leagrdv) with [#5966](https://github.com/swisspost/design-system/pull/5966))

- Removed documentation for the `post-logo` component, as it is not intended for standalone use outside the header. (by [@leagrdv](https://github.com/leagrdv) with [#6165](https://github.com/swisspost/design-system/pull/6165))

### Patch Changes

- Removed the `dismissible` and `dismissLabel` properties from the `post-banner` component. Dismiss functionality now only requires assigning a `post-closebutton` to the new `close-button` slot. (by [@alizedebray](https://github.com/alizedebray) with [#6108](https://github.com/swisspost/design-system/pull/6108))

- Corrected nested heading in the dialog main example. (by [@leagrdv](https://github.com/leagrdv) with [#6149](https://github.com/swisspost/design-system/pull/6149))

- Updated the button controls to allow placing an icon on both sides of the text. (by [@leagrdv](https://github.com/leagrdv) with [#6171](https://github.com/swisspost/design-system/pull/6171))

- Added information in the migration guide regarding the update on the `rounded` border radius classes. (by [@leagrdv](https://github.com/leagrdv) with [#6143](https://github.com/swisspost/design-system/pull/6143))

- Added information in the migration guide regarding the removal of the line height utility classes. (by [@leagrdv](https://github.com/leagrdv) with [#6175](https://github.com/swisspost/design-system/pull/6175))

- Added a migration rule to replace deprecated `form-text` class with the updated `form-hint` class. (by [@myrta2302](https://github.com/myrta2302) with [#6142](https://github.com/swisspost/design-system/pull/6142))
- Updated dependencies:
  - @swisspost/design-system-tokens@10.0.0-next.47
  - @swisspost/design-system-components@10.0.0-next.47
  - @swisspost/design-system-components-react@10.0.0-next.47
  - @swisspost/design-system-styles@10.0.0-next.47
  - @swisspost/internet-header@10.0.0-next.47
  - @swisspost/design-system-icons@10.0.0-next.47

## 6.0.0-next.47

### Minor Changes

- Added missing `bottom` and `end` controls to position utilities for complete configuration. Replaced empty label option with `unset` for better clarity across all position controls (`top`, `bottom`, `start`, `end`).
  Position utilities now use logical CSS inset properties (inset-block-start, inset-block-end, inset-inline-start, inset-inline-end).
  This means `start` and `end` follow the writing direction — left in LTR and right in RTL. (by [@bucknatt](https://github.com/bucknatt) with [#6002](https://github.com/swisspost/design-system/pull/6002))

### Patch Changes

- Simplified the banner and toast components:
  - Removed the `icon` property; icons are no longer configurable
  - Removed the `neutral` variant; the default is now `info`
  - Renamed the `danger` variant to `error` (by [@alizedebray](https://github.com/alizedebray) with [#6063](https://github.com/swisspost/design-system/pull/6063))
- Updated dependencies:
  - @swisspost/design-system-icons@10.0.0-next.46
  - @swisspost/design-system-components-react@10.0.0-next.46
  - @swisspost/design-system-styles@10.0.0-next.46
  - @swisspost/design-system-components@10.0.0-next.46
  - @swisspost/internet-header@10.0.0-next.46
  - @swisspost/design-system-tokens@10.0.0-next.46

## 6.0.0-next.46

### Patch Changes

- Replaced empty label option for overflow utilities with `unset` for better clarity across all overflow controls (`overflow`, `overflowX`, `overflowY`). (by [@alionazherdetska](https://github.com/alionazherdetska) with [#6049](https://github.com/swisspost/design-system/pull/6049))
- Updated dependencies:
  - @swisspost/design-system-tokens@10.0.0-next.45
  - @swisspost/design-system-icons@10.0.0-next.45
  - @swisspost/design-system-styles@10.0.0-next.45
  - @swisspost/design-system-components@10.0.0-next.45
  - @swisspost/design-system-components-react@10.0.0-next.45
  - @swisspost/internet-header@10.0.0-next.45

## 6.0.0-next.45

### Minor Changes

- Internalized bootstrap z-index utilities. (by [@hugomslv](https://github.com/hugomslv) with [#5741](https://github.com/swisspost/design-system/pull/5741))

### Patch Changes

- Enabled use of the `post-header` component without requiring a `post-mainnavigation`. (by [@alizedebray](https://github.com/alizedebray) with [#5933](https://github.com/swisspost/design-system/pull/5933))
- Updated dependencies:
  - @swisspost/design-system-icons@10.0.0-next.44
  - @swisspost/design-system-components@10.0.0-next.44
  - @swisspost/design-system-styles@10.0.0-next.44
  - @swisspost/design-system-components-react@10.0.0-next.44
  - @swisspost/internet-header@10.0.0-next.44
  - @swisspost/design-system-tokens@10.0.0-next.44

## 6.0.0-next.44

### Major Changes

- Removed the slider (form range) component - as it was depending on bootstrap - which will be replaced by a web component in the future. (by [@leagrdv](https://github.com/leagrdv) with [#5850](https://github.com/swisspost/design-system/pull/5850))

- Removed the bootstrap dependency. (by [@leagrdv](https://github.com/leagrdv) with [#5850](https://github.com/swisspost/design-system/pull/5850))

- Removed the `post-tag` component. The `tag` component can be used instead. (by [@schaertim](https://github.com/schaertim) with [#5764](https://github.com/swisspost/design-system/pull/5764))

- Removed the `ng-bootstrap` dependency as well as all of the components built on it:
  - datepicker
  - timepicker
  - pagination
  - typeahead
  - dropdown
  - datatable
  - progressbar (by [@leagrdv](https://github.com/leagrdv) with [#5830](https://github.com/swisspost/design-system/pull/5830))

### Minor Changes

- Added a `full-width` property to the `post-tabs` component to allow the tabs container to span the full screen width. (by [@myrta2302](https://github.com/myrta2302) with [#5736](https://github.com/swisspost/design-system/pull/5736))

- Added Nattaya's photo and info on the documentation footer. (by [@bucknatt](https://github.com/bucknatt) with [#5935](https://github.com/swisspost/design-system/pull/5935))

- Removed deprecated classes and SCSS variables for the spinner:
  - `.loader-xs`
  - `.loader-sm`
  - `$spinner-size-xs`
  - `$spinner-size-sm`
  - `$spinner-border-width-xs`
  - `$spinner-border-width-sm` (by [@bucknatt](https://github.com/bucknatt) with [#5951](https://github.com/swisspost/design-system/pull/5951))

- Added the `target group` css component within the `post-header` component. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#5687](https://github.com/swisspost/design-system/pull/5687))

- Internalized bootstrap interactions utilities (pointer-events and user-select) into the design system. (by [@leagrdv](https://github.com/leagrdv) with [#5868](https://github.com/swisspost/design-system/pull/5868))

### Patch Changes

- Updated `post-tooltip` and `post-popover` components: added `.palette` class in the documentation examples and overrode default `popovercontainer` styles in both components. (by [@alizedebray](https://github.com/alizedebray) with [#5250](https://github.com/swisspost/design-system/pull/5250))

- The `back-button` slot has been completely removed from the `<post-mainnavigation>` in the `<post-header>` component. If you currently have a `back-button` inside `<post-mainnavigation>`, you must remove it entirely as this is no longer supported. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#5899](https://github.com/swisspost/design-system/pull/5899))
- Updated dependencies:
  - @swisspost/design-system-icons@10.0.0-next.43
  - @swisspost/design-system-components@10.0.0-next.43
  - @swisspost/design-system-styles@10.0.0-next.43
  - @swisspost/design-system-tokens@10.0.0-next.43
  - @swisspost/internet-header@10.0.0-next.43
  - @swisspost/design-system-components-react@10.0.0-next.43

## 6.0.0-next.43

### Patch Changes

- Added the `components-react` package to the Getting started guide for developers. (by [@leagrdv](https://github.com/leagrdv) with [#5831](https://github.com/swisspost/design-system/pull/5831))
- Updated dependencies:
  - @swisspost/design-system-components@10.0.0-next.42
  - @swisspost/design-system-components-react@10.0.0-next.42
  - @swisspost/design-system-styles@10.0.0-next.42
  - @swisspost/design-system-tokens@10.0.0-next.42
  - @swisspost/design-system-icons@10.0.0-next.42
  - @swisspost/internet-header@2.0.0-next.42

## 6.0.0-next.42

### Minor Changes

- Renamed the `chip-filter` to `chip-selectable` and removed the `chip-sm` variant. (by [@leagrdv](https://github.com/leagrdv) with [#5755](https://github.com/swisspost/design-system/pull/5755))

### Patch Changes

- Added an info banner to the styles for PrimeNG package documentation to clearly communicate that `@swisspost/design-system-styles-primeng` only provides styling for PrimeNG datatables. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#5752](https://github.com/swisspost/design-system/pull/5752))

- Added documentation for required and optional fields on form elements. (by [@leagrdv](https://github.com/leagrdv) with [#5622](https://github.com/swisspost/design-system/pull/5622))

- Updated Design System Team members displayed in the documentation footer. (by [@schaertim](https://github.com/schaertim) with [#5778](https://github.com/swisspost/design-system/pull/5778))

- Add accessibility note in the Language Switch page to highlight the requirement for clear accessible `names` on language selection options. (by [@myrta2302](https://github.com/myrta2302) with [#5350](https://github.com/swisspost/design-system/pull/5350))

- Fixed the missing `aria-describedby` connection between the slider input and its valid/invalid feedback in the design system documentation. (by [@leagrdv](https://github.com/leagrdv) with [#5622](https://github.com/swisspost/design-system/pull/5622))

- Fixed styling and contents of `Available bundles` table on the styles package page. (by [@schaertim](https://github.com/schaertim) with [#5673](https://github.com/swisspost/design-system/pull/5673))

- Reorganized `story action` buttons and added corresponding icons to improve user experience. Updated "Copy link" button label to "Copy deep link" for better clarity. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#5598](https://github.com/swisspost/design-system/pull/5598))

- Made the scroll-to anchor on the icons search page unfocusable and hid it for screenreaders, since we only need it for our custom search-icons.block javascript logic. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#5715](https://github.com/swisspost/design-system/pull/5715))
- Updated dependencies:
  - @swisspost/design-system-icons@10.0.0-next.41
  - @swisspost/design-system-components@10.0.0-next.41
  - @swisspost/design-system-styles@10.0.0-next.41
  - @swisspost/design-system-components-react@10.0.0-next.41
  - @swisspost/internet-header@2.0.0-next.41
  - @swisspost/design-system-tokens@10.0.0-next.41

## 6.0.0-next.41

### Minor Changes

- Renamed the `List Group` component to `List Interactive`. (by [@schaertim](https://github.com/schaertim) with [#5675](https://github.com/swisspost/design-system/pull/5675))

- Dynamically generate dependencies table for `styles` package. (by [@schaertim](https://github.com/schaertim) with [#5669](https://github.com/swisspost/design-system/pull/5669))

### Patch Changes

- Updated styles page by marking the design system version 7.x as end of life. (by [@schaertim](https://github.com/schaertim) with [#5582](https://github.com/swisspost/design-system/pull/5582))
- Updated dependencies:
  - @swisspost/design-system-components@10.0.0-next.40
  - @swisspost/design-system-styles@10.0.0-next.40
  - @swisspost/design-system-components-react@10.0.0-next.40
  - @swisspost/internet-header@2.0.0-next.40
  - @swisspost/design-system-tokens@10.0.0-next.40
  - @swisspost/design-system-icons@10.0.0-next.40

## 6.0.0-next.40

### Minor Changes

- Only show `health` and `raw-components` stories in development environment and filter them from the search in production mode. (by [@schaertim](https://github.com/schaertim) with [#5377](https://github.com/swisspost/design-system/pull/5377))

### Patch Changes

- Updated `post-popover` component documentation by adding missing `close-button-caption` attribute in component examples. (by [@myrta2302](https://github.com/myrta2302) with [#5501](https://github.com/swisspost/design-system/pull/5501))

- Added a new page 'Header with Custom Logo Link' under Guidelines, on how to use post-header logo with a custom link wrapper. (by [@myrta2302](https://github.com/myrta2302) with [#5171](https://github.com/swisspost/design-system/pull/5171))

- Updated the PrimeNG styles package documentation. (by [@alizedebray](https://github.com/alizedebray) with [#5488](https://github.com/swisspost/design-system/pull/5488))
- Updated dependencies:
  - @swisspost/design-system-icons@10.0.0-next.39
  - @swisspost/design-system-components@10.0.0-next.39
  - @swisspost/design-system-styles@10.0.0-next.39
  - @swisspost/design-system-components-react@10.0.0-next.39
  - @swisspost/internet-header@2.0.0-next.39
  - @swisspost/design-system-tokens@10.0.0-next.39

## 6.0.0-next.39

### Patch Changes

- Added the migration guide for v8 to v9 and updated the migration guide for v9 to v10. (by [@leagrdv](https://github.com/leagrdv) with [#5485](https://github.com/swisspost/design-system/pull/5485))

- Replaced fake text (lorem ipsum, esperanto) in documentation stories with meaningful English to improve clarity and usability. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#5394](https://github.com/swisspost/design-system/pull/5394))

- Updated the styles package version informations. (by [@leagrdv](https://github.com/leagrdv) with [#5512](https://github.com/swisspost/design-system/pull/5512))
- Updated dependencies:
  - @swisspost/design-system-icons@10.0.0-next.38
  - @swisspost/internet-header@2.0.0-next.38
  - @swisspost/design-system-components@10.0.0-next.38
  - @swisspost/design-system-styles@10.0.0-next.38
  - @swisspost/design-system-components-react@10.0.0-next.38
  - @swisspost/design-system-tokens@10.0.0-next.38

## 6.0.0-next.38

### Major Changes

- Fixed the disappearing validation icons on text input fields when browser autocomplete is applied. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#5339](https://github.com/swisspost/design-system/pull/5339))

### Patch Changes

- Removed the rotation of the back button in the `post-header`, which means users need to change the back button's icon `arrowright` to `arrowleft` to make sure it's pointing in the right direction. (by [@leagrdv](https://github.com/leagrdv) with [#5466](https://github.com/swisspost/design-system/pull/5466))

- Updated a table in the developers guide as previously, a `scope="col"` was applied on a `<td>`, but it should only be used on `<th>` elements. (by [@leagrdv](https://github.com/leagrdv) with [#5349](https://github.com/swisspost/design-system/pull/5349))

- Added visible focus to the storybook sidebar elements that do get a focus. (by [@leagrdv](https://github.com/leagrdv) with [#5352](https://github.com/swisspost/design-system/pull/5352))

- Trap keyboard focus within the icon details popover on the find icon page to ensure accessible and consistent keyboard navigation. (by [@schaertim](https://github.com/schaertim) with [#5365](https://github.com/swisspost/design-system/pull/5365))

- Moved header and footer documentation pages to the components folder. (by [@leagrdv](https://github.com/leagrdv) with [#5462](https://github.com/swisspost/design-system/pull/5462))

- Fixed rendering issues for Designer and Developer pages in the Getting Started category. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#5356](https://github.com/swisspost/design-system/pull/5356))

- The default value of the arrow property for the <post-tooltip> element has been changed to `false`. This means, that tooltips do not display arrows by default anymore. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#4477](https://github.com/swisspost/design-system/pull/4477))

- Added cypress eslint plugin to enable linting for all cypress folders and files. (by [@schaertim](https://github.com/schaertim) with [#5102](https://github.com/swisspost/design-system/pull/5102))

- Resolved broken links to v5 documentation. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#5367](https://github.com/swisspost/design-system/pull/5367))
- Updated dependencies:
  - @swisspost/design-system-icons@10.0.0-next.37
  - @swisspost/design-system-components@10.0.0-next.37
  - @swisspost/design-system-styles@10.0.0-next.37
  - @swisspost/design-system-tokens@10.0.0-next.37
  - @swisspost/internet-header@2.0.0-next.37
  - @swisspost/design-system-components-react@10.0.0-next.37

## 6.0.0-next.37

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components-react@9.0.0-next.36
  - @swisspost/design-system-styles@9.0.0-next.36
  - @swisspost/design-system-tokens@9.0.0-next.36
  - @swisspost/design-system-components@9.0.0-next.36
  - @swisspost/design-system-icons@9.0.0-next.36
  - @swisspost/internet-header@2.0.0-next.36

## 6.0.0-next.36

### Major Changes

- Removed the deprecated notification overlay documentation page. (by [@leagrdv](https://github.com/leagrdv) with [#5304](https://github.com/swisspost/design-system/pull/5304))

### Patch Changes

- Updated Card-Control, Form Checkbox, Form Radio Button, Form Switch, Form Select, Form Input, Form Textarea and Form Validation documentation examples with missing `aria` attributes. (by [@myrta2302](https://github.com/myrta2302) with [#4949](https://github.com/swisspost/design-system/pull/4949))

- Changed a text's color in the Vertical align documentation to improve contrast and make it accessible. (by [@leagrdv](https://github.com/leagrdv) with [#5296](https://github.com/swisspost/design-system/pull/5296))

- Improved the contrast of the links and buttons in the arguments table. (by [@leagrdv](https://github.com/leagrdv) with [#5323](https://github.com/swisspost/design-system/pull/5323))

- Updated Storybook documentation to reflect the renaming of `<post-breadcrumb>` components to `<post-breadcrumbs>`. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#5291](https://github.com/swisspost/design-system/pull/5291))

- Changed some of the code colors in `<pre>` tags in the documentation to improve contrast and make it accessible. (by [@leagrdv](https://github.com/leagrdv) with [#5292](https://github.com/swisspost/design-system/pull/5292))

- Removed the stepper warning banner from the documentation as it was no longer relevant. (by [@leagrdv](https://github.com/leagrdv) with [#5301](https://github.com/swisspost/design-system/pull/5301))

- Fixed an issue where the close button in the Toast component was not properly aligned when the toast was rendered with `position: fixed`. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#5303](https://github.com/swisspost/design-system/pull/5303))

- Fixed the accessibility issue in the Form labels section under Guidelines by properly associating labels with radio inputs. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#5288](https://github.com/swisspost/design-system/pull/5288))

- Removed all occurences of the `<nav>` tag around the figma links to avoid having two navigations within the same page. (by [@leagrdv](https://github.com/leagrdv) with [#5319](https://github.com/swisspost/design-system/pull/5319))

- Ensured the focus ring on the anchor links are always visible, even when the file formatting adds an extra `<p>` tag around links text in the `*.docs.mdx` files. (by [@leagrdv](https://github.com/leagrdv) with [#5332](https://github.com/swisspost/design-system/pull/5332))

- Updated some broken links to the documentation. (by [@leagrdv](https://github.com/leagrdv) with [#5280](https://github.com/swisspost/design-system/pull/5280))

- Minor accessibility and data display improvements. (by [@leagrdv](https://github.com/leagrdv) with [#5265](https://github.com/swisspost/design-system/pull/5265))

- Enhanced link accessibility throughout the documentation by ensuring all links provide clear and meaningful context about their destination. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#5315](https://github.com/swisspost/design-system/pull/5315))

- Removed deprecated ng-bootstrap modal documentation page. (by [@leagrdv](https://github.com/leagrdv) with [#5309](https://github.com/swisspost/design-system/pull/5309))

- Updated the heading structure on some of the documentation's pages to have a correct hierarchy throughout the documentation. (by [@leagrdv](https://github.com/leagrdv) with [#5337](https://github.com/swisspost/design-system/pull/5337))

- Removed the deprecated ng-bootstrap custom select documentation page. (by [@leagrdv](https://github.com/leagrdv) with [#5302](https://github.com/swisspost/design-system/pull/5302))

- Improved the contrast of the expandable content's trigger in the arguments table. (by [@leagrdv](https://github.com/leagrdv) with [#5322](https://github.com/swisspost/design-system/pull/5322))

- Added the missing Figma design link to the Composable Footer documentation page in Storybook. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#5320](https://github.com/swisspost/design-system/pull/5320))
- Updated dependencies:
  - @swisspost/design-system-icons@9.0.0-next.35
  - @swisspost/design-system-styles@9.0.0-next.35
  - @swisspost/design-system-components@9.0.0-next.35
  - @swisspost/internet-header@2.0.0-next.35
  - @swisspost/design-system-components-react@9.0.0-next.35
  - @swisspost/design-system-tokens@9.0.0-next.35

## 6.0.0-next.35

### Minor Changes

- Added 11 font sizes utilities, from `.fs-1` to `.fs-11`. (by [@leagrdv](https://github.com/leagrdv) with [#5205](https://github.com/swisspost/design-system/pull/5205))

### Patch Changes

- Improved responsiveness and mobile behaviour of the documentation. (by [@leagrdv](https://github.com/leagrdv) with [#5216](https://github.com/swisspost/design-system/pull/5216))

- Added End-to-End tests for the `post-header`component which ensure correct behaviour for react routing simulated by removing and reattaching the header. (by [@schaertim](https://github.com/schaertim) with [#5098](https://github.com/swisspost/design-system/pull/5098))
- Updated dependencies:
  - @swisspost/design-system-icons@9.0.0-next.34
  - @swisspost/design-system-components@9.0.0-next.34
  - @swisspost/design-system-styles@9.0.0-next.34
  - @swisspost/design-system-components-react@9.0.0-next.34
  - @swisspost/internet-header@2.0.0-next.34
  - @swisspost/design-system-tokens@9.0.0-next.34

## 6.0.0-next.34

### Patch Changes

- Added a dedicated URL pointing to a @font-face definitions CSS file hosted on our CDN. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#4865](https://github.com/swisspost/design-system/pull/4865))

- Adjusted the placement of the Back-to-top button to accommodate the sticky header. (by [@myrta2302](https://github.com/myrta2302) with [#4879](https://github.com/swisspost/design-system/pull/4879))

- Updated `<post-header>` to expose header height custom CSS properties to `:root` and set `scroll-padding-top` to visible header height. (by [@myrta2302](https://github.com/myrta2302) with [#4925](https://github.com/swisspost/design-system/pull/4925))
- Updated dependencies:
  - @swisspost/design-system-icons@9.0.0-next.33
  - @swisspost/design-system-styles@9.0.0-next.33
  - @swisspost/design-system-components@9.0.0-next.33
  - @swisspost/internet-header@2.0.0-next.33
  - @swisspost/design-system-components-react@9.0.0-next.33
  - @swisspost/design-system-tokens@9.0.0-next.33

## 6.0.0-next.33

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@9.0.0-next.32
  - @swisspost/design-system-styles@9.0.0-next.32
  - @swisspost/design-system-components-react@9.0.0-next.32
  - @swisspost/internet-header@2.0.0-next.32
  - @swisspost/design-system-tokens@9.0.0-next.32
  - @swisspost/design-system-icons@9.0.0-next.32

## 6.0.0-next.32

### Major Changes

- Removed the deprecated css component `card-button`. (by [@leagrdv](https://github.com/leagrdv) with [#4950](https://github.com/swisspost/design-system/pull/4950))

### Minor Changes

- Added a button to open component examples in a codepen where they can be edited/configured as desired. (by [@schaertim](https://github.com/schaertim) with [#4602](https://github.com/swisspost/design-system/pull/4602))

- Added icons detail panel on documentation. (by [@leagrdv](https://github.com/leagrdv) with [#4685](https://github.com/swisspost/design-system/pull/4685))

### Patch Changes

- Cleaned up documentation to remove the nested paragraphs errors. (by [@leagrdv](https://github.com/leagrdv) with [#4954](https://github.com/swisspost/design-system/pull/4954))

- Added the MDN documentation link to the `dialog` component. (by [@schaertim](https://github.com/schaertim) with [#4939](https://github.com/swisspost/design-system/pull/4939))

- Added the CSS variable `--post-popover-max-width` that enables configuring the max-width of the `post-popover` component. (by [@leagrdv](https://github.com/leagrdv) with [#4898](https://github.com/swisspost/design-system/pull/4898))

- Added a beta version disclaimer on all the documentation pages to avoid confusion. (by [@leagrdv](https://github.com/leagrdv) with [#4929](https://github.com/swisspost/design-system/pull/4929))

- Removed wrongfully added top margins on some headings in the docs components. (by [@leagrdv](https://github.com/leagrdv) with [#4953](https://github.com/swisspost/design-system/pull/4953))
- Updated dependencies:
  - @swisspost/design-system-styles@9.0.0-next.31
  - @swisspost/design-system-components@9.0.0-next.31
  - @swisspost/internet-header@2.0.0-next.31
  - @swisspost/design-system-components-react@9.0.0-next.31
  - @swisspost/design-system-tokens@9.0.0-next.31
  - @swisspost/design-system-icons@9.0.0-next.31

## 6.0.0-next.31

### Major Changes

- Uninstalled **Intranet Header** package, documentation and all references to it. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#4587](https://github.com/swisspost/design-system/pull/4587))

### Minor Changes

- The two icon sets “Post” and “UI” have been updated with the latest icons. The “UI” icons are now also updated via cdn. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#4611](https://github.com/swisspost/design-system/pull/4611))

### Patch Changes

- Added release lines for the styles package versions. (by [@leagrdv](https://github.com/leagrdv) with [#4827](https://github.com/swisspost/design-system/pull/4827))

- Internalized bootstrap border utility classes. (by [@myrta2302](https://github.com/myrta2302) with [#3751](https://github.com/swisspost/design-system/pull/3751))

- Fixed the mobile menu height in the `post-header` component when the scrollable parent is not the document's body. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#4829](https://github.com/swisspost/design-system/pull/4829))

- Added documentation for developing and designing accessible webpages. (by [@leagrdv](https://github.com/leagrdv) with [#4847](https://github.com/swisspost/design-system/pull/4847))
- Updated dependencies:
  - @swisspost/design-system-styles@9.0.0-next.30
  - @swisspost/design-system-components@9.0.0-next.30
  - @swisspost/design-system-icons@9.0.0-next.30
  - @swisspost/internet-header@2.0.0-next.30
  - @swisspost/design-system-components-react@9.0.0-next.30
  - @swisspost/design-system-tokens@9.0.0-next.30

## 6.0.0-next.30

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@9.0.0-next.29
  - @swisspost/design-system-components-react@9.0.0-next.29
  - @swisspost/design-system-styles@9.0.0-next.29
  - @swisspost/design-system-tokens@9.0.0-next.29
  - @swisspost/design-system-icons@9.0.0-next.29
  - @swisspost/internet-header@2.0.0-next.29

## 6.0.0-next.29

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@9.0.0-next.28
  - @swisspost/design-system-components-react@9.0.0-next.28
  - @swisspost/design-system-styles@9.0.0-next.28
  - @swisspost/design-system-tokens@9.0.0-next.28
  - @swisspost/design-system-icons@9.0.0-next.28
  - @swisspost/internet-header@2.0.0-next.28

## 6.0.0-next.28

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@9.0.0-next.27
  - @swisspost/design-system-components-react@9.0.0-next.27
  - @swisspost/design-system-styles@9.0.0-next.27
  - @swisspost/design-system-tokens@9.0.0-next.27
  - @swisspost/design-system-icons@9.0.0-next.27
  - @swisspost/internet-header@2.0.0-next.27

## 6.0.0-next.27

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@9.0.0-next.26
  - @swisspost/design-system-styles@9.0.0-next.26
  - @swisspost/design-system-components-react@9.0.0-next.26
  - @swisspost/internet-header@2.0.0-next.26
  - @swisspost/design-system-tokens@9.0.0-next.26
  - @swisspost/design-system-icons@9.0.0-next.26

## 6.0.0-next.26

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-styles@9.0.0-next.25
  - @swisspost/design-system-components@9.0.0-next.25
  - @swisspost/internet-header@2.0.0-next.25
  - @swisspost/design-system-components-react@9.0.0-next.25
  - @swisspost/design-system-tokens@9.0.0-next.25
  - @swisspost/design-system-icons@9.0.0-next.25

## 6.0.0-next.25

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@9.0.0-next.24
  - @swisspost/design-system-styles@9.0.0-next.24
  - @swisspost/design-system-components-react@9.0.0-next.24
  - @swisspost/internet-header@2.0.0-next.24
  - @swisspost/design-system-tokens@9.0.0-next.24
  - @swisspost/design-system-icons@9.0.0-next.24

## 6.0.0-next.24

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@9.0.0-next.23
  - @swisspost/design-system-components-react@9.0.0-next.23
  - @swisspost/design-system-styles@9.0.0-next.23
  - @swisspost/design-system-tokens@9.0.0-next.23
  - @swisspost/design-system-icons@9.0.0-next.23
  - @swisspost/internet-header@2.0.0-next.23

## 6.0.0-next.23

### Patch Changes

- Fixed mobile navigation position and scrolling issues within storybook. (by [@myrta2302](https://github.com/myrta2302) with [#4738](https://github.com/swisspost/design-system/pull/4738))
- Updated dependencies:
  - @swisspost/design-system-components@9.0.0-next.22
  - @swisspost/design-system-styles@9.0.0-next.22
  - @swisspost/design-system-components-react@9.0.0-next.22
  - @swisspost/internet-header@2.0.0-next.22
  - @swisspost/design-system-tokens@9.0.0-next.22
  - @swisspost/design-system-icons@9.0.0-next.22

## 6.0.0-next.22

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@9.0.0-next.21
  - @swisspost/design-system-components-react@9.0.0-next.21
  - @swisspost/design-system-styles@9.0.0-next.21
  - @swisspost/design-system-tokens@9.0.0-next.21
  - @swisspost/design-system-icons@9.0.0-next.21
  - @swisspost/internet-header@2.0.0-next.21

## 6.0.0-next.21

### Minor Changes

- Added story to show how the alignment classes work together with the `.section` component. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#4760](https://github.com/swisspost/design-system/pull/4760))

### Patch Changes

- Fixed an issue where the `post-header` was no longer sticky. (by [@alizedebray](https://github.com/alizedebray) with [#4748](https://github.com/swisspost/design-system/pull/4748))
- Updated dependencies:
  - @swisspost/design-system-components@9.0.0-next.20
  - @swisspost/design-system-styles@9.0.0-next.20
  - @swisspost/design-system-components-react@9.0.0-next.20
  - @swisspost/internet-header@2.0.0-next.20
  - @swisspost/design-system-tokens@9.0.0-next.20
  - @swisspost/design-system-icons@9.0.0-next.20

## 6.0.0-next.20

### Major Changes

- Removed deprecated legacy utility classes. (by [@leagrdv](https://github.com/leagrdv) with [#4631](https://github.com/swisspost/design-system/pull/4631))

- Removed some utility spacing/sizing sizes to better reflect the ones used on Figma. (by [@leagrdv](https://github.com/leagrdv) with [#4588](https://github.com/swisspost/design-system/pull/4588))

### Minor Changes

- Added docs page for the new `.section` css component. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#4733](https://github.com/swisspost/design-system/pull/4733))

- Internalized Bootstrap `.text-truncate` class into the Design System. (by [@veyaromain](https://github.com/veyaromain) with [#4599](https://github.com/swisspost/design-system/pull/4599))

### Patch Changes

- Moved `Heading` documentation from components to typography section. (by [@leagrdv](https://github.com/leagrdv) with [#4655](https://github.com/swisspost/design-system/pull/4655))
- Updated dependencies:
  - @swisspost/design-system-components@9.0.0-next.19
  - @swisspost/internet-header@2.0.0-next.19
  - @swisspost/design-system-styles@9.0.0-next.19
  - @swisspost/design-system-tokens@9.0.0-next.19
  - @swisspost/design-system-components-react@9.0.0-next.19
  - @swisspost/design-system-icons@9.0.0-next.19

## 6.0.0-next.19

### Patch Changes

- Updated styles of the card component. (by [@leagrdv](https://github.com/leagrdv) with [#4577](https://github.com/swisspost/design-system/pull/4577))
- Updated dependencies:
  - @swisspost/design-system-components@9.0.0-next.18
  - @swisspost/design-system-styles@9.0.0-next.18
  - @swisspost/design-system-components-react@9.0.0-next.18
  - @swisspost/internet-header@2.0.0-next.18
  - @swisspost/design-system-tokens@9.0.0-next.18
  - @swisspost/design-system-icons@9.0.0-next.18

## 6.0.0-next.18

### Minor Changes

- Removed occurences of `.text-*` and `.link-*` color utility classes and its documentation. (by [@schaertim](https://github.com/schaertim) with [#4399](https://github.com/swisspost/design-system/pull/4399))

### Patch Changes

- Removed `form-check.scss` import suggestions from documentation. (by [@leagrdv](https://github.com/leagrdv) with [#4647](https://github.com/swisspost/design-system/pull/4647))
- Updated dependencies:
  - @swisspost/design-system-styles@9.0.0-next.17
  - @swisspost/design-system-components@9.0.0-next.17
  - @swisspost/internet-header@2.0.0-next.17
  - @swisspost/design-system-components-react@9.0.0-next.17
  - @swisspost/design-system-tokens@9.0.0-next.17
  - @swisspost/design-system-icons@9.0.0-next.17

## 6.0.0-next.17

### Minor Changes

- Updated language switch behavior. (by [@myrta2302](https://github.com/myrta2302) with [#4376](https://github.com/swisspost/design-system/pull/4376))

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@9.0.0-next.16
  - @swisspost/design-system-components-react@9.0.0-next.16
  - @swisspost/design-system-styles@9.0.0-next.16
  - @swisspost/design-system-tokens@9.0.0-next.16
  - @swisspost/design-system-icons@9.0.0-next.16
  - @swisspost/internet-header@2.0.0-next.16

## 6.0.0-next.16

### Patch Changes

- Updated the migrations documentation for v9. (by [@leagrdv](https://github.com/leagrdv) with [#4582](https://github.com/swisspost/design-system/pull/4582))

- Fixed tabs in documentation pages. (by [@leagrdv](https://github.com/leagrdv) with [#4600](https://github.com/swisspost/design-system/pull/4600))
- Updated dependencies:
  - @swisspost/design-system-components@9.0.0-next.15
  - @swisspost/design-system-components-react@9.0.0-next.15
  - @swisspost/design-system-styles@9.0.0-next.15
  - @swisspost/design-system-tokens@9.0.0-next.15
  - @swisspost/design-system-icons@9.0.0-next.15
  - @swisspost/internet-header@2.0.0-next.15

## 6.0.0-next.15

### Major Changes

- Removed Bootstrap shadow utility classes from the Design System, as the elevation classes are replacing them. (by [@leagrdv](https://github.com/leagrdv) with [#4361](https://github.com/swisspost/design-system/pull/4361))

- Renamed elevation utility classes and SCSS variables to allow for more variants in the future. (by [@leagrdv](https://github.com/leagrdv) with [#4361](https://github.com/swisspost/design-system/pull/4361))

### Minor Changes

- Removed deprecated `$displayX-weight` scss variables and font-weight light (`.light`) utilities as the new Swiss Post font does not have a 300 weight version. (by [@leagrdv](https://github.com/leagrdv) with [#4531](https://github.com/swisspost/design-system/pull/4531))

- Updated the styles for `.focus-ring` and added documentation. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#4543](https://github.com/swisspost/design-system/pull/4543))

- Added the `post-linkarea` component. (by [@veyaromain](https://github.com/veyaromain) with [#4030](https://github.com/swisspost/design-system/pull/4030))

- Added duplicate icons in icons health report. (by [@myrta2302](https://github.com/myrta2302) with [#4528](https://github.com/swisspost/design-system/pull/4528))

### Patch Changes

- Fixed the sizing of the technology and supported browser images on the introduction page of the documentation. (by [@schaertim](https://github.com/schaertim) with [#4549](https://github.com/swisspost/design-system/pull/4549))

- Internalized Bootstrap text utilities into the Design System. (by [@leagrdv](https://github.com/leagrdv) with [#4360](https://github.com/swisspost/design-system/pull/4360))

- Added fake content on the header preview to show the sticky behaviour. (by [@leagrdv](https://github.com/leagrdv) with [#4367](https://github.com/swisspost/design-system/pull/4367))
- Updated dependencies:
  - @swisspost/design-system-styles@9.0.0-next.14
  - @swisspost/design-system-components@9.0.0-next.14
  - @swisspost/design-system-tokens@9.0.0-next.14
  - @swisspost/internet-header@2.0.0-next.14
  - @swisspost/design-system-components-react@9.0.0-next.14
  - @swisspost/design-system-icons@9.0.0-next.14

## 6.0.0-next.14

### Minor Changes

- Updated icon search, by implementing a paging and separating icon sets from each other. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#4351](https://github.com/swisspost/design-system/pull/4351))

- Added documentation for responsive design. (by [@leagrdv](https://github.com/leagrdv) with [#4452](https://github.com/swisspost/design-system/pull/4452))

### Patch Changes

- Replaced previously deleted CSS variables with SASS variables. (by [@leagrdv](https://github.com/leagrdv) with [#4446](https://github.com/swisspost/design-system/pull/4446))
- Updated dependencies:
  - @swisspost/design-system-icons@9.0.0-next.13
  - @swisspost/design-system-styles@9.0.0-next.13
  - @swisspost/design-system-components@9.0.0-next.13
  - @swisspost/internet-header@2.0.0-next.13
  - @swisspost/design-system-components-react@9.0.0-next.13
  - @swisspost/design-system-tokens@9.0.0-next.13

## 6.0.0-next.13

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@9.0.0-next.12
  - @swisspost/design-system-styles@9.0.0-next.12
  - @swisspost/design-system-components-react@9.0.0-next.12
  - @swisspost/internet-header@2.0.0-next.12
  - @swisspost/design-system-tokens@9.0.0-next.12
  - @swisspost/design-system-icons@9.0.0-next.12

## 6.0.0-next.12

### Minor Changes

- Updated figma links in the documentation. (by [@myrta2302](https://github.com/myrta2302) with [#4419](https://github.com/swisspost/design-system/pull/4419))

- Added Teaser Card component. (by [@leagrdv](https://github.com/leagrdv) with [#4460](https://github.com/swisspost/design-system/pull/4460))

- Added Swiss Post Sans as the new default font (by [@gfellerph](https://github.com/gfellerph) with [#4467](https://github.com/swisspost/design-system/pull/4467))

### Patch Changes

- Moved the Bootstrap `.clearfix` helper class to the design system and documented it. (by [@leagrdv](https://github.com/leagrdv) with [#4443](https://github.com/swisspost/design-system/pull/4443))

- Moved the Bootstrap `.visually-hidden` helper class to design system styles and documented it. (by [@leagrdv](https://github.com/leagrdv) with [#4438](https://github.com/swisspost/design-system/pull/4438))
- Updated dependencies:
  - @swisspost/design-system-styles@9.0.0-next.11
  - @swisspost/design-system-components@9.0.0-next.11
  - @swisspost/internet-header@2.0.0-next.11
  - @swisspost/design-system-components-react@9.0.0-next.11
  - @swisspost/design-system-tokens@9.0.0-next.11
  - @swisspost/design-system-icons@9.0.0-next.11

## 6.0.0-next.11

### Major Changes

- Renamed the "dropdown" variant to "menu" for the `post-language-switch` and `post-language-option` components. (by [@leagrdv](https://github.com/leagrdv) with [#4260](https://github.com/swisspost/design-system/pull/4260))

- Removed `.bg-` classes to define background color of elements. (by [@leagrdv](https://github.com/leagrdv) with [#4201](https://github.com/swisspost/design-system/pull/4201))

### Minor Changes

- Implemented gutter utility classes. (by [@myrta2302](https://github.com/myrta2302) with [#4378](https://github.com/swisspost/design-system/pull/4378))

- Updated the output structure of our UI-Icons. Added a `post-icon` mixin, to use any of our icons from within SCSS. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#4136](https://github.com/swisspost/design-system/pull/4136))

- Added guidelines page on styling shadowdom parts. (by [@myrta2302](https://github.com/myrta2302) with [#4403](https://github.com/swisspost/design-system/pull/4403))

### Patch Changes

- Updated header documentation by specifying `post-logo` slot explicitly. (by [@schaertim](https://github.com/schaertim) with [#4345](https://github.com/swisspost/design-system/pull/4345))

- Removed remaining sizing classes usage. (by [@leagrdv](https://github.com/leagrdv) with [#4357](https://github.com/swisspost/design-system/pull/4357))

- Updated the documentation of the Post header. (by [@leagrdv](https://github.com/leagrdv) with [#4408](https://github.com/swisspost/design-system/pull/4408))

- Added scss file import documentation to palette. (by [@leagrdv](https://github.com/leagrdv) with [#4127](https://github.com/swisspost/design-system/pull/4127))

- Removed all usage of deprecated utility sizing classes. (by [@leagrdv](https://github.com/leagrdv) with [#4343](https://github.com/swisspost/design-system/pull/4343))

- Aligned `width` and `height` percentage classes, after utility update. (by [@leagrdv](https://github.com/leagrdv) with [#4328](https://github.com/swisspost/design-system/pull/4328))

- Added hint to not use active, disabled chips. (by [@schaertim](https://github.com/schaertim) with [#4315](https://github.com/swisspost/design-system/pull/4315))

- Updated header documentation by specifying `post-togglebutton` slot explicitly. (by [@schaertim](https://github.com/schaertim) with [#4346](https://github.com/swisspost/design-system/pull/4346))

- Fixed some display issues on storybook documentation. (by [@leagrdv](https://github.com/leagrdv) with [#4359](https://github.com/swisspost/design-system/pull/4359))

- Fixed the color of the highlighted search text in the documentation in High Contrast Mode. (by [@leagrdv](https://github.com/leagrdv) with [#4365](https://github.com/swisspost/design-system/pull/4365))

- Removed padding on back to top documentation example. (by [@leagrdv](https://github.com/leagrdv) with [#4366](https://github.com/swisspost/design-system/pull/4366))

- Added breakpoint mixin "only" and updated documentation to reflect new breakpoint mixin naming. (by [@leagrdv](https://github.com/leagrdv) with [#4397](https://github.com/swisspost/design-system/pull/4397))
- Updated dependencies:
  - @swisspost/design-system-components@9.0.0-next.10
  - @swisspost/design-system-styles@9.0.0-next.10
  - @swisspost/design-system-icons@9.0.0-next.10
  - @swisspost/design-system-components-react@9.0.0-next.10
  - @swisspost/internet-header@2.0.0-next.10
  - @swisspost/design-system-tokens@9.0.0-next.10

## 6.0.0-next.10

### Minor Changes

- Added the `post-breadcrumb` component to provide a standalone breadcrumb navigation solution. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#4065](https://github.com/swisspost/design-system/pull/4065))

- Updated the utility classes for sizing. (by [@myrta2302](https://github.com/myrta2302) with [#4012](https://github.com/swisspost/design-system/pull/4012))

- Added the css parts `button` and `body` in the `post-accorddion-item` component. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#4190](https://github.com/swisspost/design-system/pull/4190))

- Updated `.btn-link` to look like a regular link and old `.btn-link` is now `.btn-tertiary .px-0`. (by [@leagrdv](https://github.com/leagrdv) with [#4200](https://github.com/swisspost/design-system/pull/4200))

- Implemented new pixel based sizes. (by [@myrta2302](https://github.com/myrta2302) with [#4012](https://github.com/swisspost/design-system/pull/4012))

- Added the `post-language-switch` component that enables users to change the language of a page. (by [@leagrdv](https://github.com/leagrdv) with [#4044](https://github.com/swisspost/design-system/pull/4044))

### Patch Changes

- Updated the `post-togglebutton` component to offer greater flexibility. You can now control the visibility of elements within the `post-togglebutton` using the `data-showwhen="toggled"` and `data-showwhen="untoggled"` attributes. Any content without a `data-showwhen` attribute will always be visible, regardless of the toggle state. (by [@alizedebray](https://github.com/alizedebray) with [#4223](https://github.com/swisspost/design-system/pull/4223))
- Updated dependencies:
  - @swisspost/design-system-components@9.0.0-next.9
  - @swisspost/design-system-styles@9.0.0-next.9
  - @swisspost/design-system-components-react@9.0.0-next.9
  - @swisspost/internet-header@2.0.0-next.9
  - @swisspost/design-system-tokens@9.0.0-next.9
  - @swisspost/design-system-icons@9.0.0-next.9

## 6.0.0-next.9

### Major Changes

- Removed size variants for textarea form control. The sizing classes `.form-control-sm`, `.form-control-rg` and `.form-control-lg` for textarea no longer have any effect and can be removed safely. (by [@leagrdv](https://github.com/leagrdv) with [#4062](https://github.com/swisspost/design-system/pull/4062))

### Minor Changes

- Internalized bootstrap position utilities into the design system. (by [@leagrdv](https://github.com/leagrdv) with [#3988](https://github.com/swisspost/design-system/pull/3988))

- Implemented simple check list component. (by [@myrta2302](https://github.com/myrta2302) with [#4171](https://github.com/swisspost/design-system/pull/4171))

- Ιmplemented the back-to-top button component. (by [@myrta2302](https://github.com/myrta2302) with [#3991](https://github.com/swisspost/design-system/pull/3991))

- Created the `search-input` component. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#4099](https://github.com/swisspost/design-system/pull/4099))

- Updated documentation to display the currently selected theme and channel SCSS file. (by [@leagrdv](https://github.com/leagrdv) with [#4166](https://github.com/swisspost/design-system/pull/4166))

- Added a ´post-accordion´ example showing logo usage. (by [@leagrdv](https://github.com/leagrdv) with [#4166](https://github.com/swisspost/design-system/pull/4166))

- Added list mixins `list-bullet`, `list-revert` and `list-unstyled`. (by [@leagrdv](https://github.com/leagrdv) with [#4166](https://github.com/swisspost/design-system/pull/4166))

- Updated `.form-control` textarea to new Post design. (by [@leagrdv](https://github.com/leagrdv) with [#4062](https://github.com/swisspost/design-system/pull/4062))

- Added tokens package icon to the home page (by [@leagrdv](https://github.com/leagrdv) with [#4166](https://github.com/swisspost/design-system/pull/4166))

### Patch Changes

- Reverted `ol` lists to use standard display (not grid). (by [@leagrdv](https://github.com/leagrdv) with [#4110](https://github.com/swisspost/design-system/pull/4110))

- Added ´btn-link´ class to remove inline padding. (by [@leagrdv](https://github.com/leagrdv) with [#4166](https://github.com/swisspost/design-system/pull/4166))

- Added classes to fix banner sizing in controls. (by [@leagrdv](https://github.com/leagrdv) with [#4166](https://github.com/swisspost/design-system/pull/4166))
- Updated dependencies:
  - @swisspost/design-system-icons@9.0.0-next.8
  - @swisspost/design-system-styles@9.0.0-next.8
  - @swisspost/design-system-components@9.0.0-next.8
  - @swisspost/internet-header@2.0.0-next.8
  - @swisspost/design-system-components-react@9.0.0-next.8
  - @swisspost/design-system-tokens@9.0.0-next.8

## 6.0.0-next.8

### Major Changes

- Removed deprecated `carousel` component. (by [@leagrdv](https://github.com/leagrdv) with [#4075](https://github.com/swisspost/design-system/pull/4075))

### Minor Changes

- Added the `post-togglebutton` component. (by [@veyaromain](https://github.com/veyaromain) with [#3889](https://github.com/swisspost/design-system/pull/3889))

- Updated the documentation navigation. (by [@alizedebray](https://github.com/alizedebray) with [#4072](https://github.com/swisspost/design-system/pull/4072))

- Created a documentation page for the form hints. (by [@leagrdv](https://github.com/leagrdv) with [#4086](https://github.com/swisspost/design-system/pull/4086))

### Patch Changes

- Removed the `rg` and `xxl` grid breakpoints, reducing the grid to 5 breakpoints instead of the previous 7. This change affects all CSS classes tied to specific breakpoints (e.g., `col-rg-2`, `m-xxl-4`).  
  **Previous Breakpoints**:
  - `xs: 0px`
  - `sm: 400px`
  - `rg: 600px`
  - `md: 780px`
  - `lg: 1024px`
  - `xl: 1280px`
  - `xxl: 1440px`

  **New Breakpoints**:
  - `xs: 0px`
  - `sm: 600px`
  - `md: 780px`
  - `lg: 1024px`
  - `xl: 1280px`

  To maintain compatibility with the updated grid system, you need to update your code by replacing any `*-rg-*` classes with `*-sm-*`, and any `*-xxl-*` classes with `*-xl-*`. For example:
  - `col-rg-2` → `col-sm-2`
  - `m-xxl-4` → `m-xl-4` (by [@alizedebray](https://github.com/alizedebray) with [#3982](https://github.com/swisspost/design-system/pull/3982))

- Updated dependencies:
  - @swisspost/design-system-components@9.0.0-next.7
  - @swisspost/design-system-styles@9.0.0-next.7
  - @swisspost/design-system-icons@9.0.0-next.7
  - @swisspost/design-system-components-react@9.0.0-next.7
  - @swisspost/internet-header@2.0.0-next.7

## 6.0.0-next.7

### Major Changes

- Removed deprecated `topic-teaser`. (by [@leagrdv](https://github.com/leagrdv) with [#4056](https://github.com/swisspost/design-system/pull/4056))

### Minor Changes

- Added a new `segmented-button` component, which allows users to toggle between two or more content sections within the same area on the screen. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#3879](https://github.com/swisspost/design-system/pull/3879))

- Internalized bootstrap overflow utilities into the design system. (by [@leagrdv](https://github.com/leagrdv) with [#4006](https://github.com/swisspost/design-system/pull/4006))

- Renamed the alert component to banner and updated the styles of banner and toast components. The class `.alert` is still supported for now but is deprecated and will be removed in v10. Changed web component `<post-alert>` to `<post-banner>`. Additionally, the classes `.{toast|alert}-primary`, `.{toast|alert}-gray` and `.toast-notification` have been deprecated. (by [@leagrdv](https://github.com/leagrdv) with [#3862](https://github.com/swisspost/design-system/pull/3862))

- Simplified the markup structure for checkboxes by removing the need to use the classes `.form-check-input` and `.form-check-label` on the input field and the label respectively. You can safely remove these classes from your markup, they no longer have any effect. (by [@schaertim](https://github.com/schaertim) with [#3965](https://github.com/swisspost/design-system/pull/3965))

- Addes Cargo theme styles. (by [@alizedebray](https://github.com/alizedebray) with [#3993](https://github.com/swisspost/design-system/pull/3993))

- Updated `.form-select` select to v2. (by [@leagrdv](https://github.com/leagrdv) with [#3978](https://github.com/swisspost/design-system/pull/3978))

- Added color palettes to easily apply colors to a page section using predefined color sets. (by [@alizedebray](https://github.com/alizedebray) with [#3850](https://github.com/swisspost/design-system/pull/3850))

### Patch Changes

- Updated `.form-control` text input to new Post design. (by [@leagrdv](https://github.com/leagrdv) with [#3946](https://github.com/swisspost/design-system/pull/3946))

- Updated the blockquote styles to match the new Post design. (by [@myrta2302](https://github.com/myrta2302) with [#3882](https://github.com/swisspost/design-system/pull/3882))
- Updated dependencies:
  - @swisspost/design-system-styles@9.0.0-next.6
  - @swisspost/design-system-components@9.0.0-next.6
  - @swisspost/internet-header@2.0.0-next.6
  - @swisspost/design-system-components-react@9.0.0-next.6
  - @swisspost/design-system-icons@9.0.0-next.6

## 6.0.0-next.6

### Minor Changes

- Added new Menu Button components (post-menu-button, post-menu-trigger, and post-menu-item) for creating accessible dropdown menus. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#3795](https://github.com/swisspost/design-system/pull/3795))

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-styles@9.0.0-next.5
  - @swisspost/design-system-components@9.0.0-next.5
  - @swisspost/design-system-components-react@9.0.0-next.5
  - @swisspost/internet-header@2.0.0-next.5
  - @swisspost/design-system-icons@9.0.0-next.5

## 6.0.0-next.5

### Minor Changes

- Updated list group to v2 and added new options: list links, list documents and list switches. (by [@leagrdv](https://github.com/leagrdv) with [#3740](https://github.com/swisspost/design-system/pull/3740))

- Created the `post-list` and `post-list-item` components. (by [@myrta2302](https://github.com/myrta2302) with [#3812](https://github.com/swisspost/design-system/pull/3812))

- Updated the Accessibility documentation section with Form Labels guidelines. (by [@myrta2302](https://github.com/myrta2302) with [#3835](https://github.com/swisspost/design-system/pull/3835))

- Added Form Footer component. (by [@leagrdv](https://github.com/leagrdv) with [#3616](https://github.com/swisspost/design-system/pull/3616))

- Updated vertical-align utility (by [@myrta2302](https://github.com/myrta2302) with [#3805](https://github.com/swisspost/design-system/pull/3805))

- Added the skiplinks component to styles and documentation. (by [@leagrdv](https://github.com/leagrdv) with [#3875](https://github.com/swisspost/design-system/pull/3875))

- Added close button web component. (by [@leagrdv](https://github.com/leagrdv) with [#3880](https://github.com/swisspost/design-system/pull/3880))

- Internalized bootstraps floating utilities into the design system. (by [@myrta2302](https://github.com/myrta2302) with [#3752](https://github.com/swisspost/design-system/pull/3752))

### Patch Changes

- Updated basic `<ul>` element docs and moved them from `Utilities/Lists` to `Foundation/Typography/Lists`. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#3859](https://github.com/swisspost/design-system/pull/3859))
- Updated dependencies:
  - @swisspost/design-system-icons@9.0.0-next.4
  - @swisspost/design-system-styles@9.0.0-next.4
  - @swisspost/design-system-components@9.0.0-next.4
  - @swisspost/internet-header@2.0.0-next.4
  - @swisspost/design-system-components-react@9.0.0-next.4

## 6.0.0-next.4

### Patch Changes

- Updated roles (by [@gfellerph](https://github.com/gfellerph) with [#3829](https://github.com/swisspost/design-system/pull/3829))

## 6.0.0-next.3

### Minor Changes

- Added the post-language-option component, a header component made to enable users to select their preferred language. (by [@alizedebray](https://github.com/alizedebray) with [#3802](https://github.com/swisspost/design-system/pull/3802))

- Updated the Accessibility documentation, reorganized in mutliple folders and added Grouping Controls section (by [@myrta2302](https://github.com/myrta2302) with [#3638](https://github.com/swisspost/design-system/pull/3638))

- Added component `post-avatar` to show an avatar, based on different possible input data (gravatar by email, initials by first- and/or lastname, fallback). (by [@oliverschuerch](https://github.com/oliverschuerch) with [#3352](https://github.com/swisspost/design-system/pull/3352))

- Updated the Link component styles to align with the new design, added a documentation page outlining the usage of the component. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#3590](https://github.com/swisspost/design-system/pull/3590))

- Updated the utility classes for opacity. (by [@myrta2302](https://github.com/myrta2302) with [#3754](https://github.com/swisspost/design-system/pull/3754))

- Removed deprecated grid container helper classes. (by [@veyaromain](https://github.com/veyaromain) with [#3527](https://github.com/swisspost/design-system/pull/3527))

- Added a new App Store Badge component for promoting apps, supporting both Google Play and Apple App Store badges. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#3731](https://github.com/swisspost/design-system/pull/3731))

- Added paragraph element. (by [@bashirkarimi](https://github.com/bashirkarimi) with [#3569](https://github.com/swisspost/design-system/pull/3569))

### Patch Changes

- Added and documented the possibility to create plain links in the main navigation by adding noFlyout: true to the config. The flyout property is now optional and can be omitted. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#3596](https://github.com/swisspost/design-system/pull/3596))

- Fixed the dropdown toggle in the example of the intranet header with a navigation bar. (by [@alizedebray](https://github.com/alizedebray) with [#3722](https://github.com/swisspost/design-system/pull/3722))

- Updated the text of the Accessibility Forms Control Grouping section and corrected the last example (by [@myrta2302](https://github.com/myrta2302) with [#3638](https://github.com/swisspost/design-system/pull/3638))

- Removed class `hydrated` in stories because from now on we're using the attribute `data-hydrated` to make components visible after hydration. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#3783](https://github.com/swisspost/design-system/pull/3783))

- Removed deprecated accent colors (nightblue, petrol, coral, olive, purple, aubergine and their light variations) and updated all relevant components, documentation, and utilities. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#3693](https://github.com/swisspost/design-system/pull/3693))
- Updated dependencies:
  - @swisspost/design-system-icons@9.0.0-next.3
  - @swisspost/design-system-components@9.0.0-next.3
  - @swisspost/internet-header@2.0.0-next.3
  - @swisspost/design-system-styles@9.0.0-next.3
  - @swisspost/design-system-components-react@9.0.0-next.3

## 6.0.0-next.2

### Minor Changes

- Updated and tokenized styles for the legend element. (by [@bashirkarimi](https://github.com/bashirkarimi) with [#3614](https://github.com/swisspost/design-system/pull/3614))

- Added styling support and documentation for the `<dialog>` element. The dialog will replace the current modal and notification overlay components coming from ng-bootstrap. (by [@gfellerph](https://github.com/gfellerph) with [#2772](https://github.com/swisspost/design-system/pull/2772))

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-styles@9.0.0-next.2
  - @swisspost/design-system-components-react@9.0.0-next.2
  - @swisspost/design-system-components@9.0.0-next.2
  - @swisspost/internet-header@1.14.6-next.2
  - @swisspost/design-system-icons@9.0.0-next.2

## 6.0.0-next.1

### Major Changes

- Made the heading-level property required for the accordion and removed it from the accordion-item docs. (by [@schaertim](https://github.com/schaertim) with [#3383](https://github.com/swisspost/design-system/pull/3383))

### Minor Changes

- Added a toolbar for switching the theme, channel, and mode of all stories. (by [@alizedebray](https://github.com/alizedebray) with [#3528](https://github.com/swisspost/design-system/pull/3528))

- Added documentation outlining the mission statement of the Design System. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#3568](https://github.com/swisspost/design-system/pull/3568))

- Added Text Highlighted component. (by [@bashirkarimi](https://github.com/bashirkarimi) with [#3586](https://github.com/swisspost/design-system/pull/3586))

- Updated the margin, padding, and gap utility classes to use the pixel values (1, 2, ... , 112) instead of size names (hair, line, ..., bigger-giant). (by [@alizedebray](https://github.com/alizedebray) with [#3557](https://github.com/swisspost/design-system/pull/3557))

- Added documentation for design principles. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#3565](https://github.com/swisspost/design-system/pull/3565))

- Added lead text component for introductory paragraphs. (by [@bashirkarimi](https://github.com/bashirkarimi) with [#3575](https://github.com/swisspost/design-system/pull/3575))

### Patch Changes

- Updated the style of headings (h1-h6). (by [@bashirkarimi](https://github.com/bashirkarimi) with [#3534](https://github.com/swisspost/design-system/pull/3534))

- Fixed typos in the Sass and HTML href paths. (by [@schaertim](https://github.com/schaertim) with [#3466](https://github.com/swisspost/design-system/pull/3466))
- Updated dependencies:
  - @swisspost/design-system-components@9.0.0-next.1
  - @swisspost/design-system-styles@9.0.0-next.1
  - @swisspost/design-system-components-react@9.0.0-next.1
  - @swisspost/internet-header@1.14.6-next.1
  - @swisspost/design-system-icons@9.0.0-next.1

## 6.0.0-next.0

### Major Changes

- Removed the Monospace font from the typography page of the documentation (will not be available once Bootstrap isn't included anymore). (by [@schaertim](https://github.com/schaertim) with [#3384](https://github.com/swisspost/design-system/pull/3384))

### Minor Changes

- Removed deprecated line-height variables. (by [@veyaromain](https://github.com/veyaromain) with [#3521](https://github.com/swisspost/design-system/pull/3521))

### Patch Changes

- Improved accessibility of headings with subheadings by removing the <br> element and added the utility class d-block. Consult https://design-system.post.ch/?path=/docs/7ecd87f1-de96-4e39-a057-ba1798eb6959--docs for updated markup. (by [@bashirkarimi](https://github.com/bashirkarimi) with [#3491](https://github.com/swisspost/design-system/pull/3491))

- Refactored the stepper component to handle `updateArgs` directly within the `getStepperItem` function, fixing the issue where stepper examples were not independent and resolving unreliable step changes that sometimes caused clicks to be unrecognized or froze the page. (by [@schaertim](https://github.com/schaertim) with [#3499](https://github.com/swisspost/design-system/pull/3499))

- Removed disabling of the button in the "Good form example" of the accessibility documentation. Repeated requests should be handled internally as described in the accessibility documentation. (by [@schaertim](https://github.com/schaertim) with [#3403](https://github.com/swisspost/design-system/pull/3403))
- Updated dependencies:
  - @swisspost/design-system-styles@9.0.0-next.0
  - @swisspost/internet-header@1.14.6-next.0
  - @swisspost/design-system-components@9.0.0-next.0
  - @swisspost/design-system-components-react@9.0.0-next.0
  - @swisspost/design-system-icons@9.0.0-next.0

## 5.4.0

### Minor Changes

- Added the post-logo component, which enables displaying the Post's logo either as a clickable link or as a simple image. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#3477](https://github.com/swisspost/design-system/pull/3477))

### Patch Changes

- Simplified individual web component imports. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#3477](https://github.com/swisspost/design-system/pull/3477))

- Fixed the font in the full page previews. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#3477](https://github.com/swisspost/design-system/pull/3477))

- Marked the card button and the carousel as deprecated (will be removed in a future version). (by [@oliverschuerch](https://github.com/oliverschuerch) with [#3477](https://github.com/swisspost/design-system/pull/3477))
- Updated dependencies:
  - @swisspost/design-system-icons@8.2.0
  - @swisspost/design-system-styles@8.2.0
  - @swisspost/design-system-components@8.2.0
  - @swisspost/design-system-components-react@8.2.0
  - @swisspost/internet-header@1.14.5

## 5.3.4

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-icons@8.1.0
  - @swisspost/internet-header@1.14.4
  - @swisspost/design-system-styles@8.1.0
  - @swisspost/design-system-components@8.1.0
  - @swisspost/design-system-components-react@8.1.0

## 5.3.3

### Patch Changes

- Removed the icon from inside form-controls (`input`, `select`, `textarea`). (by [@davidritter-dotcom](https://github.com/davidritter-dotcom) with [#3229](https://github.com/swisspost/design-system/pull/3229))

- Added a migration section that explains how to go from 7 to 8. (by [@gfellerph](https://github.com/gfellerph) with [#3243](https://github.com/swisspost/design-system/pull/3243))
- Updated dependencies:
  - @swisspost/design-system-styles@8.0.0
  - @swisspost/design-system-components@8.0.0
  - @swisspost/internet-header@1.14.3
  - @swisspost/design-system-components-react@8.0.0
  - @swisspost/design-system-icons@8.0.0

## 5.3.2

### Patch Changes

- Added the slot="tabs" attribute on the post-tab-header per default. (by [@davidritter-dotcom](https://github.com/davidritter-dotcom) with [#3282](https://github.com/swisspost/design-system/pull/3282))
- Updated dependencies:
  - @swisspost/design-system-icons@7.4.0
  - @swisspost/design-system-components@7.4.0
  - @swisspost/design-system-styles@7.4.0
  - @swisspost/design-system-components-react@7.4.0
  - @swisspost/internet-header@1.14.2

## 5.3.1

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-styles@7.3.1
  - @swisspost/design-system-components@7.3.1
  - @swisspost/design-system-components-react@7.3.1
  - @swisspost/design-system-icons@7.3.1
  - @swisspost/internet-header@1.14.1

## 5.3.0

### Minor Changes

- Added a new stylesheet containing `:root` CSS custom properties to facilitate implementing styles relative to the header. This will allow putting sticky content right below the header. (by [@alizedebray](https://github.com/alizedebray) with [#3200](https://github.com/swisspost/design-system/pull/3200))

- Added the compatibility table entries for v7. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#3294](https://github.com/swisspost/design-system/pull/3294))

- Added a `delayed` property to the `post-tooltip` component to allow delaying its display for a few milliseconds after it is triggered. (by [@alizedebray](https://github.com/alizedebray) with [#3245](https://github.com/swisspost/design-system/pull/3245))

- Added documentation on how to get started with the `@swisspost/design-system-styles-primeng` package. (by [@alizedebray](https://github.com/alizedebray) with [#2718](https://github.com/swisspost/design-system/pull/2718))

- Added a `post-collapsible-trigger` component to properly handle the role, ARIA attributes, and event listeners for elements that toggle a `post-collapsible`. (by [@alizedebray](https://github.com/alizedebray) with [#3209](https://github.com/swisspost/design-system/pull/3209))

### Patch Changes

- Fixed the documentation heading links by adding the rehype-slug plugin (by [@davidritter-dotcom](https://github.com/davidritter-dotcom) with [#3279](https://github.com/swisspost/design-system/pull/3279))

- Deprecated accent colors. (by [@davidritter-dotcom](https://github.com/davidritter-dotcom) with [#3195](https://github.com/swisspost/design-system/pull/3195))

- Updated tabs to improve visual continuity and readability. (by [@alizedebray](https://github.com/alizedebray) with [#3254](https://github.com/swisspost/design-system/pull/3254))

- Fixed the wrong implementation of the intranet-header changeset.md file in the changelog/intranet-header docs page. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#3293](https://github.com/swisspost/design-system/pull/3293))

- Fix headers for the `versions.json` file. So it can be loaded and used from the version-switcher of older documentation pages. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#3267](https://github.com/swisspost/design-system/pull/3267))

- Removed horizontal scrollbar showing up in Firefox, when a docs specific tab component is present on the page. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#3268](https://github.com/swisspost/design-system/pull/3268))
- Updated dependencies:
  - @swisspost/design-system-icons@7.3.0
  - @swisspost/design-system-components@7.3.0
  - @swisspost/design-system-styles@7.3.0
  - @swisspost/internet-header@1.14.0
  - @swisspost/design-system-components-react@7.3.0

## 5.2.1

### Patch Changes

- Updated the font used for the documentation page to better distinguish storybook parts and the component preview. The preview of the components still uses Frutiger Neue for Post. (by [@gfellerph](https://github.com/gfellerph) with [#3232](https://github.com/swisspost/design-system/pull/3232))
- Updated dependencies:
  - @swisspost/design-system-styles@7.2.1
  - @swisspost/design-system-components@7.2.1
  - @swisspost/internet-header@1.13.12
  - @swisspost/design-system-components-react@7.2.1
  - @swisspost/design-system-icons@7.2.1

## 5.2.0

### Minor Changes

- Added a small variant for the textarea with floating label (by [@davidritter-dotcom](https://github.com/davidritter-dotcom) with [#2857](https://github.com/swisspost/design-system/pull/2857))

- Added documentation on how to use the Components for Angular with a strict Content Security Policy (CSP). (by [@alizedebray](https://github.com/alizedebray) with [#3125](https://github.com/swisspost/design-system/pull/3125))

### Patch Changes

- Fixed version switcher active state logic, to visualize the current documentation version the user browses on. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#3111](https://github.com/swisspost/design-system/pull/3111))
- Updated dependencies:
  - @swisspost/design-system-icons@7.2.0
  - @swisspost/design-system-styles@7.2.0
  - @swisspost/design-system-components@7.2.0
  - @swisspost/internet-header@1.13.11
  - @swisspost/design-system-components-react@7.2.0

## 5.1.0

### Minor Changes

- Added documentation for the CSS-only stepper and deprecated the stepper based on ng-bootstrap progress bar. (by [@alizedebray](https://github.com/alizedebray) with [#3092](https://github.com/swisspost/design-system/pull/3092))

- Added the option for a Button animation to the left. (by [@alizedebray](https://github.com/alizedebray) with [#3104](https://github.com/swisspost/design-system/pull/3104))

### Patch Changes

- Updated storybook version to 8 (by [@alizedebray](https://github.com/alizedebray) with [#3104](https://github.com/swisspost/design-system/pull/3104))

- Updated the post-accordion documentation: explicitly set the `collapsed` property to `true`, simplified `collapsed` property usage examples, and corrected misnamed `close-others` property to `multiple`. (by [@alizedebray](https://github.com/alizedebray) with [#3104](https://github.com/swisspost/design-system/pull/3104))

- Merged the card-control, checkbox-card and radio button card docs pages and updated the choice-card-control styles. (by [@alizedebray](https://github.com/alizedebray) with [#3104](https://github.com/swisspost/design-system/pull/3104))

- Fixed high-contrast-mode for card-control component. (by [@alizedebray](https://github.com/alizedebray) with [#3104](https://github.com/swisspost/design-system/pull/3104))

- Fixed the product card border missing in the documentation page. (by [@alizedebray](https://github.com/alizedebray) with [#3104](https://github.com/swisspost/design-system/pull/3104))
- Updated dependencies:
  - @swisspost/design-system-icons@7.1.0
  - @swisspost/design-system-styles@7.1.0
  - @swisspost/internet-header@1.13.10
  - @swisspost/design-system-components@7.1.0
  - @swisspost/design-system-components-react@7.1.0

## 5.0.1

### Patch Changes

- Updated the URL to the version 6 documentation for the version switch (by [@gfellerph](https://github.com/gfellerph) with [#2970](https://github.com/swisspost/design-system/pull/2970))

## 5.0.0

### Major Changes

- Renamed badge into "chip" and improved related examples. (by [@alizedebray](https://github.com/alizedebray) with [#2855](https://github.com/swisspost/design-system/pull/2855))

### Minor Changes

- Added changelogs for all packages. (by [@alizedebray](https://github.com/alizedebray) with [#2877](https://github.com/swisspost/design-system/pull/2877))

- Added new black and white alpha colors. Replaced hardcoded alpha colors with the new color definitions in `card-control` component. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#2861](https://github.com/swisspost/design-system/pull/2861))

- Changed mobile navigation trigger to make it more accessible by default using a button element. (by [@imagoiq](https://github.com/imagoiq) with [#2834](https://github.com/swisspost/design-system/pull/2834))

- Added a new `tag` component. This component is available in standard HTML or as webcomponent. (by [@b1aserlu](https://github.com/b1aserlu) with [#2552](https://github.com/swisspost/design-system/pull/2552))

- Added a new web-component `post-card-control`, which works like a native `input[type="checkbox"]` or `input[type="radio"]` but with a custom visual design. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#2260](https://github.com/swisspost/design-system/pull/2260))

- Added new focus color variables. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#2861](https://github.com/swisspost/design-system/pull/2861))

- Added a pattern for error pages with an image. Currently available is a graphic for "404 not found" errors. More error types may be supported in the future. (by [@gfellerph](https://github.com/gfellerph) with [#2676](https://github.com/swisspost/design-system/pull/2676))

- Added migration guide for updating the @swisspost/design-system-styles from v.6 to v7. (by [@alizedebray](https://github.com/alizedebray) with [#2877](https://github.com/swisspost/design-system/pull/2877))

- Added the new default slot, to allow the integration of custom HTML in the card-control component. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#2844](https://github.com/swisspost/design-system/pull/2844))

### Patch Changes

- Updated instructions to run the automated migrations from the migration package. (by [@alizedebray](https://github.com/alizedebray) with [#2783](https://github.com/swisspost/design-system/pull/2783))

- Moved the style package changelog and migration guide to the "Getting Started" section of the documentation. (by [@alizedebray](https://github.com/alizedebray) with [#2877](https://github.com/swisspost/design-system/pull/2877))

- Restricted badges to showcase counts exclusively and set their color to red by default.  
  Use tags to display states, properties, or other metadata. Opt for chips when presenting dismissible or selectable information.

  Use the background utility classes to change the badge color as needed. (by [@alizedebray](https://github.com/alizedebray) with [#2860](https://github.com/swisspost/design-system/pull/2860))

- Refactored brand colors. Renamed `$gray-background` SCSS variable to `$gray` and removed `$gray-background-light` variable because it is a duplication of the already existing variable `$light`.  
  Updated the usage of said variables in dependant packages accordingly. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#2861](https://github.com/swisspost/design-system/pull/2861))

- Fixed missing LinkTo element on post-rating docs page and removed all remaining LinkTo elements. (by [@imagoiq](https://github.com/imagoiq) with [#2962](https://github.com/swisspost/design-system/pull/2962))

- Merged toast live region section with accessibility page. (by [@imagoiq](https://github.com/imagoiq) with [#2731](https://github.com/swisspost/design-system/pull/2731))

- Prefixed all web-component custom-events with the keyword `post`.
  - Changed `post-alert` component `dismissed` event to `postDismissed`.
  - Changed `post-card-control` component `input` and `change` events to `postInput` and `postChange`.
  - Changed `post-collapsible` component `collapseChange` event to `postToggle`.
  - Changed `post-rating` component `input` and `change` events to `postInput` and `postChange`.
  - Changed `post-tabs` component `tabChange` event to `postChange`. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#2874](https://github.com/swisspost/design-system/pull/2874))

- Added link to figma for all components. (by [@imagoiq](https://github.com/imagoiq) with [#2875](https://github.com/swisspost/design-system/pull/2875))

- Reworked the getting-started section to better understand the different packages and add more info about Angular. (by [@imagoiq](https://github.com/imagoiq) with [#2722](https://github.com/swisspost/design-system/pull/2722))

- Changed references from https://next.design-system.post.ch to https://design-system.post.ch after the migration of Storybook, which is now our main documentation (by [@gfellerph](https://github.com/gfellerph) with [#2802](https://github.com/swisspost/design-system/pull/2802))

- Updated Sass color variables: - Removed variables `$success-green`, `$error-red`, `$warning-orange`, `$success-text`, `$error-text`, `$danger` as well as the Sass map `$contextual-colors`.
  Instead use the variables `$success`, `$error`, `$warning` and the Sass map `$signal-colors`.
  - Updated the Sass map `$signal-colors` keys and added a new Sass map `$signal-background-colors`.
  - Updated the Sass map `$background-colors` and all the dependant packages accordingly.

  With the exception of the components `notification`, `toast` and `tag`, there is no component providing a `danger` variant anymore. Instead use the `error` variant. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#2861](https://github.com/swisspost/design-system/pull/2861))

- Renamed input range to slider. (by [@imagoiq](https://github.com/imagoiq) with [#2792](https://github.com/swisspost/design-system/pull/2792))

- Fixed table span on Safari for the Introduction page. (by [@imagoiq](https://github.com/imagoiq) with [#2964](https://github.com/swisspost/design-system/pull/2964))
- Updated dependencies:
  - @swisspost/design-system-icons@7.0.0
  - @swisspost/design-system-styles@7.0.0
  - @swisspost/design-system-components@7.0.0
  - @swisspost/internet-header@1.13.9
  - @swisspost/design-system-components-angular@7.0.0
  - @swisspost/design-system-components-react@7.0.0
  - @swisspost/design-system-intranet-header@7.0.0

## 4.0.0

### Patch Changes

- Moved versions.json (used for version switcher) from archive to current documentation. (by [@imagoiq](https://github.com/imagoiq) with [#2748](https://github.com/swisspost/design-system/pull/2748))

- Fixed broken links. (by [@alizedebray](https://github.com/alizedebray) with [#2756](https://github.com/swisspost/design-system/pull/2756))
- Updated dependencies:
  - @swisspost/design-system-icons@1.4.0
  - @swisspost/design-system-components@2.1.0
  - @swisspost/design-system-styles@6.6.4
  - @swisspost/design-system-components-angular@2.0.0
  - @swisspost/design-system-components-react@1.0.30
  - @swisspost/internet-header@1.13.8
  - @swisspost/design-system-intranet-header@5.0.11

## 3.2.0

### Minor Changes

- Added a new documentation page about metadata. It has links to documentations about most common metadata of a webpage as well as an example of an HTML header. (by [@b1aserlu](https://github.com/b1aserlu) with [#2511](https://github.com/swisspost/design-system/pull/2511))

- Added a Button to the toolbar of Storybook to visit older versions of the documentation. (by [@b1aserlu](https://github.com/b1aserlu) with [#2635](https://github.com/swisspost/design-system/pull/2635))

- Added a documentation page for the Subnavigation Component. (by [@davidritter-dotcom](https://github.com/davidritter-dotcom) with [#2574](https://github.com/swisspost/design-system/pull/2574))

### Patch Changes

- Deprecated `rg` breakpoint. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#2238](https://github.com/swisspost/design-system/pull/2238))

- Removed the info banner telling everyone that the storybook docs are in beta. They've grown up now. (by [@gfellerph](https://github.com/gfellerph) with [#2739](https://github.com/swisspost/design-system/pull/2739))

- Added example for intranet-header component with optionDropdownContent. (by [@imagoiq](https://github.com/imagoiq) with [#2719](https://github.com/swisspost/design-system/pull/2719))

- Added color value after color title to help for comparison. (by [@imagoiq](https://github.com/imagoiq) with [#2730](https://github.com/swisspost/design-system/pull/2730))
- Updated dependencies:
  - @swisspost/design-system-styles@6.6.3
  - @swisspost/design-system-components@2.0.3
  - @swisspost/internet-header@1.13.7
  - @swisspost/design-system-intranet-header@5.0.10
  - @swisspost/design-system-components-angular@1.0.2
  - @swisspost/design-system-components-react@1.0.29

## 3.1.0

### Minor Changes

- Added contrast ratios agains black & white to color documentation. (by [@b1aserlu](https://github.com/b1aserlu) with [#2376](https://github.com/swisspost/design-system/pull/2376))

- Added override classes to the heading documentation and removed the utitlites/headings, which was previouvly used to document the override classes. (by [@b1aserlu](https://github.com/b1aserlu) with [#2640](https://github.com/swisspost/design-system/pull/2640))

- Added a documentation page for the post spinner component. (by [@imagoiq](https://github.com/imagoiq) with [#2612](https://github.com/swisspost/design-system/pull/2612))

- Migrated documentation for card-button to storybook. (by [@b1aserlu](https://github.com/b1aserlu) with [#2619](https://github.com/swisspost/design-system/pull/2619))

### Patch Changes

- Fixed missing archive links in migrated page. (by [@imagoiq](https://github.com/imagoiq) with [#2663](https://github.com/swisspost/design-system/pull/2663))

- Removed empty pages. (by [@imagoiq](https://github.com/imagoiq) with [#2666](https://github.com/swisspost/design-system/pull/2666))

- Documented `post-accordion-item` properties on Accordion page. (by [@imagoiq](https://github.com/imagoiq) with [#2630](https://github.com/swisspost/design-system/pull/2630))

- Removed input type color variant as it is not compatible with the current input styles. (by [@imagoiq](https://github.com/imagoiq) with [#2628](https://github.com/swisspost/design-system/pull/2628))

- Documented collapseChange event from post-accordion-item on post-accordion. (by [@imagoiq](https://github.com/imagoiq) with [#2620](https://github.com/swisspost/design-system/pull/2620))

- Improved rendering of the home page for high-contrast mode. (by [@imagoiq](https://github.com/imagoiq) with [#2653](https://github.com/swisspost/design-system/pull/2653))
- Updated dependencies:
  - @swisspost/design-system-icons@1.3.0
  - @swisspost/design-system-styles@6.6.2
  - @swisspost/internet-header@1.13.6
  - @swisspost/design-system-components@2.0.2
  - @swisspost/design-system-intranet-header@5.0.9
  - @swisspost/design-system-components-angular@1.0.1
  - @swisspost/design-system-components-react@1.0.28

## 3.0.0

### Minor Changes

- Added a documentation page for the ng-bootstrap modal component. (by [@alizedebray](https://github.com/alizedebray) with [#2531](https://github.com/swisspost/design-system/pull/2531))

- Added a documentation page for the ng-bootstrap progressbar component. (by [@imagoiq](https://github.com/imagoiq) with [#2549](https://github.com/swisspost/design-system/pull/2549))

- Added a documentation page for the ng-bootstrap/post notification-overlay component. (by [@imagoiq](https://github.com/imagoiq) with [#2608](https://github.com/swisspost/design-system/pull/2608))

- Added a documentation page for the angular `custom-select` component based on the ng-bootstrap `dropdown` component. (by [@b1aserlu](https://github.com/b1aserlu) with [#2573](https://github.com/swisspost/design-system/pull/2573))

- Added a documentation page for the ng-bootstrap dropdown component. (by [@davidritter-dotcom](https://github.com/davidritter-dotcom) with [#2551](https://github.com/swisspost/design-system/pull/2551))

- Added a documentation page for the post stepper component. (by [@alizedebray](https://github.com/alizedebray) with [#2556](https://github.com/swisspost/design-system/pull/2556))

- Added a documentation page for the design-system migration process. (by [@imagoiq](https://github.com/imagoiq) with [#2577](https://github.com/swisspost/design-system/pull/2577))

- Added a documentation page for the ng-bootstrap typeahead component. (by [@imagoiq](https://github.com/imagoiq) with [#2547](https://github.com/swisspost/design-system/pull/2547))

- Added a documentation page for the ng-bootstrap pagination component. (by [@imagoiq](https://github.com/imagoiq) with [#2549](https://github.com/swisspost/design-system/pull/2549))

- Added a documentation page for the ng-bootstrap timepicker component. (by [@imagoiq](https://github.com/imagoiq) with [#2549](https://github.com/swisspost/design-system/pull/2549))

- Added a documentation page for the post product card component. (by [@alizedebray](https://github.com/alizedebray) with [#2580](https://github.com/swisspost/design-system/pull/2580))

- Added a getting-started docs page for the new `@swisspost/components-angular` package. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#2071](https://github.com/swisspost/design-system/pull/2071))

- Added an alert warning that the documentation is in beta, it will remain until all Design System components are documented. (by [@alizedebray](https://github.com/alizedebray) with [#2563](https://github.com/swisspost/design-system/pull/2563))

### Patch Changes

- Fixed conflict between autolink anchor links and normal anchor links. (by [@imagoiq](https://github.com/imagoiq) with [#2529](https://github.com/swisspost/design-system/pull/2529))
- Updated dependencies:
  - @swisspost/design-system-icons@1.2.0
  - @swisspost/design-system-styles@6.6.1
  - @swisspost/design-system-components-angular@1.0.0
  - @swisspost/internet-header@1.13.5
  - @swisspost/design-system-components@2.0.1
  - @swisspost/design-system-intranet-header@5.0.8
  - @swisspost/design-system-components-react@1.0.27

## 2.8.1

### Patch Changes

- Added a documentation page for the ng-bootstrap progressbar component. (by [@imagoiq](https://github.com/imagoiq) with [#2545](https://github.com/swisspost/design-system/pull/2545))

- Added a documentation page for the ng-bootstrap pagination component. (by [@imagoiq](https://github.com/imagoiq) with [#2540](https://github.com/swisspost/design-system/pull/2540))

- Updated home page technologies table. (by [@imagoiq](https://github.com/imagoiq) with [#2546](https://github.com/swisspost/design-system/pull/2546))

- Migrated carousel documentation to new documentation. (by [@imagoiq](https://github.com/imagoiq) with [#2490](https://github.com/swisspost/design-system/pull/2490))
- Updated dependencies:
  - @swisspost/internet-header@1.13.4

## 2.8.0

### Minor Changes

- Added a documentation page for the ng-bootstrap datepicker component. (by [@alizedebray](https://github.com/alizedebray) with [#2518](https://github.com/swisspost/design-system/pull/2518))

- Added a deprecation message to the badge documentation. (by [@b1aserlu](https://github.com/b1aserlu) with [#2410](https://github.com/swisspost/design-system/pull/2410))

- Updated the tooltip `min-height` and `max-width` and added a new property arrow to the tooltip, that defines wheter or not the pointer arrow is displayed. (by [@b1aserlu](https://github.com/b1aserlu) with [#2394](https://github.com/swisspost/design-system/pull/2394))

### Patch Changes

- Cleaned icon component controls from duplicate and null values. (by [@imagoiq](https://github.com/imagoiq) with [#2501](https://github.com/swisspost/design-system/pull/2501))

- Documented the form patterns and added a usage sample to align buttons together in the button component page. (by [@imagoiq](https://github.com/imagoiq) with [#2463](https://github.com/swisspost/design-system/pull/2463))

- Created a `post-accordion-item` to use as children for the `post-accordion` component. It replaces the `post-collapsible` component. (by [@alizedebray](https://github.com/alizedebray) with [#2466](https://github.com/swisspost/design-system/pull/2466))

- Added autolink to headings to be able to copy anchor link more easily from the documentation. (by [@imagoiq](https://github.com/imagoiq) with [#2467](https://github.com/swisspost/design-system/pull/2467))

- Updated copyright year to 2024 in the footer of all documentation. (by [@imagoiq](https://github.com/imagoiq) with [#2491](https://github.com/swisspost/design-system/pull/2491))

- Convert LinkTo element to regular links to fix location issue. (by [@imagoiq](https://github.com/imagoiq) with [#2496](https://github.com/swisspost/design-system/pull/2496))

- Removed intranet-header nesting in sidebar. (by [@imagoiq](https://github.com/imagoiq) with [#2492](https://github.com/swisspost/design-system/pull/2492))

- Added additional information for setting up projects with content security policies that are using the `<post-icon>` component. (by [@b1aserlu](https://github.com/b1aserlu) with [#2406](https://github.com/swisspost/design-system/pull/2406))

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

- Fixed vertical rythmn which was not applied to content inside tab like Alert component. (by [@imagoiq](https://github.com/imagoiq) with [#2497](https://github.com/swisspost/design-system/pull/2497))

- Disable floating label when input is type color. (by [@imagoiq](https://github.com/imagoiq) with [#2457](https://github.com/swisspost/design-system/pull/2457))
- Updated dependencies:
  - @swisspost/design-system-icons@1.1.0
  - @swisspost/design-system-styles@6.6.0
  - @swisspost/design-system-components@2.0.0
  - @swisspost/internet-header@1.13.3
  - @swisspost/design-system-components-react@1.0.26

## 2.7.1

### Patch Changes

- Enabled import injection for components. This fixes an issue with importing dynamically loaded web components with the vite compiler for storybook. (by [@gfellerph](https://github.com/gfellerph) with [#2448](https://github.com/swisspost/design-system/pull/2448))
- Updated dependencies:
  - @swisspost/design-system-components@1.7.1
  - @swisspost/design-system-components-react@1.0.25

## 2.7.0

### Minor Changes

- Add a page on how to add custom content to the internet header main navigation. (by [@alizedebray](https://github.com/alizedebray) with [#2280](https://github.com/swisspost/design-system/pull/2280))

### Patch Changes

- Added breakpoint specific utility classes to set width to `25%`, `50%`, `75%`, `100%`, or `auto`. (by [@imagoiq](https://github.com/imagoiq) with [#2308](https://github.com/swisspost/design-system/pull/2308))

- Renamed "Text input" component to "Input". (by [@imagoiq](https://github.com/imagoiq) with [#2401](https://github.com/swisspost/design-system/pull/2401))

- Fixed vertical rhythm that didn't apply anymore since migration to Storybook v7. (by [@imagoiq](https://github.com/imagoiq) with [#2349](https://github.com/swisspost/design-system/pull/2349))
- Updated dependencies:
  - @swisspost/design-system-icons@1.0.17
  - @swisspost/internet-header@1.13.2
  - @swisspost/design-system-styles@6.5.1
  - @swisspost/design-system-components@1.7.0
  - @swisspost/design-system-components-react@1.0.24

## 2.6.0

### Minor Changes

- Added a Since v1 label on all the components that got introduced in Version 1 (by [@davidritter-dotcom](https://github.com/davidritter-dotcom) with [#2290](https://github.com/swisspost/design-system/pull/2290))

### Patch Changes

- Removed badge size class at wrapper level. It's only used inside the label. (by [@imagoiq](https://github.com/imagoiq) with [#2294](https://github.com/swisspost/design-system/pull/2294))

- Added small variant to floating label select. (by [@gfellerph](https://github.com/gfellerph) with [#2368](https://github.com/swisspost/design-system/pull/2368))

- Updated select styles to match design. (by [@imagoiq](https://github.com/imagoiq) with [#2312](https://github.com/swisspost/design-system/pull/2312))
- Updated dependencies:
  - @swisspost/design-system-icons@1.0.16
  - @swisspost/design-system-styles@6.5.0
  - @swisspost/internet-header@1.13.1
  - @swisspost/design-system-components@1.6.3
  - @swisspost/design-system-components-react@1.0.23

## 2.5.0

### Minor Changes

- Added a documentation page for the `.container` and `.container-fluid` classes. (by [@b1aserlu](https://github.com/b1aserlu) with [#2030](https://github.com/swisspost/design-system/pull/2030))

### Patch Changes

- Removed empty p and fix CDN examples for internet-header. (by [@imagoiq](https://github.com/imagoiq) with [#2295](https://github.com/swisspost/design-system/pull/2295))

- Added attached stories to changelog and search-icons pages to fix "Edit this page on Github" feature. (by [@imagoiq](https://github.com/imagoiq) with [#2267](https://github.com/swisspost/design-system/pull/2267))
- Updated dependencies:
  - @swisspost/design-system-icons@1.0.15
  - @swisspost/design-system-styles@6.4.4

## 2.4.0

### Minor Changes

- Added docs page on how to use columns. (by [@davidritter-dotcom](https://github.com/davidritter-dotcom) with [#2062](https://github.com/swisspost/design-system/pull/2062))

### Patch Changes

- Added official way to use label in a floating-label select as a placeholder. (by [@imagoiq](https://github.com/imagoiq) with [#2200](https://github.com/swisspost/design-system/pull/2200))

- Extended the `@swisspost/design-system-components` package getting-started docs page to show multiple ways how it can be used/imported in different project setups. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#2214](https://github.com/swisspost/design-system/pull/2214))
- Updated dependencies:
  - @swisspost/internet-header@1.13.0
  - @swisspost/design-system-styles@6.4.4
  - @swisspost/design-system-components@1.6.2
  - @swisspost/design-system-components-react@1.0.22

## 2.3.1

### Patch Changes

- Updated dependencies:
  - @swisspost/internet-header@1.12.1
  - @swisspost/design-system-components@1.6.1
  - @swisspost/design-system-icons@1.0.14
  - @swisspost/design-system-components-react@1.0.21
  - @swisspost/design-system-styles@6.4.3

## 2.3.0

### Minor Changes

- Used the new tabs to improve the presentation of some code snippets. (by [@b1aserlu](https://github.com/b1aserlu) with [#2130](https://github.com/swisspost/design-system/pull/2130))

- Added the `post-accordion` component. (by [@alizedebray](https://github.com/alizedebray) with [#2079](https://github.com/swisspost/design-system/pull/2079))

- Added a new documentation for sizing. (by [@b1aserlu](https://github.com/b1aserlu) with [#2028](https://github.com/swisspost/design-system/pull/2028))

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-icons@1.0.13
  - @swisspost/design-system-styles@6.4.3
  - @swisspost/internet-header@1.12.0
  - @swisspost/design-system-components@1.6.0
  - @swisspost/design-system-components-react@1.0.20

## 2.2.0

### Minor Changes

- Added a docs page for our spacing utilities (by [@davidritter-dotcom](https://github.com/davidritter-dotcom) with [#1988](https://github.com/swisspost/design-system/pull/1988))

- Added a docs page for our grid-system. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#1947](https://github.com/swisspost/design-system/pull/1947))

### Patch Changes

- Refactored the grid-system: adjusted container paddings, added responsive gutter-widths. Updated grid docs. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#2045](https://github.com/swisspost/design-system/pull/2045))

- Fixed the "fixed" control in the `post-alert` documentation. (by [@alizedebray](https://github.com/alizedebray) with [#2094](https://github.com/swisspost/design-system/pull/2094))
- Updated dependencies:
  - @swisspost/internet-header@1.11.0
  - @swisspost/design-system-components@1.5.1
  - @swisspost/design-system-styles@6.4.2
  - @swisspost/design-system-components-react@1.0.19

## 2.1.0

### Minor Changes

- Added the `post-tooltip` component. (by [@gfellerph](https://github.com/gfellerph) with [#1879](https://github.com/swisspost/design-system/pull/1879))

- Integrated the google tag manager and the basic events (page_context, page_change) to the documentation. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#1951](https://github.com/swisspost/design-system/pull/1951))

- Created the web component variant for the alert component. (by [@alizedebray](https://github.com/alizedebray) with [#1085](https://github.com/swisspost/design-system/pull/1085))

### Patch Changes

- Used the post-icon component instead of `.pi` classes to display icons in stories. (by [@alizedebray](https://github.com/alizedebray) with [#1945](https://github.com/swisspost/design-system/pull/1945))

- Added deprecation alerts for `.form-control-rg`, `.form-control-md`, `.form-select-rg` and `.form-select-md` form-control variants. (by [@b1aserlu](https://github.com/b1aserlu) with [#1882](https://github.com/swisspost/design-system/pull/1882))
- Updated dependencies:
  - @swisspost/design-system-components@1.5.0
  - @swisspost/design-system-styles@6.4.1
  - @swisspost/internet-header@1.10.0
  - @swisspost/design-system-components-react@1.0.18

## 2.0.2

### Patch Changes

- Added a code snippet for patching missing `:has` selector support in Firefox in the Checkbox- and Radiobutton-Card stories. (by [@gfellerph](https://github.com/gfellerph) with [#1917](https://github.com/swisspost/design-system/pull/1917))
- Updated dependencies:
  - @swisspost/design-system-icons@1.0.12
  - @swisspost/design-system-styles@6.4.0

## 2.0.1

### Patch Changes

- Patched the documentation release workflow (by [@gfellerph](https://github.com/gfellerph) with [#1896](https://github.com/swisspost/design-system/pull/1896))

## 2.0.0

### Major Changes

- Updated storybook to version 7 and switched display mode to show documentation pages only (playgrounds are hidden) (by [@gfellerph](https://github.com/gfellerph) with [#1833](https://github.com/swisspost/design-system/pull/1833))

### Minor Changes

- Added the checkbox and radio-button card pattern. These two components are now available in the styles package (by [@gfellerph](https://github.com/gfellerph) with [#1607](https://github.com/swisspost/design-system/pull/1607))

- Added a foundation breakpoints docs page. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#1781](https://github.com/swisspost/design-system/pull/1781))

- Added a new post-tabs component. (by [@alizedebray](https://github.com/alizedebray) with [#1181](https://github.com/swisspost/design-system/pull/1181))

### Patch Changes

- Clarified and fixed which internet-header versions are available and how to use them. (by [@imagoiq](https://github.com/imagoiq) with [#1792](https://github.com/swisspost/design-system/pull/1792))

- Added the possibility to open each demo in full screen. (by [@alizedebray](https://github.com/alizedebray) with [#1845](https://github.com/swisspost/design-system/pull/1845))
- Updated dependencies:
  - @swisspost/design-system-icons@1.0.11
  - @swisspost/design-system-styles@6.4.0
  - @swisspost/internet-header@1.9.1
  - @swisspost/design-system-components@1.4.0
  - @swisspost/design-system-components-react@1.0.17

## 1.12.0

### Minor Changes

- Added a gray notification variant for cookie banners. (by [@alizedebray](https://github.com/alizedebray) with [#1350](https://github.com/swisspost/design-system/pull/1350))

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-icons@1.0.10
  - @swisspost/design-system-styles@6.3.0
  - @swisspost/internet-header@1.9.0
  - @swisspost/design-system-components@1.3.10
  - @swisspost/design-system-components-react@1.0.16

## 1.11.3

### Patch Changes

- Updated dependencies:
  - @swisspost/internet-header@1.8.3

## 1.11.2

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-icons@1.0.9
  - @swisspost/internet-header@1.8.2
  - @swisspost/design-system-styles@6.2.6
  - @swisspost/design-system-components@1.3.9
  - @swisspost/design-system-components-react@1.0.15

## 1.11.1

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-icons@1.0.8
  - @swisspost/design-system-styles@6.2.5
  - @swisspost/design-system-components@1.3.8
  - @swisspost/internet-header@1.8.1
  - @swisspost/design-system-components-react@1.0.14

## 1.11.0

### Minor Changes

- Added a "Getting started" docs page for the intranet-header. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#1532](https://github.com/swisspost/design-system/pull/1532))

### Patch Changes

- Updated the paths in the post-install script examples on the "Getting Started" Icons page and added instructions regarding Content-Security-Policy. (by [@alizedebray](https://github.com/alizedebray) with [#1537](https://github.com/swisspost/design-system/pull/1537))

- Deprecated the stickyness option "full". It should not be used anymore as this mode takes up too much screen space (by [@gfellerph](https://github.com/gfellerph) with [#1551](https://github.com/swisspost/design-system/pull/1551))

- Updated the Internet Header configuration and added a shiny new button for ordering new configs or contacting the Portal Team for enquiries about environments. (by [@cococonscious](https://github.com/cococonscious) with [`484edf5`](https://github.com/swisspost/design-system/commit/484edf58c286816e97806dc1ba59dbce8c683e86))
- Updated dependencies:
  - @swisspost/internet-header@1.8.0
  - @swisspost/design-system-styles@6.2.4
  - @swisspost/design-system-components@1.3.7
  - @swisspost/design-system-components-react@1.0.13

## 1.10.0

### Minor Changes

- Added components getting started pages. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#1518](https://github.com/swisspost/design-system/pull/1518))

- Included a totally new icons getting-started page. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#1531](https://github.com/swisspost/design-system/pull/1531))

### Patch Changes

- Fixed broken links to the storybook documentation. (by [@alizedebray](https://github.com/alizedebray) with [#1514](https://github.com/swisspost/design-system/pull/1514))

- Added a placeholder control to the text input stories. (by [@alizedebray](https://github.com/alizedebray) with [#1509](https://github.com/swisspost/design-system/pull/1509))
- Updated dependencies:
  - @swisspost/internet-header@1.7.4
  - @swisspost/design-system-components@1.3.6
  - @swisspost/design-system-icons@1.0.7
  - @swisspost/design-system-styles@6.2.3
  - @swisspost/design-system-components-react@1.0.12

## 1.9.0

### Minor Changes

- Added getting started page for styles package. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#1468](https://github.com/swisspost/design-system/pull/1468))

- Added background utility stories. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#1438](https://github.com/swisspost/design-system/pull/1438))

### Patch Changes

- Reorganized internet-header and icon stories in storybook navigation. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#1444](https://github.com/swisspost/design-system/pull/1444))

- Stories under hidden subhead in storybook navigation are now hidden (production only). (by [@oliverschuerch](https://github.com/oliverschuerch) with [#1444](https://github.com/swisspost/design-system/pull/1444))
- Updated dependencies:
  - @swisspost/design-system-icons@1.0.6
  - @swisspost/design-system-styles@6.2.2
  - @swisspost/internet-header@1.7.3
  - @swisspost/design-system-components@1.3.5
  - @swisspost/design-system-components-react@1.0.11

## 1.8.4

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-icons@1.0.5
  - @swisspost/internet-header@1.7.2

## 1.8.3

### Patch Changes

- Updated dependencies:
  - @swisspost/internet-header@1.7.1
  - @swisspost/design-system-styles@6.2.1
  - @swisspost/design-system-components@1.3.4

## 1.8.2

### Patch Changes

- Updated the Logo in storybook's sidebar. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#1351](https://github.com/swisspost/design-system/pull/1351))

- Updated the favicon and app-icons in the demo-app and the storybook documentation. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#1351](https://github.com/swisspost/design-system/pull/1351))
- Updated dependencies:
  - @swisspost/design-system-styles@6.2.0
  - @swisspost/internet-header@1.7.0
  - @swisspost/design-system-components@1.3.4

## 1.8.1

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-icons@1.0.4

## 1.8.0

### Minor Changes

- Added post-icon component stories. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#1312](https://github.com/swisspost/design-system/pull/1312))

- Added "Get Started" documenation page for icons package. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#1312](https://github.com/swisspost/design-system/pull/1312))

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-icons@1.0.3
  - @swisspost/design-system-components@1.3.4
  - @swisspost/design-system-components-react@1.0.10

## 1.7.0

### Minor Changes

- Added a story showing all interesting dependency version numbers used for this particular build of the documentation. (by [@gfellerph](https://github.com/gfellerph) with [#1284](https://github.com/swisspost/design-system/pull/1284))

### Patch Changes

- Fixed an issue with the button group story that lead to a bug for all following stories where controls did not show up and navigation was janky. (by [@gfellerph](https://github.com/gfellerph) with [#1276](https://github.com/swisspost/design-system/pull/1276))

- Fixed the favicon and app-icon setup. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#1296](https://github.com/swisspost/design-system/pull/1296))
- Updated dependencies:
  - @swisspost/internet-header@1.6.0
  - @swisspost/design-system-styles@6.1.0
  - @swisspost/design-system-components@1.3.3
  - @swisspost/design-system-components-react@1.0.9

## 1.6.0

### Minor Changes

- Removed deprecated ng-bootstrap Checkbox and Radio buttons and replaced them with Bootstrap button groups. (by [@alizedebray](https://github.com/alizedebray) with [#1199](https://github.com/swisspost/design-system/pull/1199))

- Decoupled the fixed and the action button styles for the alert component. Alerts can now be fixed to bottom without having action buttons and can have action buttons without being fixed to the bottom of the page. (by [@gfellerph](https://github.com/gfellerph) with [#1230](https://github.com/swisspost/design-system/pull/1230))

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-icons@1.0.2
  - @swisspost/design-system-styles@6.0.0
  - @swisspost/internet-header@1.5.6
  - @swisspost/design-system-components@1.3.2
  - @swisspost/design-system-components-react@1.0.8

## 1.5.3

### Patch Changes

- Reverted the update to Bootstrap 5.2 and Angular 15. This update should have been a major release and will be re-released as such as soon as possible. (by [@gfellerph](https://github.com/gfellerph) with [#1207](https://github.com/swisspost/design-system/pull/1207))
- Updated dependencies:
  - @swisspost/internet-header@1.5.5
  - @swisspost/design-system-components@1.3.1
  - @swisspost/design-system-styles@5.4.1
  - @swisspost/design-system-components-react@1.0.7

## 1.5.2

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@1.3.0
  - @swisspost/design-system-styles@5.4.0
  - @swisspost/internet-header@1.5.4
  - @swisspost/design-system-components-react@1.0.6

## 1.5.1

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-icons@1.0.1

## 1.5.0

### Minor Changes

- Added home page content. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#1116](https://github.com/swisspost/design-system/pull/1116))

- Added an icon search and documentation page for the post-icon web-component (by [@gfellerph](https://github.com/gfellerph) with [#933](https://github.com/swisspost/design-system/pull/933))

- Added stories for the list utilities. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#1060](https://github.com/swisspost/design-system/pull/1060))

### Patch Changes

- Added stories for the table element and a variation with buttons (by [@gfellerph](https://github.com/gfellerph) with [#1063](https://github.com/swisspost/design-system/pull/1063))

- Refactored storybooks transformSource to create better code preview output. (by [@gfellerph](https://github.com/gfellerph) with [#933](https://github.com/swisspost/design-system/pull/933))

- Fixed jsDelivr package link for the internet header (by [@gfellerph](https://github.com/gfellerph) with [#1089](https://github.com/swisspost/design-system/pull/1089))
- Updated dependencies:
  - @swisspost/design-system-icons@1.0.0
  - @swisspost/design-system-styles@5.3.2
  - @swisspost/internet-header@1.5.3
  - @swisspost/design-system-components@1.2.0
  - @swisspost/design-system-components-react@1.0.5

## 1.4.0

### Minor Changes

- Added badges to stories. Badges give important meta information about the state of a story. (by [@gfellerph](https://github.com/gfellerph) with [#1086](https://github.com/swisspost/design-system/pull/1086))

### Patch Changes

- Headings for the docs have been styled in a way that affected headings inside components. To prevent this, a more specific selector is being used now (by [@gfellerph](https://github.com/gfellerph) with [#1067](https://github.com/swisspost/design-system/pull/1067))
- Updated dependencies:
  - @swisspost/internet-header@1.5.2
  - @swisspost/design-system-components@1.1.0
  - @swisspost/design-system-styles@5.3.1

## 1.3.1

### Patch Changes

- Updated dependencies:
  - @swisspost/internet-header@1.5.1

## 1.3.0

### Minor Changes

- Added stories documenting the Swiss Post Internet Header (by [@gfellerph](https://github.com/gfellerph) with [#972](https://github.com/swisspost/design-system/pull/972))

- Added the storybook accessibility plugin which shows an Accessibility tab with various, non-conclusive tests (by [@gfellerph](https://github.com/gfellerph) with [#979](https://github.com/swisspost/design-system/pull/979))

- Added foundations/typography docs page. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#901](https://github.com/swisspost/design-system/pull/901))

- Added utilities/text docs page. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#901](https://github.com/swisspost/design-system/pull/901))

- Updated the topic-teaser stories to the current format. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#956](https://github.com/swisspost/design-system/pull/956))

- Add heading utility stories. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#955](https://github.com/swisspost/design-system/pull/955))

### Patch Changes

- Updated button stories to the latest format. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#945](https://github.com/swisspost/design-system/pull/945))

- Fixed form component id-attributes (no more duplicates between documentation- and playground-pages). (by [@oliverschuerch](https://github.com/oliverschuerch) with [#968](https://github.com/swisspost/design-system/pull/968))

- Updated the card stories to the current format. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#951](https://github.com/swisspost/design-system/pull/951))

- Updated blockquote stories to the latest format. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#944](https://github.com/swisspost/design-system/pull/944))

- Updated the heading stories to the new format. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#953](https://github.com/swisspost/design-system/pull/953))

- Updated the input stories to the new format. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#967](https://github.com/swisspost/design-system/pull/967))

- Fixed render issues of misc/changelog docs page. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#901](https://github.com/swisspost/design-system/pull/901))

- Refactored form components onChange events to ensure keyboard functionality and managed focus reset after storybook component update for a consistent user experience. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#968](https://github.com/swisspost/design-system/pull/968))

- Fix indeterminate state in checkbox stories. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#968](https://github.com/swisspost/design-system/pull/968))

- Fixed empty-string name of the topic-teaser alignment property. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#949](https://github.com/swisspost/design-system/pull/949))
- Updated dependencies:
  - @swisspost/internet-header@1.5.0
  - @swisspost/design-system-styles@5.3.0
  - @swisspost/design-system-components@1.0.6

## 1.2.0

### Minor Changes

- Added stories for bootstrap/form-switch component. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#876](https://github.com/swisspost/design-system/pull/876))

- Added Storybook docs layout. Includes general `Footer` as well as `Header` and `TopicTeaser` components for the welcome page. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#904](https://github.com/swisspost/design-system/pull/904))

- Added stories to describe the bootstrap/alert component. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#813](https://github.com/swisspost/design-system/pull/813))

- Refactored the bootstrap/badge component stories to match the common format. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#914](https://github.com/swisspost/design-system/pull/914))

- Added stories for the bootstrap/form-check component. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#857](https://github.com/swisspost/design-system/pull/857))

- Added stories for bootstrap/range component. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#902](https://github.com/swisspost/design-system/pull/902))

- Added stories for bootstrap/form-radio component. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#859](https://github.com/swisspost/design-system/pull/859))

- Added stories for the component bootstrap/form-select. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#831](https://github.com/swisspost/design-system/pull/831))

- Added stories for bootstrap/toast component. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#878](https://github.com/swisspost/design-system/pull/878))

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-styles@5.2.0
  - @swisspost/design-system-components@1.0.5

## 1.1.0

### Minor Changes

- Added stories for the component bootstrap/form-textarea. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#833](https://github.com/swisspost/design-system/pull/833))

- Added new Storybook react setup with custom Swiss Post Theme (draft), minimal page structure and draft and example stories. The new Storybook setup also includes the existing stories from the styles package (refactoring required) and is ready for cypress e2e tests. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#799](https://github.com/swisspost/design-system/pull/799))

- Added a story about headings (h1 - h6) and sub-headings. (by [@gfellerph](https://github.com/gfellerph) with [#828](https://github.com/swisspost/design-system/pull/828))

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-styles@5.1.3
  - @swisspost/design-system-components@1.0.4

## 1.0.0
