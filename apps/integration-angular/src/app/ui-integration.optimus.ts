import { Route } from '@angular/router';
import { provideOptimus } from '@openng/optimus-ui/config';
import { swissPostPreset } from '@swisspost/design-system-optimusui-theme';

export const uiProvider = provideOptimus({ theme: { preset: swissPostPreset } });

export const uiRoute: Route = {
  title: 'Optimus UI',
  path: 'optimus',
  loadComponent: () => import('./routes/optimus/optimus').then(m => m.Optimus),
};
