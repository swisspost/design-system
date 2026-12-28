import { ApplicationConfig } from '@angular/core';
import { provideOptimus } from '@openng/optimus-ui/config';
import { swissPostPreset } from '@swisspost/design-system-optimusui-theme';

export const appConfig: ApplicationConfig = {
  providers: [
    // ...
    provideOptimus({ theme: { preset: swissPostPreset } }),
  ],
};
