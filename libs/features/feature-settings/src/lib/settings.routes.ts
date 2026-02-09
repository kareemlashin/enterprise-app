import { Route } from '@angular/router';

export const SETTINGS_ROUTES: Route[] = [
  {
    path: '',
    loadComponent: () =>
      import('./general/general').then((m) => m.GeneralSettingsPage),
  },
  {
    path: 'security',
    loadComponent: () =>
      import('./security/security').then((m) => m.SecuritySettingsPage),
  },
  {
    path: 'billing',
    loadComponent: () =>
      import('./billing/billing').then((m) => m.BillingPage),
  },
];
