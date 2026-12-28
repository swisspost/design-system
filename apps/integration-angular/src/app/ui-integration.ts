import { Route } from '@angular/router';
import { providePrimeNG } from 'primeng/config';
import { swissPostPreset } from '@swisspost/design-system-styles-primeng';

export const uiProvider = providePrimeNG({ theme: { preset: swissPostPreset } });

export const uiRoute: Route = {
  title: 'PrimeNg',
  path: 'primeng',
  loadComponent: () => import('./routes/primeng/primeng').then(m => m.PrimeNg),
};
