# @swisspost/design-system-components-react

## 10.13.0

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@10.13.0

## 10.12.0

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@10.12.0

## 10.11.0

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@10.11.0

## 10.10.0

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@10.10.0

## 10.9.0

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@10.9.0

## 10.8.0

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@10.8.0

## 10.7.0

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@10.7.0

## 10.6.0

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@10.6.0

## 10.5.0

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@10.5.0

## 10.4.0

### Patch Changes

- Fixed a type mismatch error when binding `(postChange)` on `post-language-menu`, where `$event` was typed as `Event` instead of `CustomEvent<string>`. (by [@alionazherdetska](https://github.com/alionazherdetska) with [#8279](https://github.com/swisspost/design-system/pull/8279))
- Updated dependencies:
  - @swisspost/design-system-components@10.4.0

## 10.3.0

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@10.3.0

## 10.2.0

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@10.2.0

## 10.1.0

### Patch Changes

- Updated `post-linkarea` to dispatch a bubbling event, enabling router link navigation without triggering a full page reload. (by [@myrta2302](https://github.com/myrta2302) and [@alizedebray](https://github.com/alizedebray) with [#8141](https://github.com/swisspost/design-system/pull/8141))
- Updated dependencies:
  - @swisspost/design-system-components@10.1.0

## 10.0.1

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@10.0.1

## 10.0.0

### Major Changes

- Simplified the banner and toast components:
  - Removed the `icon` property; icons are no longer configurable
  - Removed the `neutral` variant; the default is now `info`
  - Renamed the `danger` variant to `error` (by [@alizedebray](https://github.com/alizedebray) with [#6063](https://github.com/swisspost/design-system/pull/6063))

- Added the styles responsible for preventing fouc (flashes of unstyled content) for web-, angular- and react-components in the respective component packages:
  - `@swisspost/design-system-components/post-components/post-components.css`
  - `@swisspost/design-system-components-angular/post-components.css`
  - `@swisspost/design-system-components-react/post-components.css` (by [@oliverschuerch](https://github.com/oliverschuerch) with [#5165](https://github.com/swisspost/design-system/pull/5165))

- Removed the `./standalone` export in the package.json, since it was only there for internal usage and is no longer needed. Projects can still import standalone components with `import { PostAccordion } from '@swisspost/design-system-components-react/post-accordion';` or `import { PostAccordion } from '@swisspost/design-system-components-react/server/post-accordion';`. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#7660](https://github.com/swisspost/design-system/pull/7660))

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

### Minor Changes

- Add generated React Server Component icon exports built from @swisspost/design-system-icons. It's now possible to import react- and SSR-ready icons directly like `import { PostIconLetter } from @swisspost/design-system-components-react/icons` and use it like `<PostIconLetter size="1.5em"></PostIconLetter`>. With this change, it's no longer necessary to list the `@swisspost/design-system-icons` as a dependency of the project. (by [@gfellerph](https://github.com/gfellerph) with [#7011](https://github.com/swisspost/design-system/pull/7011))

- Added standalone entry points for the components-react package, to provide fine grained import options. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#7559](https://github.com/swisspost/design-system/pull/7559))

- Added the `<post-header>` component. (by [@gfellerph](https://github.com/gfellerph) and [@alizedebray](https://github.com/alizedebray) with [#3837](https://github.com/swisspost/design-system/pull/3837))

- Added the `node` export field for the default import paths (e.g. `@swisspost/design-system-components-react` or `@swisspost/design-system-components-react/post-accordion`), so it automatically imports our server components in a Next.js environment, while using client components in all other cases. This lets projects use the default export and allows us to provide custom icon wrapper components (e.g. `PostIconAdmin`, etc.), which automatically imports the correct component type, no matter where it is used (e.g. in a react browser app or a Next.js project).
  `@swisspost/design-system-components-react/server` and `@swisspost/design-system-components-react/server/post-accordion` exports, are kept as the explicit server entries. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#7660](https://github.com/swisspost/design-system/pull/7660))

### Patch Changes

- Added file extensions in relative import/export statements to make them browser conform. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#6082](https://github.com/swisspost/design-system/pull/6082))

- Fixed path to types file, errors like "Could not find a declaration file for module X" should now be gone. (by [@gfellerph](https://github.com/gfellerph) with [#5358](https://github.com/swisspost/design-system/pull/5358))

- Added peer dependencies for `react` and `react-dom`. (by [@myrta2302](https://github.com/myrta2302) with [#5836](https://github.com/swisspost/design-system/pull/5836))

- Removed the usage of StencilJS [build conditionals](https://stenciljs.com/docs/guides/build-conditionals) in utility modules and updated the generated react icon components imports, to avoid unwanted side-effects in Next.js projects. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#7559](https://github.com/swisspost/design-system/pull/7559))

- Added `sideEffects` field to the components and components-react package to improve tree-shaking. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#7660](https://github.com/swisspost/design-system/pull/7660))

- Initial release! (by [@gfellerph](https://github.com/gfellerph) with [#3718](https://github.com/swisspost/design-system/pull/3718))

- Improved URL handling in `<post-icon>` component:
  - Enhanced URL construction to properly handle both absolute and relative URLs
  - Fixed slug detection to correctly identify root paths ("/") as valid slugs
  - Maintained priority order for URL sources: base property > base tag > data-post-icon-base meta attribute (by [@schaertim](https://github.com/schaertim) with [#5109](https://github.com/swisspost/design-system/pull/5109))

- Removed the hydrate app from Next.js client bundle, without loosing the capability to render declarative shadow DOM during SSR, by importing our server components into Next.js client components. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#7660](https://github.com/swisspost/design-system/pull/7660))

- Fixed an issue with property validation where some checks were run before the framework had the chance to add computed properties (for example Angular bindings like `[for]="$id"`). The checks are now delayed to work around this issue. (by [@gfellerph](https://github.com/gfellerph) with [#3775](https://github.com/swisspost/design-system/pull/3775))

- Fixed export paths for the react icons to improve tree-shakeability. Icons are no longer exported as default. (by [@gfellerph](https://github.com/gfellerph) with [#7149](https://github.com/swisspost/design-system/pull/7149))
- Updated dependencies:
  - @swisspost/design-system-components@10.0.0

## 10.0.0-next.76

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@10.0.0-next.76

## 10.0.0-next.75

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@10.0.0-next.75

## 10.0.0-next.74

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@10.0.0-next.74

## 10.0.0-next.73

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@10.0.0-next.73

## 10.0.0-next.72

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@10.0.0-next.72

## 10.0.0-next.71

### Major Changes

- Removed the `./standalone` export in the package.json, since it was only there for internal usage and is no longer needed. Projects can still import standalone components with `import { PostAccordion } from '@swisspost/design-system-components-react/post-accordion';` or `import { PostAccordion } from '@swisspost/design-system-components-react/server/post-accordion';`. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#7660](https://github.com/swisspost/design-system/pull/7660))

### Minor Changes

- Added the `node` export field for the default import paths (e.g. `@swisspost/design-system-components-react` or `@swisspost/design-system-components-react/post-accordion`), so it automatically imports our server components in a Next.js environment, while using client components in all other cases. This lets projects use the default export and allows us to provide custom icon wrapper components (e.g. `PostIconAdmin`, etc.), which automatically imports the correct component type, no matter where it is used (e.g. in a react browser app or a Next.js project).
  We'll keep the `@swisspost/design-system-components-react/server` and `@swisspost/design-system-components-react/server/post-accordion` exports, as the explict server entries. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#7660](https://github.com/swisspost/design-system/pull/7660))

### Patch Changes

- Added `sideEffects` field to the components and components-react package to improve tree-shaking. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#7660](https://github.com/swisspost/design-system/pull/7660))

- Removed the hydrate app from Next.js client bundle, without loosing the capability to render declarative shadow DOM during SSR, by importing our server components into Next.js client components. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#7660](https://github.com/swisspost/design-system/pull/7660))
- Updated dependencies:
  - @swisspost/design-system-components@10.0.0-next.71

## 10.0.0-next.70

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@10.0.0-next.70

## 10.0.0-next.69

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@10.0.0-next.69

## 10.0.0-next.68

### Minor Changes

- Added standalone entry points for the components-react package, to provide fine grained import options. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#7559](https://github.com/swisspost/design-system/pull/7559))

### Patch Changes

- Added `reflect: true` to the `post-breadcrumb-item` props to ensure they are being correctly applied. (by [@leagrdv](https://github.com/leagrdv) with [#7271](https://github.com/swisspost/design-system/pull/7271))

- Removed the usage of StencilJS [build conditionals](https://stenciljs.com/docs/guides/build-conditionals) in utility modules and updated the generated react icon components imports, to avoid unwanted side-effects in Next.js projects. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#7559](https://github.com/swisspost/design-system/pull/7559))
- Updated dependencies:
  - @swisspost/design-system-components@10.0.0-next.68

## 10.0.0-next.67

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@10.0.0-next.67

## 10.0.0-next.66

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@10.0.0-next.66

## 10.0.0-next.65

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@10.0.0-next.65

## 10.0.0-next.64

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@10.0.0-next.64

## 10.0.0-next.63

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@10.0.0-next.63

## 10.0.0-next.62

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@10.0.0-next.62

## 10.0.0-next.61

### Patch Changes

- Fixed export paths for the react icons to improve tree-shakeability. Icons are no longer exported as default. (by [@gfellerph](https://github.com/gfellerph) with [#7149](https://github.com/swisspost/design-system/pull/7149))
- Updated dependencies:
  - @swisspost/design-system-components@10.0.0-next.61

## 10.0.0-next.60

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@10.0.0-next.60

## 10.0.0-next.59

### Minor Changes

- Add generated React Server Component icon exports built from @swisspost/design-system-icons. It's now possible to import react- and SSR-ready icons directly like `import { PostIconLetter } from @swisspost/design-system-components-react/icons` and use it like `<PostIconLetter size="1.5em"></PostIconLetter`>. With this change, it's no longer necessary to list the `@swisspost/design-system-icons` as a dependency of the project. (by [@gfellerph](https://github.com/gfellerph) with [#7011](https://github.com/swisspost/design-system/pull/7011))

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@10.0.0-next.59

## 10.0.0-next.58

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@10.0.0-next.58

## 10.0.0-next.57

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@10.0.0-next.57

## 10.0.0-next.56

### Major Changes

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

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@10.0.0-next.56

## 10.0.0-next.55

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@10.0.0-next.55

## 10.0.0-next.54

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@10.0.0-next.54

## 10.0.0-next.53

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@10.0.0-next.53

## 10.0.0-next.52

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@10.0.0-next.52

## 10.0.0-next.51

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@10.0.0-next.51

## 10.0.0-next.50

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@10.0.0-next.50

## 10.0.0-next.49

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@10.0.0-next.49

## 10.0.0-next.48

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@10.0.0-next.48

## 10.0.0-next.47

### Patch Changes

- Added peer dependencies for `react` and `react-dom`. (by [@myrta2302](https://github.com/myrta2302) with [#5836](https://github.com/swisspost/design-system/pull/5836))
- Updated dependencies:
  - @swisspost/design-system-components@10.0.0-next.47

## 10.0.0-next.46

### Major Changes

- Simplified the banner and toast components:
  - Removed the `icon` property; icons are no longer configurable
  - Removed the `neutral` variant; the default is now `info`
  - Renamed the `danger` variant to `error` (by [@alizedebray](https://github.com/alizedebray) with [#6063](https://github.com/swisspost/design-system/pull/6063))

### Patch Changes

- Added file extensions in relative import/export statements to make them browser conform. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#6082](https://github.com/swisspost/design-system/pull/6082))
- Updated dependencies:
  - @swisspost/design-system-components@10.0.0-next.46

## 10.0.0-next.45

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@10.0.0-next.45

## 10.0.0-next.44

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@10.0.0-next.44

## 10.0.0-next.43

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@10.0.0-next.43

## 10.0.0-next.42

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@10.0.0-next.42

## 10.0.0-next.41

### Patch Changes

- Improved URL handling in `post-icon` component:
  - Enhanced URL construction to properly handle both absolute and relative URLs
  - Fixed slug detection to correctly identify root paths ("/") as valid slugs
  - Maintained priority order for URL sources: base property > base tag > data-post-icon-base meta attribute (by [@schaertim](https://github.com/schaertim) with [#5109](https://github.com/swisspost/design-system/pull/5109))
- Updated dependencies:
  - @swisspost/design-system-components@10.0.0-next.41

## 10.0.0-next.40

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@10.0.0-next.40

## 10.0.0-next.39

### Major Changes

- Added the styles responsible for preventing fouc (flashes of unstyled content) for web-, angular- and react-components in the respective component packages:
  - `@swisspost/design-system-components/post-components/post-components.css`
  - `@swisspost/design-system-components-angular/post-components.css`
  - `@swisspost/design-system-components-react/post-components.css` (by [@oliverschuerch](https://github.com/oliverschuerch) with [#5165](https://github.com/swisspost/design-system/pull/5165))

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@10.0.0-next.39

## 10.0.0-next.38

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@10.0.0-next.38

## 10.0.0-next.37

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@10.0.0-next.37

## 9.0.0-next.36

### Patch Changes

- Fixed path to types file, errors like "Could not find a declaration file for module X" should now be gone. (by [@gfellerph](https://github.com/gfellerph) with [#5358](https://github.com/swisspost/design-system/pull/5358))
- Updated dependencies:
  - @swisspost/design-system-components@9.0.0-next.36

## 9.0.0-next.35

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@9.0.0-next.35

## 9.0.0-next.34

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@9.0.0-next.34

## 9.0.0-next.33

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@9.0.0-next.33

## 9.0.0-next.32

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@9.0.0-next.32

## 9.0.0-next.31

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@9.0.0-next.31

## 9.0.0-next.30

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@9.0.0-next.30

## 9.0.0-next.29

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@9.0.0-next.29

## 9.0.0-next.28

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@9.0.0-next.28

## 9.0.0-next.27

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@9.0.0-next.27

## 9.0.0-next.26

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@9.0.0-next.26

## 9.0.0-next.25

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@9.0.0-next.25

## 9.0.0-next.24

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@9.0.0-next.24

## 9.0.0-next.23

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@9.0.0-next.23

## 9.0.0-next.22

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@9.0.0-next.22

## 9.0.0-next.21

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@9.0.0-next.21

## 9.0.0-next.20

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@9.0.0-next.20

## 9.0.0-next.19

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@9.0.0-next.19

## 9.0.0-next.18

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@9.0.0-next.18

## 9.0.0-next.17

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@9.0.0-next.17

## 9.0.0-next.16

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@9.0.0-next.16

## 9.0.0-next.15

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@9.0.0-next.15

## 9.0.0-next.14

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@9.0.0-next.14

## 9.0.0-next.13

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@9.0.0-next.13

## 9.0.0-next.12

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@9.0.0-next.12

## 9.0.0-next.11

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@9.0.0-next.11

## 9.0.0-next.10

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@9.0.0-next.10

## 9.0.0-next.9

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@9.0.0-next.9

## 9.0.0-next.8

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@9.0.0-next.8

## 9.0.0-next.7

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@9.0.0-next.7

## 9.0.0-next.6

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@9.0.0-next.6

## 9.0.0-next.5

### Minor Changes

- Added a provisional post-header component with some basic functionality in place. This component is not finished in this state. (by [@gfellerph](https://github.com/gfellerph) with [#3837](https://github.com/swisspost/design-system/pull/3837))

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@9.0.0-next.5

## 9.0.0-next.4

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@9.0.0-next.4

## 9.0.0-next.3

### Patch Changes

- Fixed an issue with property validation where some checks were run before the framework had the chance to add computed properties (for example Angular bindings like `[for]="$id"`). The checks are now delayed to work around this issue. (by [@gfellerph](https://github.com/gfellerph) with [#3775](https://github.com/swisspost/design-system/pull/3775))
- Updated dependencies:
  - @swisspost/design-system-components@9.0.0-next.3

## 9.0.0-next.2

### Patch Changes

- Initial release! (by [@gfellerph](https://github.com/gfellerph) with [#3718](https://github.com/swisspost/design-system/pull/3718))
- Updated dependencies:
  - @swisspost/design-system-components@9.0.0-next.2

## 9.0.0-next.1

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@9.0.0-next.1

## 9.0.0-next.0

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@9.0.0-next.0

## 8.2.0

### Minor Changes

- Added the post-logo component, which enables displaying the Post's logo either as a clickable link or as a simple image. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#3477](https://github.com/swisspost/design-system/pull/3477))

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@8.2.0

## 8.1.0

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@8.1.0

## 8.0.0

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@8.0.0

## 7.4.0

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@7.4.0

## 7.3.1

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@7.3.1

## 7.3.0

### Minor Changes

- Added a `post-collapsible-trigger` component to properly handle the role, ARIA attributes, and event listeners for elements that toggle a `post-collapsible`. (by [@alizedebray](https://github.com/alizedebray) with [#3209](https://github.com/swisspost/design-system/pull/3209))

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@7.3.0

## 7.2.1

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@7.2.1

## 7.2.0

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@7.2.0

## 7.1.0

### Minor Changes

- Added a `heading-level` property on the `post-accordion` component to set the heading level of all `post-accordion-item` children at once. (by [@alizedebray](https://github.com/alizedebray) with [#3104](https://github.com/swisspost/design-system/pull/3104))

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@7.1.0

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

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@7.0.0

## 1.0.30

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@2.1.0

## 1.0.29

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@2.0.3

## 1.0.28

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@2.0.2

## 1.0.27

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@2.0.1

## 1.0.26

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@2.0.0

## 1.0.25

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@1.7.1

## 1.0.24

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@1.7.0

## 1.0.23

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@1.6.3

## 1.0.22

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@1.6.2

## 1.0.21

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@1.6.1

## 1.0.20

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@1.6.0

## 1.0.19

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@1.5.1

## 1.0.18

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@1.5.0

## 1.0.17

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@1.4.0

## 1.0.16

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@1.3.10

## 1.0.15

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@1.3.9

## 1.0.14

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@1.3.8

## 1.0.13

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@1.3.7

## 1.0.12

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@1.3.6

## 1.0.11

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@1.3.5

## 1.0.10

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@1.3.4

## 1.0.9

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@1.3.3

## 1.0.8

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@1.3.2

## 1.0.7

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@1.3.1

## 1.0.6

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@1.3.0

## 1.0.5

### Patch Changes

- Updated dependencies:
  - @swisspost/design-system-components@1.2.0
