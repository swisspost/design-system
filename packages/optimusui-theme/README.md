# Swiss Post Theme for Optimus UI

Swiss Post theme for the Optimus UI Datatable component.

## Documentation

- Technical docs: [Swiss Post Design System](https://design-system.post.ch/?path=/docs/97410c22-9f13-4db2-8d73-513272ac0212--docs)

## Installation

Install the theme and Optimus UI v2

```bash
npm install @swisspost/design-system-optimusui-theme @swisspost/design-system-styles @openng/optimus-ui@^2
```

## Usage

Import the Swiss Post global styles in your Angular application's global stylesheet (typically `src/styles.scss`). The `@swisspost/design-system-styles` package provides the `--post-*` tokens used by the theme preset.

```scss
@use '@swisspost/design-system-styles/post-default.scss';
```

Then import the theme and use it in your Angular application's configuration.

```typescript
import { ApplicationConfig } from '@angular/core';
import { provideOptimus } from '@openng/optimus-ui/config';
import { swissPostPreset } from '@swisspost/design-system-optimusui-theme';

export const appConfig: ApplicationConfig = {
  providers: [provideOptimus({ theme: { preset: swissPostPreset } })],
};
```
